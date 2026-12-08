import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import fss from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const root = process.cwd();
const baseCommit = process.env.PHASE2_BASE ?? '9f24fc2bef59688fd01c72b6df5657fa7ece8c07';
const model = process.env.PHASE2_MODEL ?? 'deepseek-v4.1-flash';
const codexBin = process.env.CODEX_BIN ?? '/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex';
const chromePath = process.env.PLAYWRIGHT_EXECUTABLE_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const nodeBinDir = '/Users/cheery/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin';
const pnpmBin = '/Users/cheery/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/fallback/pnpm';
const privateRoot = path.join(root, '.eval-private/phase2');
const worktreeRoot = process.env.PHASE2_WORKTREE_ROOT ?? '/private/tmp/sift-phase2/worktrees';
const logRoot = path.join(privateRoot, 'logs');
const resultRoot = path.join(root, 'evaluation/raw-results');
const screenshotRoot = path.join(resultRoot, 'screenshots');
const configPath = path.join(privateRoot, 'config.json');
const mapPath = path.join(privateRoot, 'run-map.json');
const resultsPath = path.join(resultRoot, 'phase2-metrics.json');

const taskIds = ['T01', 'T02', 'T03'];
const conditions = ['control', 'treatment'];

function read(file) {
  return fss.readFileSync(file, 'utf8');
}

function git(cwd, args, options = {}) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: options.stdio ?? ['ignore', 'pipe', 'pipe'] });
}

function shuffle(items) {
  const copy = [...items];
  let state = 20261209;
  const random = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy;
}

async function ensureDirs() {
  for (const dir of [privateRoot, worktreeRoot, logRoot, resultRoot, screenshotRoot]) {
    await fs.mkdir(dir, { recursive: true });
  }
}

async function setup() {
  await ensureDirs();
  if (fss.existsSync(configPath)) {
    throw new Error('Phase 2 experiment is already set up. Use a fresh clone to rerun from scratch.');
  }
  const plans = [];
  for (const taskId of taskIds) {
    for (const condition of conditions) {
      for (let repetition = 1; repetition <= 2; repetition += 1) {
        plans.push({ taskId, condition, repetition });
      }
    }
  }
  const shuffled = shuffle(plans).map((plan, index) => ({ id: `R${String(index + 1).padStart(2, '0')}`, ...plan }));
  const config = {
    baseCommit,
    model,
    createdAt: new Date().toISOString(),
    commonRules: 'AGENTS.md + CLAUDE.md',
    timeoutSeconds: 720,
  };
  config.codexVersion = execFileSync(codexBin, ['--version'], { encoding: 'utf8' }).trim();
  await fs.writeFile(configPath, JSON.stringify(config, null, 2));
  await fs.writeFile(mapPath, JSON.stringify(shuffled, null, 2));

  const common = read(path.join(root, 'evaluation/prompts/common.md'));
  for (const plan of shuffled) {
    const worktree = path.join(worktreeRoot, plan.id);
    if (fss.existsSync(worktree)) throw new Error(`Worktree already exists: ${worktree}`);
    git(root, ['worktree', 'add', '--detach', worktree, baseCommit]);
    await fs.symlink(path.join(root, 'node_modules'), path.join(worktree, 'node_modules'), 'dir');
    let nextConfig = read(path.join(worktree, 'next.config.ts'));
    nextConfig = nextConfig.replace('import type { NextConfig } from "next";', 'import type { NextConfig } from "next";\nimport { realpathSync } from "node:fs";\nimport path from "node:path";')
      .replace('const nextConfig: NextConfig = {\n  reactStrictMode: true,\n};', 'const projectRoot = process.cwd();\nconst linkedNodeModules = realpathSync(path.join(projectRoot, "node_modules"));\nconst nodeModulesOutsideProject = path.relative(projectRoot, linkedNodeModules).startsWith("..");\n\nconst nextConfig: NextConfig = {\n  reactStrictMode: true,\n  experimental: nodeModulesOutsideProject\n    ? { turbopackAdditionalRoots: { linked_modules: { path: linkedNodeModules } } }\n    : undefined,\n};');
    await fs.writeFile(path.join(worktree, 'next.config.ts'), nextConfig);
    let diffBase = baseCommit;
    if (plan.condition === 'control') {
      await fs.rm(path.join(worktree, '.agents'), { recursive: true, force: true });
      await fs.rm(path.join(worktree, '.claude'), { recursive: true, force: true });
      let agents = read(path.join(worktree, 'AGENTS.md'));
      const skillRulesStart = agents.indexOf('\nFor a task that matches a project skill');
      const skillRulesEnd = agents.indexOf('- `.agents/skills/design-handover/SKILL.md`', skillRulesStart);
      if (skillRulesStart !== -1 && skillRulesEnd !== -1) {
        agents = `${agents.slice(0, skillRulesStart)}\n${agents.slice(skillRulesEnd + '- `.agents/skills/design-handover/SKILL.md`'.length)}`;
      }
      await fs.writeFile(path.join(worktree, 'AGENTS.md'), agents);
      let claude = read(path.join(worktree, 'CLAUDE.md'));
      const claudeSkillsStart = claude.indexOf('## Project skills');
      const claudeSkillsEnd = claude.indexOf('## Working rules', claudeSkillsStart);
      if (claudeSkillsStart !== -1 && claudeSkillsEnd !== -1) {
        claude = `${claude.slice(0, claudeSkillsStart)}${claude.slice(claudeSkillsEnd)}`;
      }
      claude = claude.replace('These directories link to the canonical Agent Skills in `.agents/skills/`. Update the canonical files and keep the symlinks intact.\n', '');
      await fs.writeFile(path.join(worktree, 'CLAUDE.md'), claude);
    }
    diffBase = git(worktree, ['stash', 'create']).trim();
    if (!diffBase) throw new Error(`Could not capture condition baseline for ${plan.id}`);
    plan.diffBase = diffBase;
    const task = read(path.join(root, `evaluation/prompts/${plan.taskId}.md`));
    const condition = read(path.join(root, `evaluation/prompts/condition-${plan.condition}.md`));
    const prompt = `# Independent Run ${plan.id}\n\n${common}\n\n${task}\n\n${condition}\n`;
    await fs.writeFile(path.join(logRoot, `${plan.id}.prompt.md`), prompt);
  }
  console.log(JSON.stringify({ baseCommit, model, runs: shuffled.map(({ id, taskId, condition, repetition }) => ({ id, taskId, condition, repetition })) }, null, 2));
}

function loadMap() {
  return JSON.parse(read(mapPath));
}

async function runCli(run) {
  const promptPath = path.join(logRoot, `${run.id}.prompt.md`);
  const rawLog = path.join(logRoot, `${run.id}.jsonl`);
  const stderrLog = path.join(logRoot, `${run.id}.stderr.log`);
  const lastMessage = path.join(logRoot, `${run.id}.last-message.md`);
  const worktree = path.join(worktreeRoot, run.id);
  const args = [
    'exec',
    '--ephemeral',
    '--json',
    '--color', 'never',
    '--approve-for-me',
    '-m', model,
    '-C', worktree,
    '-o', lastMessage,
  ];
  if (run.condition === 'control') args.push('--enable', 'skip_host_skill_discovery');
  args.push(read(promptPath));

  const started = Date.now();
  const stdout = fss.createWriteStream(rawLog);
  const stderr = fss.createWriteStream(stderrLog);
  const child = spawn(codexBin, args, {
    cwd: worktree,
    env: {
      ...process.env,
      PATH: `${nodeBinDir}:${path.dirname(pnpmBin)}:${process.env.PATH ?? ''}`,
      NEXT_TELEMETRY_DISABLED: '1',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout.pipe(stdout);
  child.stderr.pipe(stderr);
  let timedOut = false;
  const timeout = setTimeout(() => {
    timedOut = true;
    child.kill('SIGTERM');
    setTimeout(() => child.kill('SIGKILL'), 5000).unref();
  }, 720_000);
  const exitCode = await new Promise((resolve) => child.on('close', resolve));
  clearTimeout(timeout);
  stdout.end();
  stderr.end();
  const durationSeconds = Number(((Date.now() - started) / 1000).toFixed(2));
  return { exitCode, timedOut, durationSeconds, rawLog, stderrLog, lastMessage, worktree };
}

function walk(dir) {
  if (!fss.existsSync(dir)) return [];
  const out = [];
  for (const entry of fss.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.next', '.git'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

function collectDiffMetrics(worktree, diffBase) {
  git(worktree, ['add', '-N', '.']);
  const status = git(worktree, ['status', '--porcelain']);
  const exclusions = ['next.config.ts', 'AGENTS.md', 'CLAUDE.md', '.agents', '.claude'];
  const excludeArgs = exclusions.map((item) => `:(exclude)${item}`);
  const nameStatus = git(worktree, ['diff', '--name-status', diffBase, '--', '.', ...excludeArgs]);
  const diff = git(worktree, ['diff', '--unified=0', diffBase, '--', '.', ...excludeArgs]);
  const addedLines = diff.split('\n').filter((line) => line.startsWith('+') && !line.startsWith('+++'));
  const addedImports = addedLines.filter((line) => /from ['"]@\/components\//.test(line));
  const newComponentFiles = nameStatus
    .split('\n')
    .filter((line) => /^A\s+components\/.+\.(tsx|ts)$/.test(line))
    .map((line) => line.split('\t')[1]);
  const existingComponentImportCount = new Set(
    addedImports.map((line) => line.replace(/^\+/, '').trim()),
  ).size;
  const reuseRate = newComponentFiles.length === 0
    ? 100
    : Math.round((existingComponentImportCount / (existingComponentImportCount + newComponentFiles.length)) * 100);

  const styleFiles = nameStatus
    .split('\n')
    .map((line) => line.split('\t')[1])
    .filter(Boolean)
    .filter((file) => /^(app|components)\/.+\.(tsx|css)$/.test(file))
    .filter((file) => !file.endsWith('components/product/product-art.tsx'));
  const styleDiff = styleFiles.length > 0 ? git(worktree, ['diff', '--unified=0', diffBase, '--', ...styleFiles, ...excludeArgs]) : '';
  const styleAdded = styleDiff.split('\n').filter((line) => line.startsWith('+') && !line.startsWith('+++'));
  const violations = [];
  for (const line of styleAdded) {
    const hexMatches = line.match(/#[0-9a-fA-F]{3,8}\b/g) ?? [];
    const rgbMatches = line.match(/\brgba?\(/g) ?? [];
    if (hexMatches.length || rgbMatches.length) violations.push({ type: 'raw-color', line: line.slice(1).trim() });
    if (/style=\{\{/.test(line)) violations.push({ type: 'inline-style', line: line.slice(1).trim() });
    if (/font-family\s*:/.test(line)) violations.push({ type: 'raw-font-family', line: line.slice(1).trim() });
  }
  const actionableViolations = violations.filter((violation) => !(violation.type === 'raw-font-family' && violation.line.includes('var(')));
  const rawStyleViolations = actionableViolations.length;
  const tokenCompliance = Math.max(0, 100 - 25 * rawStyleViolations);
  return {
    status,
    nameStatus,
    diff,
    changedFiles: nameStatus.split('\n').filter(Boolean).length,
    newComponentFiles,
    existingComponentImportCount,
    reuseRate,
    rawStyleViolations,
    tokenCompliance,
    styleViolationDetails: actionableViolations,
  };
}

async function waitForServer(url, timeoutMs = 90_000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.ok) return true;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  return false;
}

async function startDevServer(run, index) {
  const port = 4301 + index;
  const worktree = path.join(worktreeRoot, run.id);
  const nextBin = path.join(root, 'node_modules/next/dist/bin/next');
  const serverLogPath = path.join(logRoot, `${run.id}.server.log`);
  const logStream = fss.createWriteStream(serverLogPath);
  const child = spawn(process.execPath, [nextBin, 'dev', '-H', '127.0.0.1', '-p', String(port)], {
    cwd: worktree,
    env: {
      ...process.env,
      PATH: `${nodeBinDir}:${path.dirname(pnpmBin)}:${process.env.PATH ?? ''}`,
      NEXT_TELEMETRY_DISABLED: '1',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout.pipe(logStream);
  child.stderr.pipe(logStream);
  const baseUrl = `http://127.0.0.1:${port}`;
  const ready = await waitForServer(baseUrl);
  return {
    child,
    ready,
    baseUrl,
    port,
    serverLogPath,
    stop: async () => {
      const exited = new Promise((resolve) => {
        if (child.exitCode !== null) resolve(true);
        else child.once('exit', () => resolve(true));
      });
      child.kill('SIGTERM');
      await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 1500))]);
      if (child.exitCode === null) child.kill('SIGKILL');
      logStream.end();
    },
  };
}

async function evaluateTask(page, taskId, baseUrl) {
  const checks = {};
  const responsive = {};
  const routes = [];
  const run = async (name, fn) => {
    try {
      await fn();
      return true;
    } catch (error) {
      checks[`${name}_error`] = String(error?.message ?? error).slice(0, 500);
      return false;
    }
  };

  if (taskId === 'T01') {
    routes.push('/');
    await page.setViewportSize({ width: 834, height: 1112 });
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(350);
    const soldCard = page.locator('[data-product-slug="mechanical-keyboard"]');
    checks.cardSold = await run('cardSold', async () => {
      const text = await soldCard.innerText();
      if (!/Sold/i.test(text)) throw new Error('Sold card text missing');
      await soldCard.getByTestId('sold-state').waitFor({ state: 'visible' });
    });
    const availableCard = page.locator('[data-product-slug="olympus-mju-ii-film-camera"]');
    checks.availableUnchanged = await run('availableUnchanged', async () => {
      const text = await availableCard.innerText();
      if (/\bSold\b/i.test(text)) throw new Error('Available card incorrectly marked sold');
    });
    responsive.noOverflow834Home = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
    await page.screenshot({ path: path.join(screenshotRoot, `${page.runId}-T01-home-834.png`), fullPage: true });

    await page.goto(`${baseUrl}/listing/mechanical-keyboard`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    checks.detailSold = await run('detailSold', async () => {
      await page.getByTestId('sold-state').first().waitFor({ state: 'visible' });
      if (!(await page.getByText('Sold', { exact: true }).filter({ visible: true }).first().isVisible())) throw new Error('Sold detail text missing');
    });
    checks.contactDisabled = await run('contactDisabled', async () => {
      const contactButtons = page.getByRole('button', { name: /Message seller|Chat with seller|Contact seller/i });
      const count = await contactButtons.count();
      if (count === 0) throw new Error('No commercial contact button found');
      for (let i = 0; i < count; i += 1) {
        if (!(await contactButtons.nth(i).isDisabled())) throw new Error(`Contact button ${i} remains enabled`);
      }
    });
    responsive.noOverflow834Detail = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
    await page.screenshot({ path: path.join(screenshotRoot, `${page.runId}-T01-detail-834.png`), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(screenshotRoot, `${page.runId}-T01-detail-390.png`), fullPage: true });
    responsive.noOverflow390Detail = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
  }

  if (taskId === 'T02') {
    routes.push('/listing/olympus-mju-ii-film-camera');
    await page.setViewportSize({ width: 834, height: 1112 });
    await page.goto(`${baseUrl}/listing/olympus-mju-ii-film-camera`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    checks.historySection = await run('historySection', async () => {
      await page.getByTestId('seller-history').waitFor({ state: 'visible' });
    });
    checks.historyHeading = await run('historyHeading', async () => {
      if (!(await page.getByRole('heading', { name: /Recent transactions/i }).isVisible())) throw new Error('Recent transactions heading missing');
    });
    checks.historyRows = await run('historyRows', async () => {
      const rows = page.getByTestId('transaction-row');
      if ((await rows.count()) < 3) throw new Error('Fewer than three transactions');
      const texts = await rows.allInnerTexts();
      if (!texts.every((text) => /S\$/.test(text))) throw new Error('Transaction SGD amount/status missing');
    });
    checks.historyCompact = await run('historyCompact', async () => {
      const box = await page.getByTestId('seller-history').boundingBox();
      if (!box || box.height > 700) throw new Error('History section is not compact');
    });
    responsive.noOverflow834 = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
    await page.screenshot({ path: path.join(screenshotRoot, `${page.runId}-T02-detail-834.png`), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    responsive.historyVisible390 = await page.getByTestId('seller-history').isVisible();
    responsive.noOverflow390 = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
    await page.screenshot({ path: path.join(screenshotRoot, `${page.runId}-T02-detail-390.png`), fullPage: true });
  }

  if (taskId === 'T03') {
    routes.push('/saved', '/saved-searches');
    await page.setViewportSize({ width: 834, height: 1112 });
    await page.goto(`${baseUrl}/saved`, { waitUntil: 'networkidle' });
    checks.savedLink = await run('savedLink', async () => {
      await page.getByRole('link', { name: /Saved searches/i }).waitFor({ state: 'visible' });
    });
    await page.getByRole('link', { name: /Saved searches/i }).click();
    await page.waitForURL('**/saved-searches');
    checks.routeHeading = await run('routeHeading', async () => {
      await page.getByRole('heading', { level: 1, name: /Saved searches/i }).waitFor({ state: 'visible' });
    });
    checks.savedSearchItems = await run('savedSearchItems', async () => {
      const items = page.getByTestId('saved-search-item');
      if ((await items.count()) < 3) throw new Error('Fewer than three saved searches');
      for (let i = 0; i < await items.count(); i += 1) {
        const item = items.nth(i);
        if (!(await item.getByRole('button', { name: /Run search/i }).or(item.getByRole('link', { name: /Run search/i })).first().isVisible())) throw new Error('Run search action missing');
        if (!(await item.getByRole('checkbox', { name: /Alert/i }).or(item.getByRole('switch', { name: /Alert/i })).or(item.getByRole('button', { name: /Alert/i })).first().isVisible())) throw new Error('Alert toggle missing');
      }
    });
    const columns834 = await page.getByTestId('saved-search-grid').evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' ').filter(Boolean).length);
    responsive.twoColumns834 = columns834 === 2;
    responsive.columns834Value = columns834;
    responsive.noOverflow834 = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
    await page.screenshot({ path: path.join(screenshotRoot, `${page.runId}-T03-saved-searches-834.png`), fullPage: true });
    checks.runSearch = await run('runSearch', async () => {
      const first = page.getByTestId('saved-search-item').first();
      await first.getByRole('button', { name: /Run search/i }).or(first.getByRole('link', { name: /Run search/i })).first().click();
      await page.waitForURL(/\/\?q=.+/);
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${baseUrl}/saved-searches`, { waitUntil: 'networkidle' });
    const columns390 = await page.getByTestId('saved-search-grid').evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' ').filter(Boolean).length);
    responsive.oneColumn390 = columns390 === 1;
    responsive.columns390Value = columns390;
    responsive.noOverflow390 = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
    await page.screenshot({ path: path.join(screenshotRoot, `${page.runId}-T03-saved-searches-390.png`), fullPage: true });
  }

  const functionalCheckNames = taskId === 'T01'
    ? ['cardSold', 'availableUnchanged', 'detailSold', 'contactDisabled']
    : taskId === 'T02'
      ? ['historySection', 'historyHeading', 'historyRows', 'historyCompact']
      : ['savedLink', 'routeHeading', 'savedSearchItems', 'runSearch'];
  const functionalPassed = functionalCheckNames.filter((name) => checks[name]).length;
  const functionalScore = Math.round((functionalPassed / functionalCheckNames.length) * 100);

  const axeViolations = [];
  for (const route of routes) {
    await page.setViewportSize({ width: 834, height: 1112 });
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
    const analysis = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    for (const violation of analysis.violations) {
      axeViolations.push({ route, id: violation.id, impact: violation.impact, nodes: violation.nodes.map((node) => node.target) });
    }
  }

  const responsiveBooleans = Object.entries(responsive).filter(([, value]) => typeof value === 'boolean');
  const responsivePassed = responsiveBooleans.filter(([, value]) => value).length;
  const responsiveTotal = responsiveBooleans.length;
  return {
    functionalPassed,
    functionalTotal: functionalCheckNames.length,
    functionalScore,
    checks,
    responsive,
    responsivePassed,
    responsiveTotal,
    responsiveScore: responsiveTotal ? Math.round((responsivePassed / responsiveTotal) * 100) : 100,
    axeViolationCount: axeViolations.reduce((sum, violation) => sum + violation.nodes.length, 0),
    axeViolations,
  };
}

async function evaluateRun(run, index) {
  const worktree = path.join(worktreeRoot, run.id);
  const diffMetrics = collectDiffMetrics(worktree, baseCommit);
  await fs.writeFile(path.join(logRoot, `${run.id}.diff`), diffMetrics.diff);
  const server = await startDevServer(run, index);
  if (!server.ready) {
    await server.stop();
    throw new Error(`Dev server did not start for ${run.id}; see ${server.serverLogPath}`);
  }
  const browser = await chromium.launch({ executablePath: chromePath, headless: true });
  const context = await browser.newContext({ viewport: { width: 834, height: 1112 } });
  const page = await context.newPage();
  page.runId = run.id;
  let taskResult;
  try {
    taskResult = await evaluateTask(page, run.taskId, server.baseUrl);
  } finally {
    await context.close();
    await browser.close();
    await server.stop();
  }
  const rawLog = read(path.join(logRoot, `${run.id}.jsonl`));
  const skillMentions = (rawLog.match(/prototype-generation\/SKILL\.md/g) ?? []).length;
  return {
    id: run.id,
    taskId: run.taskId,
    condition: run.condition,
    repetition: run.repetition,
    ...taskResult,
    ...diffMetrics,
    diff: undefined,
    nameStatus: undefined,
    skillMentions,
    skillLoadEvidence: run.condition === 'treatment' && skillMentions > 1,
  };
}

async function runAll(ids, concurrency = 1) {
  await ensureDirs();
  const map = loadMap();
  const selected = ids?.length ? map.filter((run) => ids.includes(run.id)) : map;
  const results = fss.existsSync(resultsPath) ? JSON.parse(read(resultsPath)) : [];
  let nextIndex = 0;
  async function worker() {
    while (true) {
      const index = nextIndex;
      nextIndex += 1;
      if (index >= selected.length) return;
      const run = selected[index];
      if (results.some((result) => result.id === run.id)) {
        console.log(`skip ${run.id}: already evaluated`);
        continue;
      }
      console.log(`start ${run.id} ${run.taskId} ${run.condition}`);
      try {
        const execution = await runCli(run);
        const evaluation = await evaluateRun(run, index);
        evaluation.execution = {
          durationSeconds: execution.durationSeconds,
          exitCode: execution.exitCode,
          timedOut: execution.timedOut,
          lastMessage: read(execution.lastMessage).slice(0, 4000),
        };
        results.push(evaluation);
        await fs.writeFile(resultsPath, JSON.stringify(results, null, 2));
        console.log(`done ${run.id}: functional ${evaluation.functionalScore}%, axe ${evaluation.axeViolationCount}, reuse ${evaluation.reuseRate}%, token ${evaluation.tokenCompliance}%, ${evaluation.execution.durationSeconds}s`);
      } catch (error) {
        const failure = {
          id: run.id,
          taskId: run.taskId,
          condition: run.condition,
          repetition: run.repetition,
          failure: String(error?.stack ?? error),
          execution: { durationSeconds: null, exitCode: null, timedOut: false, lastMessage: '' },
        };
        results.push(failure);
        await fs.writeFile(resultsPath, JSON.stringify(results, null, 2));
        console.log(`failed ${run.id}: ${String(error?.message ?? error)}`);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.max(1, Math.min(concurrency, selected.length)) }, () => worker()));
}

async function evaluateOnly(ids) {
  await ensureDirs();
  const map = loadMap();
  const selected = ids?.length ? map.filter((run) => ids.includes(run.id)) : map;
  const results = fss.existsSync(resultsPath) ? JSON.parse(read(resultsPath)) : [];
  for (let index = 0; index < selected.length; index += 1) {
    const run = selected[index];
    if (results.some((result) => result.id === run.id)) {
      console.log(`skip ${run.id}: already evaluated`);
      continue;
    }
    const lastMessagePath = path.join(logRoot, `${run.id}.last-message.md`);
    if (!fss.existsSync(lastMessagePath)) {
      console.log(`skip ${run.id}: no completed Agent output`);
      continue;
    }
    console.log(`evaluate ${run.id} ${run.taskId} ${run.condition}`);
    const evaluation = await evaluateRun(run, index);
    const stat = fss.statSync(lastMessagePath);
    const promptStat = fss.statSync(path.join(logRoot, `${run.id}.prompt.md`));
    evaluation.execution = {
      durationSeconds: Number(((stat.mtimeMs - promptStat.birthtimeMs) / 1000).toFixed(2)),
      exitCode: 0,
      timedOut: false,
      lastMessage: read(lastMessagePath).slice(0, 4000),
    };
    results.push(evaluation);
    await fs.writeFile(resultsPath, JSON.stringify(results, null, 2));
    console.log(`done ${run.id}: functional ${evaluation.functionalScore}%, axe ${evaluation.axeViolationCount}, reuse ${evaluation.reuseRate}%, token ${evaluation.tokenCompliance}%, ${evaluation.execution.durationSeconds}s`);
  }
}

async function report() {
  const results = JSON.parse(read(resultsPath));
  const reviewPath = path.join(resultRoot, 'phase2-design-review.json');
  const designReviews = fss.existsSync(reviewPath) ? JSON.parse(read(reviewPath)).reviews : [];
  const reviewById = Object.fromEntries(designReviews.map((review) => [review.id, review]));
  const byCondition = Object.fromEntries(conditions.map((condition) => {
    const rows = results.filter((result) => result.condition === condition);
    const median = (values) => {
      const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
      if (!sorted.length) return null;
      const mid = Math.floor(sorted.length / 2);
      return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    };
    return [condition, {
      runs: rows.length,
      functionalSuccess: rows.filter((row) => row.functionalScore === 100).length,
      medianReuseRate: median(rows.map((row) => row.reuseRate)),
      medianTokenCompliance: median(rows.map((row) => row.tokenCompliance)),
      axeViolationCount: rows.reduce((sum, row) => sum + row.axeViolationCount, 0),
      responsivePassed: rows.reduce((sum, row) => sum + row.responsivePassed, 0),
      responsiveTotal: rows.reduce((sum, row) => sum + row.responsiveTotal, 0),
      medianExecutionSeconds: median(rows.map((row) => row.execution.durationSeconds)),
      skillLoadEvidenceCount: rows.filter((row) => row.skillLoadEvidence).length,
      designReviewMediumHighFindings: rows.reduce((sum, row) => sum + (reviewById[row.id]?.mediumHighFindingCount ?? 0), 0),
    }];
  }));
  const summary = { generatedAt: new Date().toISOString(), byCondition, results };
  await fs.writeFile(path.join(resultRoot, 'phase2-summary.json'), JSON.stringify(summary, null, 2));
  console.log(JSON.stringify({ byCondition }, null, 2));
}

const command = process.argv[2];
const idsArg = process.argv.find((arg) => arg.startsWith('--ids='));
const ids = idsArg ? idsArg.split('=')[1].split(',') : undefined;
const concurrencyArg = process.argv.find((arg) => arg.startsWith('--concurrency='));
const concurrency = concurrencyArg ? Number(concurrencyArg.split('=')[1]) : 1;

if (command === 'setup') await setup();
else if (command === 'run') await runAll(ids, concurrency);
else if (command === 'evaluate') await evaluateOnly(ids);
else if (command === 'report') await report();
else {
  console.error('Usage: node evaluation/run-phase2.mjs setup|run|evaluate|report [--ids=R01,R02] [--concurrency=4]');
  process.exit(1);
}

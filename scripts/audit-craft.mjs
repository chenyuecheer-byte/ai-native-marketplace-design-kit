import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';

const targets = [
  { id: 'local', baseUrl: 'http://127.0.0.1:3000' },
  { id: 'production', baseUrl: 'https://ai-native-marketplace-design-kit.vercel.app' },
];

const routes = [
  { id: 'home', path: '/' },
  { id: 'listing', path: '/listing/olympus-mju-ii-film-camera' },
  { id: 'sell', path: '/sell' },
  { id: 'saved', path: '/saved' },
  { id: 'design-system', path: '/design-system' },
];

const viewports = [
  { id: 'mobile', width: 390, height: 844 },
  { id: 'foldable', width: 717, height: 900 },
  { id: 'tablet', width: 834, height: 1112 },
  { id: 'desktop', width: 1440, height: 1000 },
];

const outputDir = path.resolve(process.env.EVIDENCE_DIR ?? '.eval-private/phase1/raw-screenshots');
await fs.mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});

const results = [];
for (const target of targets) {
  for (const route of routes) {
    for (const viewport of viewports) {
      const page = await browser.newPage({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
      });
      const consoleErrors = [];
      const failedRequests = [];
      page.on('console', (message) => {
        if (message.type() === 'error') consoleErrors.push(message.text());
      });
      page.on('pageerror', (error) => consoleErrors.push(error.message));
      page.on('requestfailed', (request) => failedRequests.push(`${request.method()} ${request.url()}`));

      const response = await page.goto(`${target.baseUrl}${route.path}`, {
        waitUntil: 'networkidle',
        timeout: 45_000,
      });
      await page.waitForTimeout(route.id === 'home' ? 450 : 150);

      const metrics = await page.evaluate(() => {
        const grid = document.querySelector('.product-grid');
        const cards = [...document.querySelectorAll('[data-testid="product-card"]')];
        const layout = document.querySelector('.listing-layout');
        const sidebar = document.querySelector('.listing-sidebar');
        const tabbar = document.querySelector('.mobile-tabbar');
        const visibleText = document.body.innerText.replace(/\s+/g, ' ').trim();
        return {
          title: document.title,
          h1: document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim() ?? null,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          scrollHeight: document.documentElement.scrollHeight,
          gridColumns: grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length : null,
          firstCardWidth: cards[0]?.getBoundingClientRect().width ?? null,
          cardCount: cards.length,
          listingLayoutColumns: layout ? getComputedStyle(layout).gridTemplateColumns.split(' ').filter(Boolean).length : null,
          sidebarDisplay: sidebar ? getComputedStyle(sidebar).display : null,
          mobileTabbarDisplay: tabbar ? getComputedStyle(tabbar).display : null,
          visibleTextLength: visibleText.length,
          bodyOverflowX: getComputedStyle(document.body).overflowX,
        };
      });

      const prefix = `${target.id}-${route.id}-${viewport.id}`;
      await page.screenshot({ path: path.join(outputDir, `${prefix}-viewport.png`), fullPage: false });
      if (target.id === 'local') {
        await page.screenshot({ path: path.join(outputDir, `${prefix}-full.png`), fullPage: true });
      }

      results.push({
        target: target.id,
        route: route.id,
        viewport: viewport.id,
        width: viewport.width,
        height: viewport.height,
        status: response?.status() ?? null,
        ...metrics,
        overflow: metrics.scrollWidth > metrics.clientWidth,
        consoleErrors,
        failedRequests,
      });
      await page.close();
    }
  }
}

await fs.writeFile(
  path.resolve('.eval-private/phase1/craft-audit-raw.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), results }, null, 2),
);
console.log(JSON.stringify(results, null, 2));
await browser.close();

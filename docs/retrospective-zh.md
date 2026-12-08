# Sift 中文技术复盘与索引

> 本文用于个人学习、面试准备与后续维护。它只记录实际执行和验证过的内容；原始未脱敏 Trace 留在本地 `.eval-private/`，不进入公开仓库。

## 0. 快速索引

| 内容 | 文档 / 路径 |
| --- | --- |
| 项目入口与运行方式 | `README.md` |
| 工程执行日志 | `docs/engineering-log.md` |
| 知识权威索引 | `docs/knowledge-map.md` |
| 产品流程 | `docs/product-flows.md` |
| 设计模式 | `docs/design-patterns.md` |
| 组件规范 | `docs/component-guidelines.md` |
| 设计审计 | `docs/design-audit.md` |
| 评测总结 | `docs/evaluation.md` |
| Phase 2 英文实验报告 | `evaluation/reports/phase2-evaluation.md` |
| Phase 2 原始脱敏指标 | `evaluation/raw-results/phase2-metrics.json` |
| 匿名盲审结果 | `evaluation/raw-results/phase2-design-review.json` |
| 实验 Harness | `evaluation/run-phase2.mjs` |
| Skills | `.agents/skills/*/SKILL.md` |
| 最终截图 | `docs/screenshots/final-*.png` |
| Phase 1 before/after | `docs/screenshots/audit-2026-12-09/` |

## 1. 系统全景

Sift 由五层组成：

```text
产品体验层
  Explore / Listing / Sell / Saved / Portfolio

交互与状态层
  MarketplaceProvider / ChatDrawer / Toast / Favorites / Local listings

组件与模式层
  UI primitives / ProductCard / SellerCard / StatePanel / ProductGrid

设计基础设施层
  Design Tokens / Global CSS / Living Design System

知识与 Agent 层
  AGENTS.md / CLAUDE.md / Product Docs / Knowledge Map / Agent Skills / Evaluation Harness
```

关键关系：

- `lib/types.ts` 与 `lib/data.ts` 定义产品语义和演示数据。
- `MarketplaceProvider` 管理收藏、本地发布、聊天与通知。
- 页面只做流程组合，可复用 UI 放在 `components/ui` 和领域组件目录。
- Design Tokens 全部在 `app/globals.css` 根部定义。
- 文档负责解释规则，测试负责挑战规则，截图负责证明视觉结果。
- Skills 不是产品功能，而是让 Agent 找到规则、复用组件并输出可验证结果的执行协议。

## 2. Phase 1：UI Craft Audit

### 为什么做

项目已经可运行，但“功能存在”不等于“设计成熟”。需要以真实浏览器截图识别用户可感知的问题，尤其要验证 tablet 密度与详情页首屏信息。

### 怎么做

1. 读取 AGENTS、CLAUDE、三个 Skills 和全部产品/设计文档。
2. 使用 Playwright + Chrome 捕获 production 和本地环境的 5 个核心页面 × 4 个视口。
3. 生成 contact sheet 并人工查看截图，而不是只看 DOM。
4. 测量 `scrollWidth/clientWidth`、grid columns、page height 和首屏可见商业信息。
5. 通过真实键盘与发布后 reload 复现 Focus Trap 和照片持久化问题。
6. 修复后重新截图并复测。

### 核心发现

| 问题 | 证据 | 修复 |
| --- | --- | --- |
| 834px 商品卡约 385px，10 个商品形成 5 行长页面 | production before 截图，页面高 6270px | 821–940px 改为 3 列；卡片约 252px，页面高 5336px |
| 834px 详情页把 Gallery 全宽堆叠，价格/卖家/CTA 被推后 | before 截图，页面高 4355px | 434px Gallery + 324px 商业侧栏；页面高 3212px，CTA 首屏可见 |
| 发布照片只存在预览 | 发布、导航、reload 后图片数为 0 | 浏览器内压缩为最大 1280px，随 listing 持久化；失败时回退生成图 |
| Chat Focus 可逃逸 | Tab 第 5 次离开 dialog，Escape 后焦点落到无关链接 | Tab/Shift+Tab 循环，关闭时恢复 opener |
| 本地截图含 Next dev indicator | 视觉检查 | `devIndicators: false`，仅影响开发环境 |

### 取舍

- 717px 仍保持 2 列和单栏详情，因为 2 列商品在折叠屏更易读，详情双栏会造成侧栏过窄。
- 移动端仍使用固定底部导航和 listing action bar；通过 body padding 与层级偏移保证内容可达。
- 照片没有引入 IndexedDB 或服务端上传，以保持 local-only MVP 边界。

## 3. Phase 2：真实 Agent Skills 实验

### 为什么做

不能仅凭“项目里有 Skills”就声称有效。必须使用独立 Agent Session、隔离 worktree 和统一外部 Harness 验证。

### 实验设计

- 同一 base commit：`9f24fc2`。
- 同一模型参数：`deepseek-v4.1-flash`。
- 同一 Codex CLI 版本和审批策略。
- T01 sold state、T02 transaction history、T03 saved searches。
- Control：移除 `.agents`/`.claude`，移除 Skill 相关共同规则，启用 `skip_host_skill_discovery`。
- Treatment：保留 Skills，并要求读取 `prototype-generation`。
- 每个任务、每个条件运行 2 次，共 12 次。
- 每次独立 worktree，位于主仓库之外的 `/private/tmp`。

### Skills 加载机制

校准阶段实际验证：

- Control 输出 `NONE`。
- Treatment 发现 `design-handover`、`design-review`、`prototype-generation`。
- 正式 Treatment 6/6 有 Skill 文件加载证据，Control 0/6。

第一次校准失败：worktree 嵌套在主仓库内时可以向上发现父目录 Skills。实验未计入正式结果；改为外部 worktree 并物理移除 Control Skills 后重新校准。

另外，一个 pilot 因共享 `node_modules` symlink 需要 Turbopack additional root 而未计入正式 12 runs。所有正式 worktree 预置了相同环境修复。

### Harness 与指标

`evaluation/run-phase2.mjs` 负责：

- 启动独立 CLI Session。
- 保存 prompt、JSONL trace、stderr、last message、diff。
- 在独立端口启动每个 worktree 的 Next dev server。
- 运行任务特有黑盒检查。
- 运行 axe。
- 检查 390/834 横向溢出和 task-specific 列数。
- 解析 diff，计算组件复用率、Token compliance 和 raw style violations。
- 保存截图与脱敏 JSON。

### 原始结果

| 指标 | Control | Treatment |
| --- | ---: | ---: |
| Functional success | 6/6 | 6/6 |
| Median reuse | 100% | 100% |
| Median token compliance | 100% | 100% |
| Axe violation nodes | 0 | 3 |
| Responsive checks | 20/20 | 20/20 |
| Blind medium/high findings | 1 | 1 |
| Median execution time | 276.68s | 278.67s |

结论：在这个小样本中，没有证据表明 Skill 改善了上述指标。Treatment 的 R03 仍然出现 3 个 `label-content-name-mismatch` 节点。

### 修正 Skill 后的单独验证

新增规则：

> 当控件有可见文本时，accessible name 必须按相同顺序包含该文本；不能用省略或改写可见文案的 `aria-label`。

单独 `PV-T03-R1` 验证结果：

- Functional 100%。
- Responsive 4/4。
- Axe 0。
- Skill 加载证据：有。

该结果不并入原始 12-run 对比。

## 4. Phase 3：Design Knowledge Base

### 为什么做

Phase 2 说明“给 Agent 一个 Skill 文件”并不自动保证合规。Agent 需要明确的权威来源与冲突优先级。

### 做了什么

- 新增 `docs/knowledge-map.md`。
- 定义规范优先级：AGENTS/CLAUDE → Product Flows → Design Patterns → Component Guidelines → Tokens → Skills → Evidence。
- 修正旧的 940px 阈值、2/2/2/4 网格和“缺少 Focus Trap/照片持久化”的过时描述。
- 新增可见文本/accessible name 一致性、误导性 enabled 控件、颜色单独表达状态等 anti-pattern。
- 三个 Skills 都引用 Knowledge Map；Prototype Generation 与 Design Review 增加 R03 失败派生规则。

### 为什么没有新建更多文档

现有文档已经覆盖产品、模式、组件和证据。新增重复文档会增加规则漂移，所以只新增“索引/权威路由”，没有复制完整规则。

## 5. Phase 4：Portfolio Case Study

### 为什么做

Marketplace 用户与 Hiring Manager 的阅读目标不同。Hiring Manager 需要快速理解：问题、个人职责、系统思维、AI 使用边界、验证方式和限制。

### 页面结构

`/portfolio` 包含：

1. Problem and Design Goals
2. My Role and AI-assisted Development
3. Marketplace Experience
4. Design System Architecture
5. Product Knowledge Base
6. AI Skills Workflow
7. Before and After
8. Adaptive Design
9. Evaluation Results
10. Limitations and Next Steps

### 证据设计

- 使用 production before 与测量后的 after 截图，而不是虚构 mockup。
- 834 before/after 展示 2→3 列变化。
- 实验结果直接来自 `phase2-metrics.json`。
- 明确区分 Human、AI-assisted 与 Automated verification。
- 没有用户访谈、转化率、营收或生产用户反馈。
- 公开页面没有把项目写成 Carousell 官方产品。

## 6. Phase 5：最终验证与部署

### 做了什么

- 在 production build 上串行运行全部测试，避免并行 Playwright artifact 冲突。
- 34/34 Playwright 测试通过，其中 24 个行为/质量测试和 10 个截图测试。
- 6 routes × 4 viewports，共 24 个响应式比较全部无横向溢出。
- axe A/AA 在 Explore、Listing、Sell、Saved、Design System、Portfolio 六个路由均无违规。
- `pnpm audit --prod` 无已知漏洞。
- 最终截图全部来自 production build，并禁用 Next dev indicator。
- Phase 1–5 分别形成独立 commit；验证分支 fast-forward 到 main。
- Vercel 通过 GitHub 自动部署，production 状态 READY。
- 全新无 Cookie 浏览器验证六个公网路由均 200、无登录墙、无 console/page/request error。
- Portfolio 公网页面 10 个章节、12 行结果、9 张图片全部加载；390px 无溢出。

### 部署证据

- GitHub main commit: `6867575`
- Vercel production: `https://ai-native-marketplace-design-kit.vercel.app`
- Portfolio: `https://ai-native-marketplace-design-kit.vercel.app/portfolio`
- 自动部署状态：READY
- 部署保护：Vercel Authentication 关闭

## 6. 关键失败与定位过程

### 6.1 Continue 按钮跳过 Review

原因：React 在同一 DOM 节点上把 `type="button"` 改为 `type="submit"`，浏览器默认行为读取了更新后的 type。

修复：给 Continue/Publish 不同 React key，强制节点替换。

### 6.2 SGD 显示为 `$`

原因：`Intl.NumberFormat('en-SG', { currency: 'SGD' })` 在当前环境输出 `$`。

修复：`formatPrice()` 显式输出 `S$`。

### 6.3 Focus Trap 失败

现象：Tab 第 5 次离开 dialog，Escape 后焦点未恢复。

修复：在 dialog 内收集 focusable、拦截首尾 Tab、关闭时恢复 opener。

### 6.4 照片消失

现象：发布后图片数为 0，reload 后仍为 0。

修复：Canvas 压缩、listing 数据结构扩展、localStorage 持久化、quota fallback。

### 6.5 Skills 校准被污染

现象：Control 仍发现三个项目 Skills。

根因：worktree 嵌套在主仓库中，可以向上发现 `.agents`；仅靠 feature flag 不够。

修复：worktree 移到 `/private/tmp`，Control 物理移除 Skills，并增加 condition baseline。

### 6.6 R03 accessible-name mismatch

现象：可见文案为 Alerts On/Off，`aria-label` 为 Alerts for …: on/off，axe 报 3 个 serious 节点。

修复路径：更新 Skill 和组件规范，独立 post-iteration run 验证通过。

### 6.7 Harness 指标误算

问题：数值列数被算入 responsive 布尔分母；`var(--font-display)` 被误判为 raw font。

修复：只统计布尔检查；仅拒绝非 token 字体值。修正后 12-run 原始数据重新计算，未修改任何任务产物。

## 7. 如何复现

### 产品

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm test:e2e
pnpm build
```

### Skills 实验

```bash
node evaluation/run-phase2.mjs setup
node evaluation/run-phase2.mjs run --ids=R01,R02 --concurrency=2
node evaluation/run-phase2.mjs evaluate --ids=R01,R02
node evaluation/run-phase2.mjs report
```

### Portfolio

```bash
open http://localhost:3000/portfolio
```

## 8. 面试可能追问

### 为什么 tablet 选 3 列而不是机械沿用 2 列？

因为 production 834px 截图中卡片宽约 385px，10 个商品形成 5 行。改成 3 列后卡片仍可读，页面从 6270px 降到 5336px。717px 保持 2 列，因为宽度不足以安全放置 3 列。

### 为什么详情页 tablet 用双栏？

旧布局 Gallery 全宽，价格、卖家和 CTA 被推后。双栏让商业决策在第一屏可见，同时页面高度从 4355px 降到 3212px。

### 为什么照片用 localStorage 而不是 IndexedDB？

单照片 MVP 且每张压缩到 1280px 后体积可控。为了保持边界简单，localStorage 足够；多图和更大容量会迁移到 IndexedDB。

### 如何保证 Agent 没有作弊或编造？

- 独立 CLI Session。
- 独立 worktree。
- 统一 prompt、模型和工具权限。
- 外部 Harness 统一测试。
- 原始 JSONL、diff、截图和 server log 留档。
- Control/Treatment 盲化后由不知道 mapping 的 Agent 做设计评审。
- 结论允许中性或负向。

### 为什么 Skill 没有胜出？

小样本且任务较简单，Control 的共享 AGENTS/文档已经提供大量上下文。Skill 增加了流程要求，但 R03 仍暴露 accessible-name 缺失，说明 Skill 需要更具体的可测试规则。

### 下一轮实验怎么改进？

- 增加任务数量和多样性。
- 固定并发或记录并发影响。
- 对 evaluator 做评分一致性校准。
- 将组件复用和 token 检查从正则升级为 AST。
- 引入失败任务专门考察无障碍和持久化边界。

## 9. 当前局限

- 无数据库、鉴权、支付、真实消息和审核。
- 照片只存储在当前浏览器。
- 自动 axe 不能替代 VoiceOver/NVDA 手工测试。
- 实验样本小，执行环境包含并发和模型延迟噪声。
- Portfolio 截图来自真实运行，但 seed 商品仍是演示数据。

# Sift — AI-Native Marketplace Design System & Prototyping Kit

An original, runnable marketplace concept for Singapore second-hand goods, built as a product-design portfolio project for the Carousell Product Design Team internship context.

Sift treats design infrastructure as part of the product: reusable tokens and components, documented flows, project-level agent skills, browser-based design review, and real automated evidence all live beside the Next.js app.

> Sift is an independent concept. It is not affiliated with, endorsed by, or presented as Carousell.


## Live Demo

**Production:** [https://ai-native-marketplace-design-kit.vercel.app](https://ai-native-marketplace-design-kit.vercel.app)

The production deployment is public and does not require a Vercel account or login.

**Portfolio case study:** [https://ai-native-marketplace-design-kit.vercel.app/portfolio](https://ai-native-marketplace-design-kit.vercel.app/portfolio)

![Sift Explore at wide viewport](docs/screenshots/final-home-wide.png)

## Why this project

Marketplace design is not just a grid of product cards. Buyers need condition context, seller trust, distance, fair pricing, clear handover options, and a safe way to ask questions. Sellers need guidance that produces honest, useful listings rather than blank forms.

Sift explores that problem through three core flows:

1. **Discover** — search, categories, condition filters, sort, save, and compare.
2. **Evaluate** — gallery, honest condition, seller context, delivery detail, safety guidance, and chat entry.
3. **Publish** — photo, details, SGD price, handover options, live preview, review, and local publish.

The design direction is intentionally distinct from Carousell: warm paper, ink green, editorial Fraunces typography, lime commercial signals, original vector product art, and compact marketplace utility.

## What is included

### Product experience

- Singapore-focused product catalogue with SGD pricing and neighbourhood context.
- Condition system: Like new, Good, Well used.
- Seller rating, response expectation, verification, and safety guidance.
- Favorites persisted in local browser storage.
- Category, condition, search, and sort composition.
- Product gallery with three visual views.
- Seller chat drawer with suggested questions and prototype-safe messaging behavior.
- Three-step publishing flow with validation, live preview, review, and success state.
- Saved collection with empty-state recovery.
- Mobile navigation and listing action bar.

### Design system

- Semantic color, type, spacing, radius, elevation, motion, and layout tokens.
- Reusable Button, Badge, ConditionBadge, Input, Textarea, FormField, StatePanel, Skeleton, ToastRegion, ProductArt, ProductCard, ProductGrid, SellerCard, and flow components.
- Loading, empty, error, disabled, success, missing-content, and pressed states.
- Interactive `/design-system` catalogue showing tokens, variants, states, patterns, and documentation links.
- `/portfolio` case study with real product screenshots, measured design decisions, neutral agent-skill experiment results and explicit limitations.

### AI-native design infrastructure

- Root `AGENTS.md` and `CLAUDE.md` contracts.
- Product, pattern, component, audit, evaluation, and handover documentation.
- Three Agent Skills in canonical `.agents/skills/` form:
  - Prototype Generation.
  - Design Review.
  - Design Handover.
- Claude Code-compatible links in `.claude/skills/`.
- A reuse gate that requires agents to search existing components/tokens before inventing new UI.
- Browser-verifiable design contracts rather than purely prompt-based style guidance.

### Verification

- Playwright tests for all core flows.
- Responsive matrix across mobile, foldable, tablet, and wide viewports.
- Horizontal overflow measurement for 20 route/viewport combinations.
- Axe WCAG 2.0/2.1 A/AA scans on six routes.
- Design-contract tests for tokens, typography, component hierarchy, and state examples.
- Before/after browser screenshots.
- Completed 12-run with/without-skills experiment with anonymized blind review, raw metrics and a neutral-result report.

## Screenshots

| Explore — mobile | Explore — foldable |
| --- | --- |
| ![Explore mobile](docs/screenshots/final-home-mobile.png) | ![Explore foldable](docs/screenshots/final-home-foldable.png) |

| Listing detail — wide | Publish — foldable |
| --- | --- |
| ![Listing detail](docs/screenshots/final-listing-wide.png) | ![Publish flow](docs/screenshots/final-sell-foldable.png) |

| Design system — wide | Portfolio case study |
| --- | --- |
| ![Sift design system](docs/screenshots/final-design-system-wide.png) | [Open `/portfolio` live](https://ai-native-marketplace-design-kit.vercel.app/portfolio) |

Baseline captures made before the redesign are available in [`docs/screenshots`](docs/screenshots).

## Project boundary and contribution

### Starting point

This project was built from a **self-created Next.js baseline** using AI-assisted development. It is not a clone, copy, or derivative of an existing marketplace codebase.

The provided workspace was an **empty Git repository**:

- no commits;
- no `package.json`;
- no source or configuration;
- no existing Next.js Ecommerce Starter checkout.

A minimal local bootstrap baseline was created and captured for an honest before/after comparison. It is not represented as an upstream project.

### Original work delivered

All application source, documentation, design tokens, original SVG artwork, demo data, tests, and skills in this repository were created for this task. AI tools were used as development assistants for implementation, review, and documentation; the product and deployment decisions were validated through the recorded browser and test evidence. This includes:

- product and design strategy;
- information architecture and flows;
- visual design and responsive behavior;
- component system and state model;
- local persistence and interaction prototype;
- AI instructions and skills;
- browser audit, automated tests, and screenshots.

### External references

The brief referenced Vendure Design, shadcn/ui skills, and Darkaxis Marketplace for architecture and process inspiration. No source code, visual assets, or proprietary content from those projects is copied into this repository. See [`docs/references.md`](docs/references.md).

## Technical architecture

```text
app/                         Next.js App Router routes
components/
  providers/                 Shared client marketplace state
  ui/                        Reusable UI primitives
  product/                   Original art, cards, grid
  home/                      Discovery composition
  listing/                   Detail, gallery, seller
  sell/                      Progressive publishing
  chat/                      Seller conversation drawer
  design-system/             Living catalogue
  portfolio/                 Hiring-manager case study
lib/                         Domain types, seed data, formatting
docs/                        Product, design, audit, evaluation, handover
.agents/skills/              Canonical Agent Skills
.claude/skills/              Claude Code symlinks
tests/                       Playwright flow/responsive/a11y/contract tests
```

### Stack

- Next.js 16.5.1.
- React 19.3.1.
- Strict TypeScript.
- Plain CSS with semantic custom properties.
- `lucide-react` for interface icons.
- Variable font packages for local Fraunces and DM Sans assets.
- Playwright + `@axe-core/playwright`.

### State and persistence

- Seed products: `lib/data.ts`.
- Favorites key: `sift:favorites`.
- User-published listings key: `sift:published-listings`.
- Shared state: `components/providers/marketplace-provider.tsx`.
- No server database, real auth, payment, message transport, or LLM API.

## Getting started

Requirements: Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
pnpm build
pnpm start
```

## Test commands

```bash
pnpm typecheck
pnpm test:e2e
pnpm test:e2e tests/core-flows.spec.ts
pnpm test:e2e tests/responsive.spec.ts
pnpm test:e2e tests/accessibility.spec.ts
pnpm test:e2e tests/design-contract.spec.ts
pnpm test:screenshots
```

On a machine without a Playwright-managed browser, install Chromium:

```bash
pnpm exec playwright install chromium
```

The included config detects local Google Chrome on macOS. Override with:

```bash
PLAYWRIGHT_EXECUTABLE_PATH=/path/to/chrome pnpm test:e2e
```

## Evaluation snapshot

The recorded run covers:

- **4** core-flow tests.
- **6** responsive tests.
- **20** route/viewport no-overflow comparisons.
- **5** axe WCAG A/AA route scans.
- **1** keyboard order test.
- **3** design-contract tests.

Full recorded production-build suite: **34/34 passed** — 24 behavior/quality tests plus 10 screenshot captures.

Final accessibility result: **0 axe violations** across Explore, listing detail, Sell, Saved, and Design System.

Real issues found and fixed during testing:

- Review was skipped because a `Continue` DOM node changed into a submit button during the same click default action.
- SGD was rendered as `$` instead of explicit `S$`.
- The file input lacked an accessible label.
- Token labels and a layered hero badge failed contrast checks; the overlapping badge was removed.

Full measurements and limitations are in [`docs/evaluation.md`](docs/evaluation.md) and [`docs/design-audit.md`](docs/design-audit.md).

## Design decisions

### Warm editorial marketplace

The product should feel curated rather than transactional. Paper surfaces and serif headings create calm; crisp controls preserve utility.

### One commercial signal

Lime indicates creation and freshness. Ink carries primary navigation/action. Coral is limited to live or disruptive signals.

### Condition is not a tag

Condition has a dedicated domain type, badge, filter, detail scale, and publishing selector. It is central to buyer trust.

### Responsive means structural change

The app does not merely shrink. It changes navigation, action placement, grid density, detail composition, and chat presentation at key widths.

### Skills teach reuse

The project skills encode a reuse gate: search tokens/components/docs, compose existing primitives, create new UI only when a documented gap exists, then verify with real browser evidence.

## Known limitations

- Local-only prototype: no production persistence, auth, payment, order, moderation, or real messaging.
- Uploaded photos are compressed locally and stored with published listings in browser storage; large-photo fallback behavior is explicit, but there is still no server upload or image CDN.
- Product likes, reviews, and response times are seed content.
- Chat traps keyboard focus and restores it to the opener, but still does not provide real message transport.
- Automated accessibility testing does not replace manual screen-reader use.
- The 12-run experiment found no measured quality advantage for the custom Skill and included one Treatment accessibility failure; conclusions are limited to the small task sample.
- Seed listings use original vector art; user-published listings can display a locally stored photo.

## Documentation

- [Knowledge map](docs/knowledge-map.md)
- [Product flows](docs/product-flows.md)
- [Design patterns](docs/design-patterns.md)
- [Component guidelines](docs/component-guidelines.md)
- [Design audit](docs/design-audit.md)
- [Evaluation](docs/evaluation.md)
- [Phase 2 controlled experiment](evaluation/reports/phase2-evaluation.md)
- [Handover](docs/handover.md)
- [中文技术复盘](docs/retrospective-zh.md)
- [References and license notes](docs/references.md)

## License

Original application code is released under the [MIT License](LICENSE). Refer to `docs/references.md` before importing third-party code or assets.

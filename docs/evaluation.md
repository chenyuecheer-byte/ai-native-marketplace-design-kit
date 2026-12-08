# Evaluation Report

## 1. Objective

Evaluate whether the Sift prototype:

- supports discovery, listing evaluation, and publishing as runnable flows;
- remains usable at mobile, foldable, tablet, and wide viewports;
- exposes loading, empty, error, disabled, and success states;
- passes automated WCAG A/AA checks on core routes;
- follows its own token and component contracts;
- provides honest before/after evidence without invented performance claims.

## 2. Environment

| Item | Value |
| --- | --- |
| Date | 2026-12-09 |
| OS | macOS, local desktop runtime |
| Browser | Google Chrome, headless via Playwright 1.65.2 |
| Framework | Next.js 16.5.1, React 19.3.1 |
| Node.js | 24.22.3 |
| TypeScript | Strict mode, `tsc --noEmit` |
| App state | Seeded local data + browser `localStorage` |

## 3. Test suites

### Core flows

`tests/core-flows.spec.ts`

Actual result: **4 passed**.

1. Discovery filters by category and condition; favorite persists into Saved.
2. Listing detail gallery, save, seller information, and chat drawer.
3. Three-step publishing creates and opens a new local listing.
4. Empty saved and no-results states are reachable and actionable.

### Responsive matrix

`tests/responsive.spec.ts`

Actual result: **6 passed**.

Coverage:

- 6 routes × 4 viewports = 24 comparisons.
- Routes: Explore, listing detail, Sell, Saved, Design System, Portfolio.
- Viewports: 390 × 844, 717 × 900, 834 × 1112, 1440 × 1000.
- Measured `scrollWidth <= clientWidth` on every comparison.
- Product grid column counts: 2 / 2 / 3 / 4.
- Mobile tab bar and listing CTA reachability.

### Accessibility

`tests/accessibility.spec.ts`

Actual result: **6 passed**.

- Axe scans on all six routes using WCAG 2.0/2.1 A/AA tags.
- Final axe violation count: **0**.
- Keyboard focus sequence verified through skip link, announcement action, and home link.

Initial automated audit found:

- 1 missing-label violation on the Sell file input.
- 1 home-page contrast violation in the layered hero stage; the redundant overlapping badge was removed.
- 3 design-system contrast violations caused by reduced-opacity token labels.

Those issues were fixed and the suite was rerun successfully.

### Design contract

`tests/design-contract.spec.ts`

Actual result: **3 passed**.

- Semantic token values and font roles resolve in the browser.
- Product cards preserve condition → favorite → title → SGD price → seller → location hierarchy.
- Design-system page exposes button variants plus empty/error states.

### Combined

Actual full production-build suite: **34 passed** — 24 behavior/quality tests plus 10 final screenshot captures across core, responsive, accessibility, design-contract and portfolio tests.

This count is a correctness result, not a benchmark or comparison claim.

A separate anonymous production check loaded all six routes: Explore, listing detail, Sell, Saved, Design System and Portfolio each returned HTTP 200 with no login wall, **0 console errors**, **0 page errors** and **0 failed resource requests**. Search for `camera` returned one matching product. Portfolio rendered 10 sections, 12 result rows and all 9 optimized images; 390px Explore and Portfolio had no horizontal overflow.

## 4. Visual evidence

| State | Screenshot |
| --- | --- |
| Baseline desktop | `docs/screenshots/00-bootstrap-baseline-desktop.png` |
| Baseline mobile | `docs/screenshots/00-bootstrap-baseline-mobile.png` |
| Final Explore mobile | `docs/screenshots/final-home-mobile.png` |
| Final Explore foldable | `docs/screenshots/final-home-foldable.png` |
| Final Explore tablet | `docs/screenshots/final-home-tablet.png` |
| Final Explore wide | `docs/screenshots/final-home-wide.png` |
| Final listing detail wide | `docs/screenshots/final-listing-wide.png` |
| Final Sell foldable | `docs/screenshots/final-sell-foldable.png` |
| Final Design System wide | `docs/screenshots/final-design-system-wide.png` |
| Final Portfolio wide | `docs/screenshots/final-portfolio-wide.png` |
| Final Portfolio tablet | `docs/screenshots/final-portfolio-tablet.png` |
| Final Portfolio mobile | `docs/screenshots/final-portfolio-mobile.png` |
| 834px tablet before | `docs/screenshots/audit-2026-12-09/production-before-home-tablet-full.png` |
| 834px tablet after | `docs/screenshots/audit-2026-12-09/after-home-tablet-full.png` |

Screenshots are real browser captures from the running application. Final captures are generated from a production build with framework-dev indicators disabled.

## 5. State coverage assessment

| State | Evidence |
| --- | --- |
| Loading | `ProductCardSkeleton`, temporary discovery loading, route loading, provider hydration guards |
| Empty | Saved empty state, Explore no-results state, missing listing state |
| Error | App error route, inline field errors, toast errors |
| Disabled | Publish Continue/Publish states, design-system button example, disabled input example |
| Success | Favorite toast, share feedback, publish confirmation |
| Interaction | Hover lift, focus rings, active pressed states, chat drawer, gallery view switch |

## 6. Design-system adherence

The browser contract test verifies that the running UI, not only source definitions, resolves:

- Paper: `#f6f2e9`
- Ink: `#172019`
- Lime: `#d7ff77`
- Fraunces heading role.
- DM Sans body role.
- Product-card information order.
- Presence of reusable component/state examples.

Manual review additionally checked:

- Repeated 4 px-based spacing rhythm.
- Consistent pill actions and card radii.
- One primary commercial accent.
- Condition labels always accompanied by text.
- No random component library or second styling system.

## 7. Before/after comparison

Baseline:

- One static page.
- Three products.
- No navigation, search, filter, condition, seller, favorite, detail, chat, publishing, or state model.
- Inline color/spacing.
- Desktop 1440 × 1000 full-page capture; mobile 390 × 1355 full-page capture.
- No horizontal overflow, but no browse-density strategy beyond stacked cards.

Final:

- Five routes.
- Ten seeded products plus locally published products.
- Complete discover, evaluate, save, chat-demo, and publish flows.
- Semantic token system and documented components.
- Responsive product grid: 2 columns at 390/717px, 3 at 834px, 4 at 1440px.
- 24/24 responsive route/viewport checks had no horizontal overflow.
- 0 final axe violations across six routes.

The baseline was created in this workspace because the supplied repository was empty. It is not represented as a third-party starter.

## 8. Controlled Agent Skills experiment

Full English report: [`evaluation/reports/phase2-evaluation.md`](evaluation/reports/phase2-evaluation.md).

### Design

- Base commit: `9f24fc2`.
- Model flag: `deepseek-v4.1-flash`.
- 3 tasks: sold state, seller transaction history, responsive saved searches.
- 2 runs per task per condition: 12 official independent sessions.
- Isolation: separate worktrees outside the main repository.
- Control: project Skills physically removed, Skill-specific rules removed, `skip_host_skill_discovery` enabled.
- Treatment: project Skills retained and `prototype-generation` required.
- External harness evaluated functionality, axe, responsive behavior, reuse, token use, screenshots and diffs.
- Blind evaluator reviewed only anonymized Run IDs and evidence.

### Actual result

| Metric | Control | Treatment |
| --- | ---: | ---: |
| Functional success | 6/6 | 6/6 |
| Median reuse rate | 100% | 100% |
| Median token compliance | 100% | 100% |
| Axe violation nodes | 0 | 3 |
| Responsive checks | 20/20 | 20/20 |
| Blind medium/high findings | 1 | 1 |
| Skill load evidence | 0/6 | 6/6 |
| Median execution time | 276.68s | 278.67s |

The experiment found no evidence that the Skill improved these measured outcomes in this small sample. Treatment exposed one real accessible-name failure in R03. That failure led to a new explicit accessible-name rule in `prototype-generation`.

A separate post-iteration `PV-T03-R1` run loaded the revised Skill and passed functional, responsive and axe checks. It is not folded into the original comparison.

Raw data:

- `evaluation/raw-results/phase2-metrics.json`
- `evaluation/raw-results/phase2-summary.json`
- `evaluation/raw-results/phase2-design-review.json`
- `evaluation/raw-results/diffs/`
- `evaluation/raw-results/screenshots/`
- `evaluation/raw-results/post-skill-validation/`

No experimental UI was merged into production.

## 9. Threats to validity

- Demo data and locally published content are not representative production traffic.
- Playwright uses one browser engine.
- Automated accessibility checks do not replace manual screen-reader testing.
- Seed galleries use vector art; user-published listings can display one locally stored photo.
- Test timing is not a performance benchmark.
- Visual design assessment still requires human judgment.

## 10. Reproduction

```bash
pnpm install
pnpm typecheck
pnpm exec playwright test
pnpm build
```

If Playwright browsers are unavailable:

```bash
pnpm exec playwright install chromium
```

The tests are configured to use local Chrome on macOS by default, with `PLAYWRIGHT_EXECUTABLE_PATH` available as an override.

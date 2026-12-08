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
| Date | 2026-12-08 |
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

- 5 routes × 4 viewports = 20 comparisons.
- Routes: Explore, listing detail, Sell, Saved, Design System.
- Viewports: 390 × 844, 717 × 900, 834 × 1112, 1440 × 1000.
- Measured `scrollWidth <= clientWidth` on every comparison.
- Product grid column counts: 2 / 2 / 2 / 4.
- Mobile tab bar and listing CTA reachability.

### Accessibility

`tests/accessibility.spec.ts`

Actual result: **6 passed**.

- Axe scans on all five routes using WCAG 2.0/2.1 A/AA tags.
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

Actual full production-build suite: **26 passed** — 19 behavior/quality tests plus 7 final screenshot captures across core, responsive, accessibility, and design-contract tests.

This count is a correctness result, not a benchmark or comparison claim.

A separate production console check loaded all five routes at 390 × 844: every route returned HTTP 200 with **0 console errors** and **0 failed resource requests**.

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

Screenshots are real browser captures from the running application. Final captures should be generated from a production build to avoid development indicators.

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
- Responsive 2/2/2/4 product grid.
- 20/20 responsive route/viewport checks had no horizontal overflow.
- 0 final axe violations across five routes.

The baseline was created in this workspace because the supplied repository was empty. It is not represented as a third-party starter.

## 8. Controlled experiment: with vs. without project skills

### Research question

Do the custom Agent Skills improve consistency and reduce review effort when an AI coding agent extends the Sift prototype?

### Hypothesis

With the skills, an agent should produce fewer token violations, higher existing-component reuse, and fewer review findings, while likely taking longer because it is required to inspect more context.

### Conditions

**Control**

- Same repository and model.
- No project skill invocation.
- Agent receives only the feature request.

**Treatment**

- Same repository and model.
- Agent must read and follow the matching `.agents/skills/<name>/SKILL.md`.
- Agent must report reuse decisions and acceptance evidence.

### Tasks

Use six independent tasks, randomized and counterbalanced:

1. Add a condition-and-distance filter to Explore.
2. Add a compact seller-history block to listing detail.
3. Add a two-step offer flow to the chat drawer.
4. Add a sold-state variant to product cards and detail.
5. Add a responsive saved-search screen.
6. Add a new “kitchen” category with products and state coverage.

### Metrics

- **Task success:** flow runs, no console errors, required states present.
- **Reuse rate:** reused existing components/tokens ÷ total UI elements implemented.
- **Token drift:** count of raw spacing/color/radius values introduced.
- **Design-contract pass:** project design-contract tests and manual checklist.
- **Accessibility:** axe violations and keyboard review findings.
- **Review effort:** number of medium/high design-review comments.
- **Test completeness:** required tests added and passing.
- **Implementation time:** wall-clock from task start to validated result.
- **Diff scope:** files and lines changed, used as context rather than a quality proxy.

### Procedure

1. Reset both arms to the same commit.
2. Assign six tasks per arm across at least three runs each.
3. Record the agent transcript, final diff, and test commands.
4. Run one evaluator-blind design review using a shared rubric.
5. Compare median metric values and preserve raw results.
6. Report negative or neutral outcomes as well as positive ones.

### Guardrails

- No cherry-picking successful runs.
- No fabricated performance or productivity percentages.
- Treat implementation time as noisy and machine-dependent.
- Have a human confirm visual and interaction claims.
- Publish unsuccessful tasks and failures.

### Current status

The experiment protocol is designed but has **not** been executed. This repository does not claim that the skills caused any measured productivity or quality improvement. The delivered evaluation covers only the application, automated tests, screenshots, and audits actually run here.

## 9. Threats to validity

- Demo data and locally published content are not representative production traffic.
- Playwright uses one browser engine.
- Automated accessibility checks do not replace manual screen-reader testing.
- The gallery uses vector art rather than real user photography.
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

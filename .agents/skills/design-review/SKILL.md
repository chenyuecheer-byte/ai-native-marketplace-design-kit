---
name: design-review
description: Review Sift marketplace UI using real browser evidence, semantic design-system checks, responsive measurements, state coverage, and WCAG A/AA accessibility scans. Use before delivery or when a page needs visual and interaction critique.
---

# Design Review

## Purpose

Produce a specific, evidence-based review of a Sift experience. A finding is only valid if it is tied to observed behavior, a screenshot, a measurement, or a documented product/design rule.

## Inputs

Required:

- Route or flow under review.
- Intended users and primary task.
- Relevant screenshots or permission to capture them.
- Viewports to inspect.

Default viewport matrix:

- 390 × 844 mobile.
- 717 × 900 foldable.
- 834 × 1112 tablet.
- 1440 × 1000 wide.

Optional:

- Before/after comparison request.
- Accessibility target beyond WCAG 2.1 A/AA.
- Specific component or interaction focus.

## Execution steps

1. **Load the contract.** Read `docs/product-flows.md`, `docs/design-patterns.md`, `docs/component-guidelines.md`, and the relevant route code.
2. **Run the app.** Start Next.js and open the route in a real browser. Do not review from code alone.
3. **Capture the main experience.** Record viewport screenshots and full-page screenshots at relevant widths.
4. **Audit information architecture.** Check hierarchy, primary action clarity, reading order, and domain completeness.
5. **Audit component reuse.** Identify duplicated primitives, token drift, one-off spacing, arbitrary colors, and inconsistent radii.
6. **Audit interaction states.** Check hover, focus-visible, active, disabled, loading, empty, error, success, and offline-looking behavior where relevant.
7. **Audit responsive behavior.** Confirm grid columns, fixed-nav clearance, sticky action behavior, text wrapping, and zero horizontal overflow.
8. **Measure accessibility.** Run Playwright plus `@axe-core/playwright` with WCAG A/AA tags. Check keyboard order, dialog focus containment/restoration, labels, names, focus visibility, and that visible control text is contained in the accessible name in the same order.
9. **Separate observation from inference.** State what was measured and what remains subjective.
10. **Prioritize findings.** Use severity based on user task impact, not visual preference.

## Constraints

- Do not invent screenshots, browser checks, test results, conversion data, or performance metrics.
- Do not treat transient development overlays as product UI; use a production build for final screenshots where possible.
- Do not use color contrast alone to judge condition semantics.
- Do not propose a redesign when a token, spacing, or state fix is sufficient.
- Keep screenshots of the previous state if comparing changes.
- Distinguish visual polish from usability or accessibility defects.
- Treat `label-content-name-mismatch` as a real interaction defect: voice-control and screen-reader users may not be able to invoke the visible control reliably.

## Output specification

Return:

1. **Scope and environment** — routes, browser, viewports, commit/build state.
2. **Evidence** — screenshot paths and measurement commands/results.
3. **Findings table** — ID, severity, evidence, user impact, recommendation.
4. **What works** — practices to preserve.
5. **State coverage matrix**.
6. **Responsive matrix**.
7. **Accessibility result**.
8. **Recommended next actions** in priority order.

## Acceptance criteria

- Every finding references evidence or a documented rule.
- Both desktop and mobile are represented.
- Horizontal overflow is measured, not assumed.
- Axe violations are reported with actual counts.
- Findings do not overstate certainty.
- At least one screenshot is visually inspected.
- The review distinguishes current valid behavior from unresolved risk.

## References

- `docs/knowledge-map.md`
- `docs/design-audit.md`
- `docs/design-patterns.md`
- `docs/component-guidelines.md`
- `tests/core-flows.spec.ts`
- `tests/responsive.spec.ts`
- `tests/accessibility.spec.ts`
- `evaluation/reports/phase2-evaluation.md`

---
name: prototype-generation
description: Generate or extend a Sift marketplace prototype by reusing existing design tokens, components, product flows, and responsive patterns. Use for new screens, flow variants, component compositions, or marketplace feature prototypes.
---

# Prototype Generation

## Purpose

Turn a product request into a runnable Sift prototype without creating a parallel visual system or duplicating existing UI.

## Inputs

Required:

- User goal and target route or flow.
- Primary actor and success outcome.
- Required content, data, and interactions.
- Target viewports and known edge cases.

Collect automatically when possible:

- Existing route composition and reusable components.
- Relevant tokens in `app/globals.css`.
- Domain types in `lib/types.ts`.
- Product rules in `docs/product-flows.md`.
- Component contracts in `docs/component-guidelines.md`.
- Source precedence and authority routing in `docs/knowledge-map.md`.

If a detail is unknown, make a conservative prototype assumption and state it in the output. Ask only when the decision changes the product model or would be unsafe to guess.

## Execution steps

1. **Classify the request.** Identify whether it is a new flow, extension of an existing flow, component variant, state addition, or responsive adaptation.
2. **Map to existing knowledge.** Read the source-of-truth documents and inspect the closest current components.
3. **Run the reuse gate.** Prefer existing tokens, `Button`, `Badge`, `ConditionBadge`, `FormField`, `Input`, `ProductArt`, `ProductCard`, `StatePanel`, `Skeleton`, and established page patterns.
4. **Define the flow contract.** List entry state, primary action, success state, empty/loading/error/disabled behavior, and recovery action.
5. **Design the composition.** Use the 4px spacing scale, semantic color roles, the display/UI type split, and existing radius/elevation choices.
6. **Implement the state model.** Ensure the prototype uses local demo state consistently and does not imply real auth, payment, or message delivery.
7. **Adapt responsively.** Define mobile, foldable, tablet, and wide behavior. Check fixed navigation and sticky actions.
8. **Add interaction semantics.** Accessible names, focus behavior, pressed states, validation messaging, keyboard support, and dialog focus containment are part of the component, not a later polish pass. When a control has visible text, its accessible name must contain that exact visible text in the same order.
9. **Verify.** Run typecheck, the relevant Playwright flow, the responsive matrix, and axe scans.
10. **Capture evidence.** When the task benefits from visual review, save screenshots under `docs/screenshots/`.

## Constraints

- Do not add Tailwind or a second component library.
- Do not introduce raw color values outside semantic tokens unless the value is part of original product art or a data-driven swatch.
- Do not create a new button, input, badge, modal, or card when an existing primitive can be composed.
- Do not copy code or visual assets from referenced repositories without a license review.
- Do not claim production capability for local-only behavior.
- Do not use fake analytics, conversion, or performance improvements as proof.
- Keep the Carousell disclaimer visible where the concept is described.
- Support `prefers-reduced-motion`.
- Use SGD via `formatPrice()`.
- Do not override visible control copy with an `aria-label` that omits or materially rephrases it. Use `aria-pressed` for stateful toggles and verify accessible-name/content agreement.
- For browser-local persistence, implement explicit quota/corrupt-data fallbacks and never imply server persistence.

## Output specification

Return:

1. **Implemented outcome** — routes changed and user-visible result.
2. **Reuse decisions** — existing components/tokens used.
3. **New primitives** — only if required, with rationale and documentation update.
4. **States** — loading, empty, error, disabled, success.
5. **Responsive behavior** — mobile/foldable/tablet/wide.
6. **Validation evidence** — commands and actual results.
7. **Open questions or trade-offs**.

Also edit repository files directly when asked to implement, and list every changed file.

## Acceptance criteria

- The requested flow is runnable and reachable from the app.
- Core actions work without console errors.
- Existing visual language remains coherent at all target widths.
- No horizontal overflow.
- Keyboard access and visible focus are present for all controls.
- Axe reports no `label-content-name-mismatch` or other A/AA violations on the changed route.
- New states have an obvious next step.
- Relevant automated tests pass.
- Documentation is updated when behavior or contracts change.

## References

- `docs/knowledge-map.md`
- `docs/product-flows.md`
- `docs/design-patterns.md`
- `docs/component-guidelines.md`
- `docs/design-audit.md`
- `app/globals.css`
- `lib/data.ts`
- `lib/types.ts`
- `evaluation/reports/phase2-evaluation.md` — evidence for the accessible-name rule revision

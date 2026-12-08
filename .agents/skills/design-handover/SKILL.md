---
name: design-handover
description: Create an engineering and design handover for a Sift change, including architecture, product decisions, component contracts, test evidence, screenshots, limitations, and next steps.
---

# Design Handover

## Purpose

Make a design or prototype change legible to product design, engineering, and future coding agents without requiring them to reconstruct intent from the diff.

## Inputs

Required:

- Scope of the completed or in-progress change.
- Files changed.
- Design decisions and alternatives considered.
- Test commands and actual results.
- Known limitations and open questions.

Optional:

- Before/after screenshots.
- Relevant issue, brief, or acceptance criteria.
- Dependencies or follow-up work.

## Execution steps

1. **Inventory the change.** Read the diff, route map, domain data, and changed components.
2. **Reconstruct the user flow.** State entry points, actions, outcomes, and state transitions.
3. **Document component impact.** List reused components, new components, and contracts changed.
4. **Record design decisions.** Explain why the chosen pattern fits the marketplace and what was explicitly not done.
5. **Record architecture decisions.** Cover server/client boundaries, persistence, data limitations, and package changes.
6. **Capture evidence.** Link screenshots, test names, commands, and real results.
7. **List risks honestly.** Include missing production services, incomplete edge cases, test gaps, and technical debt.
8. **Define the next experiment or milestone.** Keep it specific and testable.
9. **Check documentation coherence.** Reconcile README and docs with actual behavior.
10. **Verify file references.** Use absolute paths in chat summaries when requested; repository docs may use repository-relative paths.

## Constraints

- Do not claim a test passed unless it was run in the reported environment.
- Do not report planned work as completed.
- Do not hide skipped tests or known failures.
- Do not use vanity metrics.
- Do not describe the concept as an official Carousell product.
- Preserve the distinction between seeded demo data and user-created local data.
- Do not expose secrets, local personal paths, or browser profiles.

## Output specification

Return:

1. **Summary** — what changed and why.
2. **User impact** — affected routes and flows.
3. **Implementation map** — files, components, tokens, state/persistence.
4. **Design rationale** — decisions and trade-offs.
5. **Verification** — commands, pass/fail counts, viewport results, axe results.
6. **Screenshots** — paths and what each demonstrates.
7. **Limitations and unresolved questions**.
8. **Recommended next steps**.

## Acceptance criteria

- Another engineer can run and verify the change from the handover.
- Design and implementation decisions are distinguishable.
- Actual evidence is present.
- Limitations are explicit.
- The work remains attributable and license-safe.
- Documentation and implementation do not contradict each other.

## References

- `docs/knowledge-map.md`
- `README.md`
- `docs/product-flows.md`
- `docs/design-patterns.md`
- `docs/component-guidelines.md`
- `docs/design-audit.md`
- `docs/evaluation.md`
- `docs/handover.md`
- `evaluation/reports/phase2-evaluation.md`

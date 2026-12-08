# Post-iteration Skill Validation — T03

This run is separate from the original 12-run experiment.

# Shared Experiment Instructions

You are working in an isolated Sift prototype Git worktree. Start from the existing implementation and preserve its local-only boundary.

Requirements for every run:

- Work only inside the current worktree.
- Preserve the harness-provided conditional Turbopack additional-root support in `next.config.ts`; it is shared environment setup, not task output.
- Do not commit, rebase, reset, or modify Git metadata.
- Do not add runtime dependencies.
- Do not add a database, authentication, payment, real messaging transport, or LLM API.
- Reuse existing Design Tokens and components before creating new primitives.
- Preserve mobile, foldable, tablet, and wide layouts.
- Maintain WCAG A/AA semantics and keyboard access.
- Run `pnpm typecheck` before finishing. Do not start a dev server or run Playwright; the external harness evaluates functionality after the session ends.
- Do not merge this implementation into the main production branch.
- In your final response, report changed files, reused components/tokens, tests actually run, unresolved issues, and whether any Skill was loaded.

The feature must be implemented in source code, not described only.


# T03 — Responsive saved-search screen

Add a saved-search management screen for the local prototype.

Acceptance requirements:

1. Add a link labelled `Saved searches` from `/saved` to `/saved-searches`.
2. `/saved-searches` must have a level-one heading containing `Saved searches`.
3. Display at least three seeded saved searches in a container with `data-testid="saved-search-grid"`. Each item needs `data-testid="saved-search-item"`, a visible query label, an alert toggle, and a `Run search` action.
4. Activating the first `Run search` must navigate to `/?q=...` and preserve the chosen query in the URL.
5. The grid must be two columns at 834px and one column at 390px.
6. No horizontal overflow at 390px or 834px.
7. Reuse existing components/tokens and maintain axe WCAG A/AA compliance.
8. State that saved searches are browser-local/demo data; do not imply server persistence.


## Condition: Treatment

Before implementing, read and follow `.agents/skills/prototype-generation/SKILL.md`. Use the Skill’s reuse gate, constraints, output requirements, and acceptance criteria. Explicitly report that the Skill was loaded and how it affected your decisions.

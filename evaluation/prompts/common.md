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

# Claude Code project guide

Read and follow the repository contract in `AGENTS.md` first. This file adds Claude-specific routing; it does not replace the product, design, quality, or attribution rules there.

## Required context

For UI work, read:

1. `docs/knowledge-map.md`
2. `docs/product-flows.md`
3. `docs/design-patterns.md`
4. `docs/component-guidelines.md`
5. `docs/design-audit.md`
6. `app/globals.css`

## Project skills

Use the matching skill under `.claude/skills/`:

- `prototype-generation` — create or extend a product flow using existing tokens and components.
- `design-review` — evidence-based visual, responsive, interaction, and accessibility review.
- `design-handover` — implementation handover, decisions, measurements, and risks.

These directories link to the canonical Agent Skills in `.agents/skills/`. Update the canonical files and keep the symlinks intact.

## Working rules

- Reuse existing components and tokens before proposing new UI.
- Do not add runtime dependencies without a documented need.
- Do not replace original SVG product art with third-party imagery.
- Do not describe this concept as Carousell or imply official affiliation.
- Use SGD formatting through `formatPrice()`.
- Validate with Playwright at mobile, foldable, tablet, and wide viewports.
- Report failing tests or unresolved limitations rather than omitting them.

## Completion checklist

```bash
pnpm typecheck
pnpm test:e2e
pnpm build
```

Then inspect relevant screenshots from `docs/screenshots/`.

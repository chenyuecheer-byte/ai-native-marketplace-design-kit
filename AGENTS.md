<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Sift repository instructions

## Product

Sift is an original Singapore second-hand marketplace concept and design-system portfolio project. It is not affiliated with Carousell. Use SGD, general Singapore neighbourhoods, and clear pre-loved condition language.

The three core flows are:

1. Discover and filter second-hand products.
2. Evaluate a listing and contact the seller.
3. Publish a listing through a three-step flow.

This is a local prototype. Do not add real payments, authentication, a database, messaging transport, or an LLM API unless the task explicitly changes the product scope.

## Source of truth

Start with `docs/knowledge-map.md`, then read these before implementing a non-trivial UI change:

- `docs/product-flows.md` — actors, routes, steps, validation, and states.
- `docs/design-patterns.md` — composition and responsive rules.
- `docs/component-guidelines.md` — component contracts and accessibility.
- `docs/design-audit.md` — prior findings and remediation evidence.
- `app/globals.css` — implementation of all design tokens and responsive rules.
- `lib/data.ts` and `lib/types.ts` — demo marketplace content and domain types.

For a task that matches a project skill, read and follow:

- `.agents/skills/prototype-generation/SKILL.md`
- `.agents/skills/design-review/SKILL.md`
- `.agents/skills/design-handover/SKILL.md`

Use the visible-label rule: if a control has visible text, its accessible name must contain that visible text in the same order. Do not override it with an unrelated `aria-label`.

## Architecture

- Next.js 16 App Router, React 19, strict TypeScript.
- Plain CSS with semantic custom properties. Do not add Tailwind or a second styling system.
- App-wide client state lives in `components/providers/marketplace-provider.tsx`.
- Seed data is static. Favorites and newly published listings persist in `localStorage`.
- `ProductArt` is original inline SVG art. Do not replace it with unlicensed marketplace imagery.
- Route files compose components; reusable UI belongs in `components/ui` or a domain folder.

## Reuse gate

Before creating a component:

1. Search for an existing primitive or pattern.
2. Reuse it if the anatomy and behavior match.
3. Compose existing primitives if only layout differs.
4. Create a new component only if the gap is real and reusable.
5. Document a new public component in `docs/component-guidelines.md`.

Do not introduce arbitrary hex colors, font families, radii, shadows, spacing, or breakpoints. Add or extend a semantic token in `app/globals.css` first.

## Interaction requirements

- Every interactive control must work with keyboard and expose a clear accessible name.
- Never use color alone to communicate condition, errors, or state.
- All async-looking experiences need loading, empty, error, and retry or recovery behavior.
- Disabled controls should sit near guidance or a prerequisite, not appear without explanation.
- Preserve layout while loading with skeleton dimensions close to final content.
- Use `aria-pressed` for toggles such as favorites and filter pills.
- Dialogs must have a title, close control, Escape handling, and sensible focus management.

## Responsive requirements

Support and test at minimum:

- Mobile: 390 × 844.
- Foldable: 717 × 900.
- Tablet: 834 × 1112.
- Wide: 1440 × 1000.

No route may have horizontal overflow. Product grids are 2 columns at mobile/foldable widths, 3 columns at tablet width, and 4 columns on wide screens. At 834px, listing detail uses a two-column gallery/commercial-sidebar layout; below 821px it collapses to one column. Fixed navigation must not make final content unreachable.

## Quality commands

Use the bundled Node path when the shell does not expose `node` or `pnpm`:

```bash
pnpm typecheck
pnpm test:e2e
pnpm test:e2e tests/responsive.spec.ts
pnpm test:e2e tests/accessibility.spec.ts
pnpm build
```

Before claiming completion:

1. Run typecheck.
2. Run Playwright core flows.
3. Run the responsive matrix.
4. Run axe WCAG A/AA scans.
5. Build for production.
6. Inspect the relevant screenshots with a real browser.
7. Record measurements and unresolved issues honestly.

## Content and attribution

- Use `formatPrice()` for all prices so the interface shows `S$`.
- Do not imply a production transaction occurred.
- Keep the disclaimer that Sift is an independent concept.
- Referenced open-source projects may inform architecture and process. Do not copy code without checking its license and documenting the source.

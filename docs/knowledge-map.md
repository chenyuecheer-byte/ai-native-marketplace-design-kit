# Sift Knowledge Map

Use this page to locate the authoritative source before changing the product. It is an index, not a duplicate of the detailed rules.

## Normative precedence

When sources appear to conflict, use this order:

1. **Repository contract** — `AGENTS.md`, then `CLAUDE.md`.
2. **Product behavior** — `docs/product-flows.md`.
3. **Design composition and responsive strategy** — `docs/design-patterns.md`.
4. **Component API, states and accessibility contracts** — `docs/component-guidelines.md`.
5. **Implementation tokens** — semantic custom properties in `app/globals.css`.
6. **Operational Skills** — `.agents/skills/*/SKILL.md`.
7. **Evidence** — `docs/design-audit.md`, `docs/evaluation.md`, `evaluation/reports/`.
8. **Historical context** — `docs/engineering-log.md`, `README.md`, `docs/handover.md`.

Evidence documents explain measured outcomes. They do not override a newer explicit rule in 1–5.

## Task routing

| I need to… | Read first | Then inspect |
| --- | --- | --- |
| Add or change a user flow | `docs/product-flows.md` | route files, provider state |
| Change page hierarchy or responsive composition | `docs/design-patterns.md` | `app/globals.css`, screenshots |
| Create or modify a component | `docs/component-guidelines.md` | closest existing component |
| Add a color/type/spacing/radius treatment | `app/globals.css` | Design System page |
| Add an interaction state | `docs/product-flows.md`, `docs/component-guidelines.md` | current state implementation and tests |
| Add local persistence | Product boundary in `AGENTS.md`, Sell/Chat/Saved flow docs | `MarketplaceProvider`, storage failure handling |
| Review accessibility | `AGENTS.md`, `docs/component-guidelines.md` | Playwright + axe + keyboard tests |
| Reuse an AI workflow | `.agents/skills/README.md` | matching `SKILL.md` |
| Explain measured results | `docs/evaluation.md` | `evaluation/raw-results/` |
| Prepare a design/engineering handover | `docs/handover.md` | changed files, test evidence |

## Authority by product concept

| Concept | Authority |
| --- | --- |
| Condition labels | `lib/types.ts`, `docs/component-guidelines.md` |
| SGD formatting | `lib/data.ts`, `AGENTS.md` |
| Product data model | `lib/types.ts`, `lib/data.ts` |
| Favorites and published-listing persistence | `components/providers/marketplace-provider.tsx`, Product Flows |
| Responsive breakpoints | `app/globals.css`, Design Patterns |
| Chat modal behavior | `components/chat/chat-drawer.tsx`, Component Guidelines |
| Local photo behavior | Sell Flow, ProductArt, Component Guidelines |
| AI reuse gate | `AGENTS.md`, `prototype-generation/SKILL.md` |
| Evaluation rubric | `evaluation/rubric.md` |

## Change discipline

1. Identify the authoritative source.
2. Search for an existing token/component/pattern.
3. If the rule is missing, add it to the single most appropriate document.
4. Update implementation and tests.
5. Update evidence only after verification.
6. Link the new rule from this map only if it adds a new authority category.

Do not create a second document for an existing concept.

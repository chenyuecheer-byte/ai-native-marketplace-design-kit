# Sift Design Patterns

## 1. Design principles

1. **Human before inventory.** Warm paper surfaces, editorial type, and honest language keep second-hand goods from feeling like anonymous SKUs.
2. **One signal per surface.** Lime marks the primary commercial action or fresh state. Coral is used sparingly for interruption or live signals.
3. **Trust is compositional.** Condition, seller, distance, response time, and safety guidance form one decision pattern rather than scattered metadata.
4. **Reuse is a design constraint.** Tokens and components exist so product growth does not create visual dialects.
5. **States are part of the interface.** Loading, empty, error, disabled, success, and missing-content states are designed before the happy path is considered complete.
6. **Responsive is structural.** Reflow changes hierarchy and action placement, not just column count.

## 2. Token system

All semantic tokens are defined at the top of `app/globals.css`.

### Color roles

| Role | Token | Use |
| --- | --- | --- |
| Page base | `--color-paper` | Warm page background |
| Standard surface | `--color-surface` | Cards, form panels, sticky controls |
| Primary text/action | `--color-ink` | Body, headings, primary buttons |
| Secondary text | `--color-ink-soft` | Supporting copy |
| Tertiary text | `--color-ink-faint` | Hints and metadata, never below AA when visible |
| Primary signal | `--color-lime` | Accent CTA, fresh badge, selected condition |
| Editorial accent | `--color-coral` | Announcement pulse, count bubble, constrained emphasis |
| Informational tint | `--color-sky` / `--color-info` | Good-condition and informational badges |
| Error | `--color-danger` | Validation and destructive actions |
| Success | `--color-success` | Like-new condition, success states |

Do not use raw colors for interface elements when a semantic role exists. Product art is data-driven and may use product-specific palettes.

### Typography

- Display and major editorial headings: `--font-display` (Fraunces Variable).
- UI, forms, labels, and body: `--font-sans` (DM Sans Variable).
- Display scale emphasizes tight tracking and compressed line-height.
- Body text stays at comfortable 1.5–1.8 line-height.
- Labels use uppercase and letter spacing in small doses.
- Prices use the display family for emphasis and scannability.

### Spacing

The base unit is 4 px:

`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96`

Patterns:

- Section: `--section-space`, responsive 64–112 px.
- Group: 48 px desktop, 32 px mobile.
- Component block: 24–32 px.
- Field stack: 8–12 px.
- Metadata: 4–8 px.

### Shape and elevation

- Pill: actions and filters.
- 8–12 px: controls and small notes.
- 18–26 px: cards and panels.
- 36 px: major marketplace or editorial surfaces.
- Shadows indicate lift or overlays only. Most surfaces rely on line and tone.

### Motion

- Fast: 150 ms for state feedback.
- Base: 260 ms for reveals and drawers.
- Slow: 560 ms for art and large stage transitions.
- Reduced-motion preference removes meaningful animation duration.

## 3. Layout patterns

### Page shell

- Sticky header with announcement above it.
- Maximum content width 1320 px.
- Responsive gutter 18–42 px.
- Mobile fixed tab bar appears only below 760 px.
- Persistent bottom navigation requires extra body padding and final-content clearance.

### Editorial hero

Used on Explore to combine brand promise, search, social proof, and a product stage. The stage is decorative but contains real product semantics and pricing.

### Marketplace grid

- Wide: 4 columns.
- Tablet (821–940px): 3 columns.
- Foldable/mobile: 2 columns.
- Very narrow (<356 px): 1 column.
- Cards preserve consistent internal anatomy.

### Split detail

- 821 px and above: gallery and narrative left; commercial summary/seller right.
- 820 px and below: full-width gallery and product narrative; sticky action bar replaces the desktop summary.
- Similar products close the evaluation loop.

### Progressive publish flow

- Desktop: form plus sticky live preview.
- Tablet/mobile: form first, preview after the form.
- CTA remains in document flow on compact layouts to avoid covering validation or fields.

### Design-system shell

- Desktop: sticky section index and content column.
- Compact: horizontally scrollable section pills.
- Token, component, state, and pattern sections share one hierarchy.

## 4. Marketplace-specific patterns

### Condition

Every product shows a labelled condition badge with a dot and text. The detail page extends this into a three-step scale. Condition must never rely on hue alone.

### Freshness

“Just in” is a lime badge with ink border. Use only for new or recently added items where freshness helps discovery.

### Price

Use `S$` with the display typeface. “Negotiable” is separate metadata and should not alter the price typography.

### Seller trust

A compact seller row appears on cards. The detail page expands it into:

- avatar and verification;
- rating/reviews;
- response expectation;
- chat action;
- safety guidance.

### Favorites

The heart is a toggle, not a navigation action. It lives outside the product link, uses `aria-pressed`, and appears in header/mobile counts.

### Chat entry

Chat is presented as a focused drawer with product context. Suggested messages reduce blank-state anxiety. The prototype must not imply that a message was delivered externally.

### Search and filters

- Global search communicates the collection being searched.
- Category is a persistent horizontal rail.
- Condition is a quick filter group.
- Additional filters reveal a controlled query area.
- Active query is visible and removable.
- Zero results always include recovery.

## 5. Feedback patterns

- Toast: transient confirmation or error after an action.
- Inline validation: attached to field, not only toast.
- Skeleton: preserves final layout.
- Empty state: explains why the state exists and offers a next step.
- Error panel: acknowledges interruption and offers retry.
- Missing content: routes user back to a broader collection.

## 6. Responsive rules

| Breakpoint | Structural behavior |
| --- | --- |
| `>1240` | Full desktop header, 4-column product grid, split hero |
| `1080–1240` | Compact header, 3-column product grid |
| `940–1080` | Sidebar detail remains; product grid begins reducing |
| `821–940` | 3-column product grid; listing detail remains a two-column gallery + commercial sidebar |
| `760–820` | 2-column grid; listing detail collapses to one column |
| `<=760` | Mobile header/search/menu, fixed tab bar, compact cards, bottom-sheet chat |
| `600–680` | Foldable-specific grid and hero stage tuning |
| `<=420` | Reduced hero decoration, compact search and card metadata |
| `<=355` | Single-column product grid |

No interactive control may cause horizontal scrolling. Scrollable category/filter rails must contain their own overflow.

## 7. Portfolio case-study pattern

The `/portfolio` route is not marketplace UI. It is a hiring-manager narrative built from the same visual language:

- open with a concise value proposition and real product screenshots;
- separate human design decisions, AI-assisted implementation and automated verification;
- pair every claimed design decision with a screenshot, measurement or test;
- show neutral and failed experiment results rather than selecting only favorable outcomes;
- distinguish the self-created baseline from an upstream starter;
- provide direct routes to the live product, design system, GitHub repository and evaluation report.

Avoid invented user quotes, business metrics, conversion claims or official brand affiliation.

## 7. Anti-patterns

- Creating a card variant with different price/condition ordering.
- Using condition color without text.
- Adding a new accent color for a one-off campaign.
- Hiding primary actions behind icon-only controls on mobile.
- Combining a fixed action bar and fixed tab bar without offset.
- Representing a favorite as a link with navigation.
- Using a global toast as the only validation explanation.
- Showing a blank chat with no seller/product context.
- Presenting seeded likes or reviews as measured marketplace success.
- Treating a full-screen screenshot during scroll as proof that fixed controls do not overlap content; test actual scroll positions.

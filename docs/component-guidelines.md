# Sift Component Guidelines

## 1. Component inventory

| Component | Location | Role | Status |
| --- | --- | --- | --- |
| Button | `components/ui/button.tsx` | Action hierarchy | Stable |
| Badge / ConditionBadge | `components/ui/badge.tsx` | Status and condition metadata | Stable |
| Input / Textarea | `components/ui/input.tsx` | Form entry | Stable |
| FormField | `components/ui/form-field.tsx` | Label, hint, error composition | Stable |
| StatePanel | `components/ui/state-panel.tsx` | Empty/error/missing recovery | Stable |
| Skeleton / ProductCardSkeleton | `components/ui/skeleton.tsx` | Layout-preserving loading | Stable |
| ToastRegion | `components/ui/toast-region.tsx` | Transient feedback | Stable |
| ProductArt | `components/product/product-art.tsx` | Original local product illustration | Stable |
| ProductCard | `components/product/product-card.tsx` | Marketplace item summary | Stable |
| ProductGrid | `components/product/product-grid.tsx` | Responsive collection layout | Stable |
| SiteHeader | `components/layout/site-header.tsx` | Global navigation and search | Stable |
| SiteFooter | `components/layout/site-footer.tsx` | Secondary navigation and attribution | Stable |
| ChatDrawer | `components/chat/chat-drawer.tsx` | Seller conversation entry | Prototype |
| ProductGallery | `components/listing/product-gallery.tsx` | Listing visual views | Stable |
| SellerCard | `components/listing/seller-card.tsx` | Seller trust and contact | Stable |
| ListingDetail | `components/listing/listing-detail.tsx` | Listing route composition | Stable |
| SellFlow | `components/sell/sell-flow.tsx` | Three-step listing creation | Stable prototype |
| MarketplaceProvider | `components/providers/marketplace-provider.tsx` | Local marketplace state | Stable prototype |
| PortfolioPage | `components/portfolio/portfolio-page.tsx` | Case-study presentation composition | Stable |

## 2. General contract

Every public component must:

- derive appearance from semantic tokens;
- have a predictable disabled/loading/error story where applicable;
- support keyboard focus with visible `:focus-visible`;
- expose meaningful names to assistive technology;
- avoid layout shift when entering a temporary state;
- work at mobile, foldable, tablet, and wide widths;
- avoid hidden information required to complete the task.

## 3. Button

### Anatomy

Optional leading icon → label → optional trailing icon. Icon-only buttons require an accessible label.

### Variants

- Primary: main action, ink background.
- Accent: high-signal creation/publish action, lime on ink.
- Secondary: equivalent low-emphasis action on a surface.
- Ghost: navigation-like or reversible action.
- Danger: destructive action only.
- Quiet: low-emphasis utility action.

### Sizes

- `sm`: compact in-card or state-panel actions.
- `md`: default.
- `lg`: page-level action.
- `icon`: equal-width icon control.

### States

Hover, active, focus-visible, disabled, loading. Loading sets `aria-busy` and replaces the leading icon with a spinner.

### Usage

- Use `buttonClass()` for links styled as actions.
- Do not put a button inside a link.
- Use button for state change and link for navigation.
- Do not change a button’s semantic `type` while the same click is in flight. The publish flow uses distinct keys for Continue and Publish to prevent this.

## 4. Badge and ConditionBadge

### Anatomy

Optional indicator dot → short label.

### Rules

- Condition labels are exact: `Like new`, `Good`, `Well used`.
- Always pair indicator with text.
- Badge copy should remain under five words where possible.
- Do not encode business-critical state only by tone.
- “Just in” is reserved for new/fresh inventory.

### Accessibility

The visible text is the accessible name. Decorative dots are hidden from assistive technology.

### Anti-patterns

- Do not set a materially different `aria-label` on a control with visible text. The accessible name must contain the visible label in the same order; this prevents `label-content-name-mismatch` failures for assistive technology and voice control.
- Do not show a button as enabled when the current state makes the commercial action unavailable; pair a disabled treatment with explanatory copy.
- Do not encode Sold, condition or availability only through color or a decorative icon.

## 5. FormField, Input, Textarea

### Anatomy

Label row (label + optional marker) → control → hint or error.

### Required behavior

- Every control has an associated label.
- Error text uses `role="alert"` and is associated with `aria-describedby`.
- Invalid controls use `aria-invalid="true"`.
- Hints explain expectations, not implementation.
- Disabled fields remain legible and should be paired with context.

### Marketplace content guidance

- Titles: brand + model + useful descriptor.
- Price: SGD, positive, integer-friendly.
- Description: age, condition, flaws, inclusions.
- Location: general neighbourhood, not exact address.
- Photo: natural light, honest close-up of wear.

## 6. StatePanel

### Anatomy

Circular icon → title → description → optional recovery action.

### Tones

- Default: neutral information.
- Empty: amber icon, recovery-focused.
- Error: red icon, retry-focused.

### Rules

- Title names the state, not the technical cause.
- Description explains what happened and preserves user agency.
- Always provide a way forward when recovery is possible.

## 7. ProductArt

### Anatomy

Colored field → compositional vector object → subtle texture.

### Rules

- Seed products use original SVG art; user-published products may pass a locally compressed browser photo.
- Use product-specific color and accent values from data.
- The wrapper exposes an accessible image label and falls back to original SVG art if stored photo data cannot load.
- Art must remain recognizable at card, hero, gallery, and success sizes.
- Do not use product art as the only source of product information.

## 8. ProductCard

### Information order

1. Visual and condition/fresh badges.
2. Favorite toggle.
3. Category and recency.
4. Title.
5. Price and negotiability.
6. Seller and rating.
7. Neighbourhood and distance.

### Interaction

- Image and title navigate to detail.
- Favorite is a separate toggle and must not be nested inside the navigation link.
- Card hover may lift or animate art, but interaction must not depend on hover.

### Responsive

- 4 columns wide, 3 columns at 821–940px, 2 columns on foldable/mobile.
- At mobile, hide non-essential recency/rating/negotiability before removing product, condition, seller, price, and location.
- Titles truncate predictably without hiding the detail route.

## 9. ProductGrid

- Uses CSS grid with `minmax(0, 1fr)` to prevent overflow.
- Empty and loading variants preserve overall page rhythm.
- It should not implement its own filtering logic; filtering belongs to the discovery flow.

## 10. SiteHeader and mobile navigation

### Desktop

Logo, global search, primary links, saved count, sell CTA, profile.

### Compact

Logo, saved action, menu; search moves below the top row; sell is available in menu and fixed tab bar.

### Rules

- Active route state is visible.
- Announcement link is optional but focusable and visible on focus.
- Mobile fixed tab bar must not obscure page content; body padding accounts for its height.
- The listing action bar sits above the tab bar.

## 11. ChatDrawer

### Anatomy

Backdrop → title/close → product summary → thread → suggested messages → composer → safety note.

### Accessibility

- `role="dialog"`, `aria-modal="true"`, accessible title.
- Escape closes.
- Focus moves to the close control on open and cycles within the dialog for Tab/Shift+Tab.
- Focus returns to the triggering control on close.
- Body scroll locks while open.
- Suggested messages populate the composer rather than sending immediately.

### Prototype limit

Messages remain local to the drawer. Copy must not claim transport or delivery.

## 12. ProductGallery

- Three views demonstrate visual inspection.
- Thumbnail buttons use `aria-pressed`.
- View changes alter art framing without loading third-party assets.
- Image count and gallery group labels support orientation.

## 13. SellerCard

- Seller identity is secondary in visual weight but immediately available.
- Rating and response time are distinct facts.
- Chat is the only commercial action in the card.
- Safety guidance remains attached to the action.

## 14. SellFlow

### Step structure

Details → Price/handover → Review.

### Requirements

- Continue disabled until current step is valid.
- Review cannot be skipped.
- Each review group links back to edit.
- Live preview uses the same terminology as buyer-facing cards.
- Submit only from Review.
- Selected photos are compressed locally, persisted in browser storage, and fall back to generated art with an explicit warning if storage is unavailable.
- Success state offers view and restart.

### State ownership

Local form values remain in `SellFlow`. Published product creation and persistence belong to `MarketplaceProvider`.

## 15. ToastRegion

- Region uses `aria-live="polite"`.
- Toasts dismiss manually and time out after 4.2 seconds.
- Use success for confirmed user action; error for failed action; neutral for informational feedback.
- Do not make toast the only place a required form correction appears.

## 16. Adding or changing a component

1. Search for an existing primitive/pattern.
2. Confirm the gap cannot be solved with composition or a variant.
3. Define anatomy, states, semantics, responsive behavior, and content rules.
4. Implement with semantic tokens.
5. Add an example to `/design-system`.
6. Update this document.
7. Add or update a Playwright flow or accessibility assertion.
8. Run typecheck, relevant tests, responsive matrix, and axe scans.

## 17. Review checklist

- [ ] Uses existing tokens.
- [ ] Has default, hover, focus-visible, active, disabled, and loading behavior where relevant.
- [ ] Has empty/error/recovery behavior where it owns content.
- [ ] Works by keyboard.
- [ ] Has a meaningful accessible name.
- [ ] Uses correct button/link semantics.
- [ ] Has no horizontal overflow at target widths.
- [ ] Content is in SGD and uses approved condition language.
- [ ] Is represented in the design-system page.
- [ ] Does not imply real payment, auth, database, or message delivery.

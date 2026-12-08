# Sift Product Flows

## 1. Product context

Sift is an original Singapore second-hand marketplace concept that demonstrates product design, interface systems, and AI-native design infrastructure. It is not an official Carousell product.

The MVP is intentionally local:

- Product data is seeded in `lib/data.ts`.
- Favorites and newly published listings persist in browser `localStorage`.
- Chat is a visually complete demo, not a messaging transport.
- There is no authentication, payment, order, moderation, or database service.
- Prices are displayed in Singapore dollars through `formatPrice()`.

## 2. Actors

| Actor | Goal | Current prototype capability |
| --- | --- | --- |
| Buyer | Find and evaluate a trustworthy second-hand item | Search, category/condition filters, sort, listing detail, save, chat UI |
| Seller | Publish an item with clear expectations | Photo selection, condition, description, SGD price, handover options, preview, publish |
| Design team member | Understand and extend the system | Design-system page, component docs, flows, tokens, skills |
| Coding agent | Extend the prototype safely | AGENTS/CLAUDE instructions, reusable components, skills, tests |

## 3. Information architecture

```text
/                         Discovery and product listing
/listing/[slug]           Listing evaluation and seller conversation entry
/sell                     Three-step publishing flow
/saved                    Locally persisted collection
/design-system            Tokens, components, states, patterns, AI infrastructure
/portfolio                Hiring-manager case study and evidence narrative
```

Global shell: announcement, sticky header, search, desktop navigation, mobile menu, mobile tab bar, footer, chat drawer, toast region.

## 4. Flow A — Discover

### Entry points

- Home route.
- Header or hero search submits `/?q=...`.
- Category rail.
- Footer “Explore finds”.
- Mobile tab bar.

### Steps

1. User lands on the hero and product discovery section.
2. User searches or selects a category.
3. User optionally narrows by condition and changes sort order.
4. Product grid updates to a temporary skeleton, then results.
5. User selects a product card or saves it.
6. Saved items are available at `/saved`.

### Search behavior

A product matches if its title, category, location, description, or tags contain the normalized query. Search is case-insensitive.

### Sort behavior

- Recently added: seed order or newest locally published order.
- Price low to high.
- Price high to low.
- Nearest first.

### States

| State | Behavior |
| --- | --- |
| Loading | Skeleton cards preserve grid layout; live region text says “Finding good things…” |
| Empty | “No good things here yet” with a clear-filters action |
| Active query | Query chip shows the term and provides a clear action |
| Favorites | Heart uses `aria-pressed` and updates header/mobile counts |
| Error | Route-level error panel offers retry |

### Acceptance criteria

- At least 10 products are available in the seed data.
- Category and condition filters compose.
- No horizontal overflow at 390, 717, 834, or 1440 px.
- Product cards show title, SGD price, condition, seller, rating, neighbourhood, and distance.
- A saved product survives navigation and reload in the same browser.

## 5. Flow B — Evaluate a listing

### Entry points

- Product card image or title.
- Similar product card.
- Saved-finds card.
- Direct listing URL.

### Steps

1. User sees gallery and product title, condition, price, location, and recency.
2. User switches among three visual views.
3. User reviews story, condition scale, specifics, delivery options, and safety guidance.
4. User saves, shares, or opens chat.
5. Chat drawer shows seller, product context, suggested questions, and a composer.

### Seller information

- Name and initials.
- Rating and review count.
- Joined date.
- Response-time expectation.
- Verification indicator where present.
- Safety note: inspect before paying.

### States

| State | Behavior |
| --- | --- |
| Initial hydration | Skeleton layout while local listings are read |
| Saved | Heart filled and `aria-pressed="true"` |
| Share | Clipboard success feedback; fallback toast if unavailable |
| Chat open | Modal drawer, backdrop, Escape close, trapped Tab/Shift+Tab focus, and focus restoration to the opener |
| Product missing | “This find has moved on” recovery panel |
| Mobile | Sticky price/action bar above the mobile tab bar |

### Acceptance criteria

- Desktop/tablet sidebar remains visible at 821 px and above; mobile summary and action bar replace it below 821 px.
- Chat can be opened and closed by pointer and keyboard.
- Listing has a visible condition treatment beyond color.
- Locally published listings resolve at their generated dynamic route.

## 6. Flow C — Publish

### Entry points

- “Sell an item” header action.
- Mobile tab bar.
- Home sell CTA.
- Empty states where relevant.

### Step 1 — Details

Required:

- One image. Photos are compressed to a maximum 1280px edge before local storage.
- Title of at least 8 characters.
- Category.
- Condition.
- Description of at least 20 characters.

Condition options:

- Like new: barely used, no visible flaws.
- Good: light signs of use, works well.
- Well used: visible wear, still useful.

### Step 2 — Price and handover

Required:

- Price above S$0.
- General collection area.
- At least one handover option: meet-up, SingPost, or courier.

Optional:

- Open to offers.

### Step 3 — Review

Displays title, condition, price, location, and handover summary. Each group has an edit shortcut. Consent checkbox confirms accuracy and right to sell.

### Submission

- `Continue` is disabled until the current step is valid.
- Step transitions use distinct DOM identities so a button cannot change from `type="button"` to `type="submit"` during the same click.
- Publishing adds a local product to the provider.
- Success screen provides “View listing” and “List another”.
- The new listing appears at the top of Explore.

### States

| State | Behavior |
| --- | --- |
| Disabled | Continue disabled until required data is complete |
| Validation | Field hint or error explains what is needed |
| Preview | Live preview updates alongside the form |
| Photo selected | Real local preview replaces artwork fallback |
| Success | Confirmation, next steps, and listing route |
| Missing photo | Error guidance appears after an attempted advance |
| No handover option | Error message and disabled progress |

### Acceptance criteria

- User cannot skip Review.
- Generated listing shows S$ price and selected condition.
- User-created listing and its compressed photo persist after reload.
- Photo storage failure falls back to generated art or session-only data with explicit user feedback; nothing is uploaded to a server.
- Validation text is associated with the relevant input where applicable.

## 7. Global state model

```ts
type MarketplaceState = {
  favoriteIds: string[];
  publishedListings: Product[];
  chatProduct: Product | null;
  toasts: Toast[];
  hydrated: boolean;
};
```

`hydrated` prevents initial empty state from overwriting existing local data. Consumers access state through `useMarketplace()`.

## 8. Cross-flow edge cases

- Unknown listing slug → recovery panel.
- Empty saved collection → collection-specific empty state.
- Unknown search → no-results state with clear action.
- Browser clipboard unavailable → fallback feedback.
- Corrupt local storage → app ignores corrupt data and continues.
- Dynamic local listing after reload → provider hydrates local products before showing missing state.

## 9. Non-goals

- Real identity or seller verification.
- Real chat delivery.
- Payment, escrow, shipping labels, or order tracking.
- Moderation, report handling, or fraud detection.
- LLM-based recommendations or generated descriptions.
- Server-side persistence.

# Engineering and Design Handover

## 1. Summary

Sift is an original AI-native marketplace design system and prototyping kit for a Singapore second-hand marketplace portfolio. The implementation includes a complete discover → evaluate → publish loop, a component/state catalogue, agent instructions, reusable project skills, automated flow tests, responsive checks, and accessibility scans.

The project started from an empty repository. No upstream starter code is included.

## 2. Routes

| Route | Purpose | Primary components |
| --- | --- | --- |
| `/` | Hero, categories, filtering, product discovery, editorial edit, sell CTA | `Hero`, `CategoryRail`, `DiscoverySection`, `ProductGrid`, `CuratedStory` |
| `/listing/[slug]` | Gallery, condition, seller, details, safety, chat | `ProductGallery`, `ListingDetail`, `SellerCard`, `ChatDrawer` |
| `/sell` | Three-step local listing creation | `SellFlow` |
| `/saved` | Locally persisted favorites | `SavedPage`, `ProductGrid` |
| `/design-system` | Tokens, components, states, patterns, AI infrastructure | `DesignSystemPage` |

## 3. Architecture

```text
app/
  layout.tsx                  Global provider, shell, overlays
  page.tsx                    Explore route
  listing/[slug]/page.tsx     Dynamic listing route
  sell/page.tsx               Publish route
  saved/page.tsx              Saved route
  design-system/page.tsx      System showcase
  globals.css                 Tokens, primitives, patterns, responsive rules

components/
  providers/                  Shared local marketplace state
  ui/                         Reusable interaction primitives
  product/                    Product art, cards, grid
  home/                       Discovery composition
  listing/                    Detail, gallery, seller
  sell/                       Publish flow
  chat/                       Seller conversation drawer
  design-system/              Catalogue composition

lib/
  types.ts                    Domain types
  data.ts                     Seed data and SGD formatting
  cn.ts                       Class composition
  slug.ts                     Local listing slug generation
```

### Rendering and state

- App Router with server route files and client interactive components.
- `MarketplaceProvider` is a client provider mounted at root.
- Initial state is empty until `localStorage` hydration completes.
- Hydration flag prevents overwriting saved browser data.
- Dynamic listing routes resolve locally published listings from provider state.
- No network API is required.

### Persistence keys

- `sift:favorites`
- `sift:published-listings`

### Design system implementation

- Plain global CSS with semantic custom properties.
- Fonts installed as local package assets through `@fontsource-variable`.
- Original inline SVG product art.
- No image CDN dependency.

## 4. Key design decisions

### Editorial warmth over generic SaaS

The marketplace uses warm paper tones, large Fraunces headings, and physical-object illustrations. This makes pre-loved goods feel curated and human.

### Lime as commercial signal

Lime is reserved for primary creation/fresh signals. Ink remains the default action color. Coral is limited to live/interruption cues.

### Condition as a first-class pattern

Condition has a dedicated type, badge, filter, detail scale, and publishing selector. It is never treated as an arbitrary tag.

### Listing detail with a trust sidebar

Wide layouts pair product narrative with seller identity and commercial actions. Compact layouts promote a sticky action bar while keeping seller information in document flow.

### Progressive publishing

The three-step flow separates details, exchange terms, and review. The live preview uses the same product vocabulary as buyer-facing cards.

### Local prototype integrity

Every chat/payment-like surface is explicitly bounded as a local demo. The app avoids implying that a message, payment, or production transaction succeeded.

## 5. Verification

Commands:

```bash
pnpm typecheck
pnpm exec playwright test tests/core-flows.spec.ts
pnpm exec playwright test tests/responsive.spec.ts
pnpm exec playwright test tests/accessibility.spec.ts
pnpm exec playwright test tests/design-contract.spec.ts
pnpm build
```

Actual current results:

- Typecheck: pass.
- Core flows: 4/4 pass.
- Responsive: 8/8 pass; 24 route/viewport overflow checks pass.
- Accessibility: 7/7 pass; 0 axe violations across six routes.
- Design contract: 3/3 pass.
- Portfolio case study: 2/2 pass.
- Full production-build suite: 34/34 pass, including 24 behavior/quality tests and 10 screenshot captures.
- Publish flow defect found and fixed: Review is no longer skipped by a button semantic mutation.

See `docs/evaluation.md` for the measured matrix and experiment protocol.

## 6. Accessibility notes

Implemented:

- Skip link and main landmark.
- Landmark-based header/footer/navigation.
- Accessible names for icon-only controls.
- `aria-pressed` for favorites and filters.
- Dialog title, Escape close, backdrop close, body scroll lock.
- Field labels, hints, errors, `aria-invalid`, and described-by relationships.
- Focus-visible rings.
- Reduced-motion media query.
- Explicit text labels for condition status.

Known limitations:

- Chat focus is trapped within the dialog and restored to the triggering control on close.
- Automated WCAG scans are not a substitute for manual screen-reader testing.
- Some decorative layered art can be complex for contrast auditing; final scans pass with the current composition.

## 7. Responsive notes

| Width | Core behavior |
| --- | --- |
| 1440 | 4-column grid, split hero/detail, desktop nav |
| 834 | 2-column grid, stacked hero, desktop search remains compact |
| 717 | Mobile-like shell, 2-column grid, foldable hero tuning |
| 390 | Mobile header/search, 2-column cards, fixed tab bar, bottom-sheet chat |

Critical implementation details:

- `body` reserves space for the fixed mobile tab bar.
- The listing action bar sits above the tab bar.
- The compact Sell CTA remains in document flow.
- `minmax(0, 1fr)` prevents product card overflow.
- Horizontal filter rails contain their own scrolling.

## 8. Limitations

- No database, auth, payment, order, moderation, or real messaging.
- Local uploaded photos are compressed and persisted in browser storage; no server upload or CDN exists.
- Product likes, reviews, and response times are seeded demo content.
- Search is local string matching, not semantic/LLM retrieval.
- No server-side rendering of locally published listing metadata.
- Browser storage quotas can prevent photo persistence; the UI falls back to generated art or a session-only listing with explicit feedback.
- No Safari/Firefox or manual screen-reader validation in the recorded run.
- No Lighthouse/performance goal was set; no performance improvement is claimed.

## 9. Recommended next steps

1. Move local photo persistence from localStorage to IndexedDB for larger multi-image listings.
2. Add real image upload through a demo API if server persistence becomes part of scope.
3. Add a sold/reserved listing state and tests.
4. Add saved-search and recent-search patterns.
5. Add multi-image gallery data and keyboard thumbnail controls.
6. Run the designed with/without-skills experiment and publish raw results.
7. Test with VoiceOver/Safari and NVDA/Chrome.
8. Add Lighthouse accessibility and performance baselines without claiming improvements until measured.

## 10. Attribution

Sift is an independent concept and is not affiliated with Carousell. Referenced open-source projects informed process and architecture only. No upstream source code or unlicensed visual assets are included in this repository.

# Design Audit Report

## 1. Scope and starting condition

### Repository state

The supplied workspace was an empty Git repository with no commits, `package.json`, application source, configuration, README, or vendored starter. `git status` reported only:

```text
## No commits yet on main
```

No existing UI existed to audit visually. To keep the process honest, a minimal, runnable **bootstrap baseline** was created rather than claiming an unavailable upstream starter had been inspected. This baseline used:

- Next.js 16.5.1 and React 19.3.1.
- A single page with an editorial heading and three static product cards.
- Inline ad-hoc styles for background, type, borders, and spacing.
- No nav, search, filters, listing detail, publishing, states, or domain logic.

### Baseline evidence

| Capture | Viewport | Pixel size | Path |
| --- | --- | --- | --- |
| Desktop | 1440 × 1000 | 1440 × 1000 | `docs/screenshots/00-bootstrap-baseline-desktop.png` |
| Mobile | 390 × 844 | 390 × 1355 full page | `docs/screenshots/00-bootstrap-baseline-mobile.png` |

Both captures were produced in headless Google Chrome via Playwright from the running local app.

### Method

- Read route, component, data, and configuration files after each implementation pass.
- Started the app locally and opened it with a real Chromium browser.
- Captured full-page screenshots at desktop and mobile baseline widths.
- Inspected screenshots visually, not only through DOM assertions.
- Measured `documentElement.scrollWidth` versus `clientWidth`.
- Audited component reuse, typography, color, spacing, borders, interaction states, responsive composition, and accessibility.
- Implemented Playwright checks for core flows, 20 route/viewport combinations, product-grid column counts, keyboard order, axe WCAG 2.1 A/AA rules, and browser-level design contracts.

## 2. Baseline findings

| ID | Severity | Finding | Evidence | User impact |
| --- | --- | --- | --- | --- |
| A01 | High | No marketplace navigation or search shell | Baseline page had only a heading and static cards | Users could not discover categories, saved items, or selling |
| A02 | High | Product model lacked condition, seller, location, distance, delivery, and recency | Inline card data contained only name, price, tone | Second-hand purchase decisions lacked trust and logistics context |
| A03 | High | No core interactions | No favorite, filter, detail, chat, or publish controls | The experience could not support the requested product workflows |
| A04 | High | No loading, empty, error, disabled, or success states | Only a static happy path existed | Users received no explanation or recovery when data/action failed |
| A05 | Medium | Typography used one display style and default UI text without a scale | Inline styles and browser defaults | Hierarchy became inconsistent outside the hero |
| A06 | Medium | Colors were inline hex values tied to individual cards | `#dce7d3`, `#f3d8c9`, `#dfe0ed` in page code | No semantic role or systematic contrast control |
| A07 | Medium | Spacing and radii were one-off inline values | `64px`, `18px`, `20px`, `220px` mixed in JSX | Components could not scale consistently |
| A08 | Medium | Border treatment was identical on every card | Single 1 px ink border | No distinction between static surface, active control, and overlay |
| A09 | Medium | Mobile simply stacked three large cards | Auto-fit grid collapsed to a long single column | Weak comparison density for a browse-heavy marketplace |
| A10 | Medium | No semantic landmarks or image alternatives for product placeholders | Empty colored `div` used as product visual | Screen-reader users lost product context and page orientation |
| A11 | Low | No domain content for Singapore | Prices shown as `$` without explicit SGD treatment | Locale and transaction expectations were unclear |

## 3. What was intentionally preserved

- Warm off-white background and ink-green type already established a distinctive, non-default starting direction.
- The serif display face created an editorial tone appropriate for a design-led marketplace.
- Generous card imagery had potential for second-hand object storytelling.
- The mobile baseline did not horizontally overflow (`scrollWidth = 390`, `clientWidth = 390`).

These qualities were evolved rather than discarded.

## 4. Remediation

### Design system and visual language

- Added semantic color, typography, spacing, radius, shadow, motion, and layout tokens in `app/globals.css`.
- Established two typographic roles: Fraunces for display/editorial/price emphasis and DM Sans for UI/content.
- Reduced card border noise and introduced tonal surfaces, selective elevation, and lime as the primary commercial signal.
- Added original inline SVG product illustrations to avoid unlicensed imagery and provide consistent art direction.

### Information architecture and flows

- Built Explore, listing detail, sell, saved, and design-system routes.
- Added global search, category rail, condition filters, sort, active-query state, and result counts.
- Added condition, seller, location, distance, delivery, negotiable price, freshness, and safety information.
- Added favorites and local publishing with browser persistence.
- Added seller chat drawer with product context and suggested questions.

### Component reuse

- Standardized actions through `Button`/`buttonClass`.
- Standardized status and condition via `Badge`/`ConditionBadge`.
- Standardized form anatomy via `FormField`, `Input`, and `Textarea`.
- Standardized layout-preserving loading, empty/error recovery, and toast feedback.
- Reused `ProductArt`, `ProductCard`, `SellerCard`, and `StatePanel` across marketplace and design-system contexts.

### Responsive composition

- Wide: 4-column product grid and split hero/detail layouts.
- Tablet/foldable/mobile: 2-column product grid and stacked detail composition.
- Foldable-specific spacing and hero stage adjustments at 600–680 px.
- Mobile tab bar with body clearance.
- Listing action bar offset above mobile tab bar.
- Publish CTA moved into document flow on compact screens to avoid overlay conflicts.
- Chat becomes a bottom sheet below 760 px.

### Accessibility

- Added landmarks, skip link, meaningful image labels, accessible control names, `aria-pressed` toggles, dialog semantics, Escape close, and visible focus rings.
- Added labelled file input after axe reported a critical missing label.
- Removed reduced-opacity token labels after axe reported contrast failures.
- Removed the layered hero verification badge after axe reported a contrast failure and visual inspection showed it overlapping the product title.

## 5. Verification results

### Core flow tests

Command:

```bash
pnpm exec playwright test tests/core-flows.spec.ts
```

Actual result: **4 passed**.

Covered:

- Category and condition filtering.
- Favorite persistence and saved collection.
- Gallery, detail hierarchy, save, and chat dialog.
- Three-step publish flow, Review gate, success state, and new listing route.
- Empty state and disabled Continue state.

### Responsive tests

Command:

```bash
pnpm exec playwright test tests/responsive.spec.ts
```

Actual result: **6 passed**.

Measured matrix at the time of the initial craft audit: 5 routes × 4 viewports = **20 route/viewport checks**. The final suite now covers 6 routes including Portfolio (24 comparisons).

- Mobile 390 × 844.
- Foldable 717 × 900.
- Tablet 834 × 1112.
- Wide 1440 × 1000.

All 20 checks had:

```text
documentElement.scrollWidth <= documentElement.clientWidth
```

Grid columns matched:

| Viewport | Measured columns |
| --- | --- |
| 390 px | 2 |
| 717 px | 2 |
| 834 px | 2 |
| 1440 px | 4 |

### Accessibility tests

Command:

```bash
pnpm exec playwright test tests/accessibility.spec.ts
```

Actual final result: **6 passed**.

- Five routes scanned with axe tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`.
- Zero remaining axe violations on Explore, listing detail, Sell, Saved, or Design System.
- Keyboard sequence verified: skip link → announcement action → Sift home.

### Design-contract tests

Command:

```bash
pnpm exec playwright test tests/design-contract.spec.ts
```

Actual result: **3 passed**.

Covered:

- Semantic color tokens resolve in the browser.
- Fraunces and DM Sans roles resolve on the actual heading/body.
- Product-card information order remains condition → favorite → title → SGD price → seller → location.
- Design-system page exposes component and state variants.

### Full suite

Command:

```bash
pnpm test:e2e
```

Actual final portfolio-build result: **34 passed**.

That result includes **24 behavior/quality tests** plus **10 final screenshot captures**.

### Defects found during verification

| Defect | Detection | Fix |
| --- | --- | --- |
| Step 2 `Continue` skipped Review and submitted the form | Playwright publish flow + browser event instrumentation | Gave Continue and Publish distinct React keys so the DOM node cannot change `type` during the same click default action |
| SGD rendered as `$` because `en-SG` selected `$` | Publish-flow assertion expected `S$165` | Centralized `formatPrice()` to output explicit `S$` |
| File input had no label | axe critical violation | Added `aria-label="Listing photo"` |
| Three token labels failed contrast due opacity | axe serious violations | Removed opacity from token code labels |
| Hero verified badge failed contrast and overlapped product title | axe serious violation + production screenshot inspection | Removed the redundant layered badge |
| Mobile tab-bar test clicked wrong hidden text target | Responsive test failure | Scoped locator to the mobile navigation landmark |

## 6. State coverage

| Surface | Loading | Empty | Error | Disabled | Success |
| --- | --- | --- | --- | --- | --- |
| Explore | Skeleton grid | No-results panel + clear | Route error | Disabled form actions | Favorite toast |
| Listing detail | Hydration skeleton | Missing product panel | Route error | n/a | Save/share/chat feedback |
| Sell | n/a | Missing photo guidance | Field errors | Continue/Publish disabled | Published screen |
| Saved | Hydration skeleton | Collection empty panel + Explore CTA | Route error | n/a | Favorite count |
| Design system | Skeleton example | Empty example | Error example | Button/field examples | Status examples |

## 7. Remaining audit risks

- The listing gallery uses three framed views of original vector art, not uploaded real photography.
- Chat focus is trapped and restored as of the 2026-12-09 craft audit.
- Local data storage is not encrypted and is not intended for personal or production data.
- Browser back/forward route transitions were not performance-profiled.
- Accessibility scans cover automated WCAG rules, not full manual screen-reader testing across Safari/VoiceOver and Chrome/NVDA.
- The design-system page is extensive; mobile full-page screenshots are long by design.

## 8. Conclusion

The final experience resolves the baseline’s missing marketplace architecture, domain content, reusable design system, interaction states, and responsive composition. Verification is based on a running app, real screenshots, automated flows, measured overflow, and axe scans. The remaining limitations are explicit and do not rely on invented production metrics.

## 9. Addendum — 2026-12-09 Portfolio Craft Audit

### Scope

Five marketplace/system routes were captured in production and local development at 390×844, 717×900, 834×1112, and 1440×1000; Portfolio was added to the final 6-route matrix. Screenshots and measured JSON are stored under `docs/screenshots/audit-2026-12-09/`; unredacted local run data is kept outside the public repository.

### Findings and decisions

| ID | Severity | Finding | Evidence | Decision / result |
| --- | --- | --- | --- | --- |
| F1 | Medium | At 834px the product grid used two 385px-wide cards, creating a five-row, 6270px mobile-like browse page on a tablet | `local-home-tablet-full.png`; `craft-audit-raw.json` | Switched 821–940px to three columns. After: 252px cards, 5336px page height, 3/3/3/1 card distribution |
| F2 | High | At 834px listing detail stacked a full-width Gallery above price, seller, and action content | `local-listing-tablet-full.png` | Added a tablet two-column layout: 434px gallery + 324px commercial/sidebar column. After: price and CTA are visible in the first viewport and page height falls from 4355px to 3212px |
| F3 | High | Published listing photos were discarded after preview; detail and card fell back to category art | Real publish + reload run (`P1-T2-R1`): 0 photo images before and after reload | Photo now compressed in-browser, stored with the listing, rendered in cards/gallery/chat, and falls back to SVG art if data fails |
| F4 | High | Chat modal focus escaped after four Tab presses and Escape returned focus to unrelated page content | Real keyboard run (`P1-T3-R1`): Tab left dialog at step 5; Shift+Tab left immediately | Added a Tab/Shift+Tab focus loop and restore-to-opener behavior; core-flow keyboard assertions now pass |
| F5 | Low | Mobile/desktop review confirms fixed navigation overlays viewport content during scroll but final content remains reachable through reserved body padding | Viewport screenshots and token/layout review | Accepted as an intentional fixed-navigation trade-off; no horizontal overflow or inaccessible final content |

### State review

- Loading: skeleton preserves grid dimensions and announces “Finding good things…”.
- Empty: Explore and Saved both provide a visible recovery action.
- Error: the Design System catalogue shows error anatomy; route-level error panel provides retry.
- Success: publish success clearly states the listing is local-only.
- Disabled: publish controls remain in context and the preceding form guidance explains prerequisites.

### Accessibility result after fixes

- axe WCAG 2.0/2.1 A/AA: six routes including Portfolio, zero violations.
- Chat keyboard trap and focus restoration covered by `tests/core-flows.spec.ts`.
- 834px, 717px, 390px and 1440px responsive overflow checks pass after the tablet layout changes.

## 10. Final Portfolio Release Audit

The final production-build suite added `/portfolio` and re-ran all quality gates:

- 6 routes × 4 viewports = 24 responsive route/viewport comparisons.
- 34/34 Playwright tests passed, including 24 behavior/quality tests and 10 screenshot captures.
- axe WCAG A/AA passed on Explore, listing detail, Sell, Saved, Design System and Portfolio.
- Portfolio initially exposed low-contrast metadata in colored decision/next-step cards and dark table headers. Foreground values were strengthened and the scan returned to zero violations.
- Final screenshots use a production build and no Next.js development indicator.
- Photo persistence and dialog focus containment/restoration were verified by the final core flow suite.

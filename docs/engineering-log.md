# Engineering Log & Retrospective Index

> Working record for the final portfolio-quality iteration. Dates use Asia/Singapore. This document records what was requested, what was decided locally, what AI produced, and what was actually verified. Raw, unredacted agent logs are intentionally excluded from this public repository and are stored only in a local gitignored workspace.

## Scope baseline

| Item | Value |
| --- | --- |
| Final-iteration base commit | `07a28a7` |
| Working branch | `codex/portfolio-final-polish` |
| Public production | https://ai-native-marketplace-design-kit.vercel.app |
| GitHub repository | https://github.com/chenyuecheer-byte/ai-native-marketplace-design-kit |
| Product boundary | Local-only marketplace prototype; no auth, payment, database, messaging transport, or LLM API |
| Evidence policy | Real browser captures, tests, command output, and sanitized metrics only |

## Evidence retention

- Public, sanitized summaries: `docs/`, `evaluation/reports/`.
- Public, sanitized raw metric rows: `evaluation/raw-results/`.
- Private, unredacted traces/logs: local `.eval-private/` (gitignored, never published).
- Screenshots intended for public case study: `docs/screenshots/`.

---

## Phase 1 — Current UI Craft Audit

### Task 1.1 — Five-page, four-viewport visual audit

**Situation & Objective**

Production and the current working tree need to be reviewed visually, not merely through DOM tests. The goal is to identify issues that materially affect hierarchy, density, readability, interaction confidence, and accessibility before adding portfolio presentation.

**Methodology**

- Read `AGENTS.md`, `CLAUDE.md`, all three project Skills, `docs/product-flows.md`, `docs/design-patterns.md`, `docs/component-guidelines.md`, `docs/design-audit.md`, and `docs/evaluation.md`.
- Capture `/`, a representative listing detail, `/sell`, `/saved`, and `/design-system` at 390×844, 717×900, 834×1112, and 1440×1000.
- Inspect actual images, with special attention to the 834px product grid and listing layout.
- Record horizontal overflow, grid columns, fixed-element clearance, console/resource failures, and axe results.
- Decide responsive changes from observed readability and density, not from a preset rule.

**Implementation**

- Task run ID: `P1-T1-R1`.
- Audit tooling: Playwright with local Google Chrome; screenshot files under `docs/screenshots/audit-2026-12-09/`.
- Skills used: `design-review`, initially; `prototype-generation` for approved repairs.

**Metrics**

- Number and severity of visual findings.
- Tablet product columns: currently expected 2; alternative 3 requires visual comparison.
- Listing detail: stacked vs. two-column at 834px.
- Overflow: `scrollWidth <= clientWidth` on every audited route/viewport.
- Axe WCAG A/AA violations on all five routes.
- Browser console/page errors and failed requests.

**Acceptance Criteria**

- Every finding has screenshot and/or measurement evidence.
- At least one screenshot per page and viewport family is visibly inspected.
- The 834px grid and detail decisions include a written design rationale.
- No high-severity issue remains ambiguous.

**Evidence**

- Before/after screenshots: `docs/screenshots/audit-2026-12-09/`.
- Production and local matrices: 40 captures plus contact sheets.
- 834px home: 2 columns → 3; card width 384.9px → 251.9px; page height 6270px → 5336px.
- 834px detail: 1 column → 2 (`434px + 324px`); page height 4355px → 3212px.
- Zero horizontal overflow after final regression.
- Axe: 5/5 routes pass after changes.

**Decision**

Three-column tablet density is supported by the screenshots: cards remain readable and the browse list is meaningfully shorter. Two-column detail is supported by the first-viewport result: price, seller identity and chat CTA are visible without scrolling past a huge gallery.

**Status:** Completed (`P1-T1-R1`).

### Task 1.2 — Persist published listing photo

**Situation & Objective**

The current publish flow previews a selected photo but published local listings fall back to generated category art. README documents this limitation. The portfolio should preserve the selected image within the local-only prototype without adding a backend.

**Methodology**

- Keep local-only browser persistence; use localStorage for this single-photo MVP.
- Store an optimized browser-local photo representation with the published listing.
- Avoid claiming server upload or production storage.
- Ensure failure/corrupt-data recovery keeps the marketplace usable.

**Implementation**

- Task run ID: `P1-T2-R1`.
- Expected files: domain types, marketplace provider, sell flow, product art/display wrappers, tests.

**Metrics**

- Reload persistence pass rate.
- localStorage quota/failure handling.
- No regression in publish-flow or detail tests.

**Acceptance Criteria**

- A published listing displays the selected photo after reload in the same browser.
- Existing seed listings continue to use original SVG art.
- Corrupt or unavailable photo data does not break Explore or detail.
- Copy remains explicit that data is browser-local.

**Result**

- Selected image is compressed to a max 1280px edge before storage.
- Detail and card render the stored photo after navigation and reload.
- ProductArt falls back to generated art if photo data fails.
- localStorage quota failure falls back to generated art or session-only data with explicit feedback.
- Core publish/reload test passes.

**Status:** Completed (`P1-T2-R1`).

### Task 1.3 — Complete chat modal focus trap

**Situation & Objective**

The chat drawer handles initial focus and Escape but does not trap Tab focus or restore focus to the opening control. This creates a real keyboard accessibility gap.

**Methodology**

- Reuse native dialog focus management principles without adding a dependency.
- Record the trigger element before opening.
- Cycle Tab/Shift+Tab within the drawer.
- Restore focus on close, including Escape/backdrop paths.
- Keep body scroll lock and existing visual behavior.

**Implementation**

- Task run ID: `P1-T3-R1`.
- Expected files: chat drawer, provider if trigger focus reference is needed, accessibility/core-flow tests.

**Metrics**

- Tab sequence containment pass/fail.
- Escape/backdrop close restoration pass/fail.
- Axe violations and keyboard test pass count.

**Acceptance Criteria**

- Tab and Shift+Tab cannot escape the open modal.
- Focus returns to the control that opened chat.
- No focus is lost when the drawer is removed.
- Existing chat and listing tests remain green.

**Result**

- Initial focus moves to Close chat.
- Tab and Shift+Tab remain inside the dialog.
- Escape closes and restores focus to “Chat with seller”.
- Keyboard assertions pass in `tests/core-flows.spec.ts`.

**Status:** Completed (`P1-T3-R1`).

### Phase 1 decisions

- Adopt 3-column product grid at 821–940px.
- Adopt two-column listing detail at 821–940px.
- Keep 2-column grid and single-column detail for foldable/mobile.
- Keep fixed mobile navigation; body padding and above-tab listing CTA preserve reachability.
- Keep local-only photo persistence and explicitly communicate browser storage limits.

---

## Phase 2 — Real Agent Skills Evaluation

**Status:** Not started. Pre-run protocol will be recorded before any experiment session starts.

## Phase 3 — Design Knowledge Base

**Status:** Not started.

## Phase 4 — Portfolio Case Study

**Status:** Not started.

## Phase 5 — Final Verification and Deployment

**Status:** Not started.

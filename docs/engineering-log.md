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
- Axe WCAG A/AA violations on all five marketplace/system routes; Portfolio added in Phase 4.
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
- Axe: 5/5 marketplace/system routes passed at that point; the final 6-route matrix includes Portfolio.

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

### Task 2.1 — 12-run controlled experiment

**Situation & Objective**

Evaluate whether the project `prototype-generation` Skill improves consistency for T01 sold state, T02 transaction history and T03 saved-search work under a controlled setup.

**Methodology**

- Base commit `9f24fc2`.
- Codex CLI `0.169.1`, model flag `deepseek-v4.1-flash` for every run.
- 12 isolated worktrees outside the main repository under `/private/tmp/sift-phase2/worktrees/`.
- Control removed project Skills and Skill-specific rules and enabled `skip_host_skill_discovery`.
- Treatment retained project Skills and required `prototype-generation`.
- External harness ran functional tests, responsive checks, axe, screenshots, static token/reuse metrics and sanitized diffs.
- Blind evaluator received only anonymous Run IDs, task prompts, metrics and screenshots.

**Failures / corrections**

- First calibration failed because nested worktrees could discover parent `.agents/skills`; discarded.
- Corrected calibration: Control `NONE`; Treatment discovered all three Skills.
- One pilot, `R11-pilot`, was excluded because the shared `node_modules` symlink required a common Turbopack root fix. The fix was preloaded for all official runs.
- Metric harness initially counted numeric responsive column values as failures and mistook `font-family: var(--token)` for raw font usage. Implementation was corrected to match the pre-registered definitions; no run outcome changed.
- R01 was evaluated after an orchestrator interruption; its implementation was not rerun.

**Results**

- Functional success: Control 6/6; Treatment 6/6.
- Median reuse: 100% / 100%.
- Median token compliance: 100% / 100%.
- Axe violation nodes: Control 0; Treatment 3 (all R03 accessible-name mismatch).
- Responsive: 20/20 checks in each condition.
- Blind medium/high findings: Control 1; Treatment 1.
- Skill evidence: Control 0/6; Treatment 6/6.
- Median time: Control 276.68s; Treatment 278.67s. R01 is an environment/setup outlier.

**Conclusion**

No evidence in this small sample that the Skill improved the measured outcomes. One Treatment run exposed an actionable accessible-name gap. No production code from experiment worktrees was merged.

**Artifacts**

- `evaluation/reports/phase2-evaluation.md`
- `evaluation/raw-results/phase2-metrics.json`
- `evaluation/raw-results/phase2-design-review.json`
- `evaluation/raw-results/diffs/`
- private traces: `.eval-private/phase2/`

**Status:** Completed (`P2-T1-R1..R12`).

### Task 2.2 — Skill revision validation

**Situation & Objective**

Convert R03’s `label-content-name-mismatch` failure into an explicit rule in `prototype-generation`, then verify the revised Skill in a separate post-iteration run.

**Methodology**

- Add visible-label/accessibility-name alignment, state-toggle semantics, and local persistence constraints to the Skill.
- Run one independent post-iteration T03 Treatment session with the revised Skill.
- Keep this validation separate from the original 12-run results.

**Acceptance Criteria**

- Skill includes a testable accessible-name rule.
- Post-iteration run passes functional, responsive and axe checks.
- Result is labeled as post-iteration validation, not part of the comparative sample.

**Result**

- Independent `PV-T03-R1` functional score: 100%.
- Responsive checks: 4/4.
- Axe violations: 0.
- Revised Skill loaded: yes.
- The accessible-name rule is now explicit and testable.

This is one post-iteration validation only and is excluded from the original 12-run comparison.

**Status:** Completed.

---

## Phase 3 — Design Knowledge Base

### Task 3.1 — Authority map and rule reconciliation

**Situation & Objective**

Product, design, component, evidence and Skill documents had overlapping rules and stale references. Agents need a fast, unambiguous authority path.

**Methodology**

- Add `docs/knowledge-map.md` with normative precedence and task routing.
- Link it from `AGENTS.md` and `CLAUDE.md`.
- Reconcile outdated tablet thresholds, chat-focus status, photo persistence and responsive grid statements.
- Add anti-patterns for visible-label/accessibility-name mismatch, misleading enabled controls, and color-only state.
- Update the three Skills based on actual Phase 2 evidence.

**Metrics**

- Cross-document conflicts found and resolved.
- Stale claims removed.
- Skill rules converted into explicit testable acceptance checks.

**Acceptance Criteria**

- One map locates product, design, component, evaluation and Skill authority.
- No current document claims the focus trap or photo persistence is missing.
- The R03 failure has a corresponding Skill rule.
- No duplicate document is created for an existing concept.

**Result**

- Added knowledge map and updated AGENTS/CLAUDE entry points.
- Corrected 821/940px listing and 2/3/4 grid language.
- Removed stale “no focus trap” limitation.
- Added accessible-name anti-pattern and Skill requirement.
- Original experiment data remains distinct from the revised-Skill validation.

**Status:** Completed. Post-Skill validation separately recorded as `PV-T03-R1`.

## Phase 4 — Portfolio Case Study

### Task 4.1 — `/portfolio` hiring-manager narrative

**Situation & Objective**

The live product and evaluation evidence needed a hiring-manager-facing interpretation. The page must explain the project quickly, prove decisions with real screenshots and data, and avoid company-specific or fabricated impact claims.

**Methodology**

- Reuse the Sift type, color, action and surface system.
- Generate optimized WebP previews from real production/local browser captures.
- Use the current production deployment as the clean pre-Phase-1 “before” capture; use the post-audit local screenshot as “after”.
- Organize the page into the ten requested sections plus quick links to Live Demo, Design System, GitHub and the Evaluation Report.
- Include a real per-run results table and the neutral Phase 2 conclusion.
- Add Portfolio entry points to desktop, compact-header, mobile navigation and footer.
- Test the page for content completeness, navigation discoverability, responsive overflow and WCAG A/AA.

**Implementation**

- New `app/portfolio/page.tsx` and `components/portfolio/portfolio-page.tsx`.
- New optimized assets under `public/portfolio/`.
- Updated `SiteHeader` and `SiteFooter` with Portfolio routes.
- Added `tests/portfolio.spec.ts`.
- Added `/portfolio` to responsive, accessibility and screenshot suites.
- Added `devIndicators: false` so local evidence screenshots do not show framework debugging chrome.

**Evidence**

- `docs/screenshots/audit-2026-12-09/portfolio-wide-viewport.png`
- `docs/screenshots/audit-2026-12-09/portfolio-mobile-viewport.png`
- Section captures: `portfolio-section-*.png`
- Portfolio tests cover 10 sections, 12 result rows, real image decoding and all four destination links.
- Initial axe scan found low-contrast metadata in colored cards and table headers; contrast was raised and the Portfolio scan passed.

**Status:** Completed; final site-wide screenshots and deployment verification remain in Phase 5.

## Phase 5 — Final Verification and Deployment

### Task 5.1 — Full production verification and release

**Situation & Objective**

Verify the final site as one system, update all evidence documents, and publish through the existing GitHub → Vercel path without adding scope.

**Methodology**

- Run typecheck and production build.
- Run all Playwright suites serially to avoid artifact-directory collisions.
- Capture final mobile/tablet/wide screenshots from a production server with no dev overlay.
- Update README, Evaluation Report, Design Audit and the Chinese retrospective.
- Check staged files for secrets and configuration mistakes.
- Merge the verified branch to `main`, push, wait for Vercel READY, and test the public routes in a fresh anonymous browser.

**Metrics**

- Final test pass count.
- Axe violations.
- Responsive overflow failures.
- Production route status codes.
- Console/page/resource errors.
- Auto-deployment commit and READY state.

**Acceptance Criteria**

- All quality gates pass.
- Public pages require no login.
- Portfolio, marketplace and design-system links work.
- Documentation contains only measured results.
- No secrets are committed.
- Final deployment is traceable to a Git commit.

**Result so far**

- Typecheck passed.
- Production build passed; `/portfolio` is statically generated.
- Full Playwright suite: 34/34 passed.
- Final responsive matrix: 24/24 route/viewport checks passed.
- Final axe matrix: Explore, listing detail, Sell, Saved, Design System and Portfolio all passed.
- Ten final screenshots were generated from a production build with no dev indicator.
- Public deployment verification is pending.

**Final result**

- Typecheck: passed.
- Production build: passed.
- Playwright: 34/34 passed.
- Responsive matrix: 24/24 route/viewport checks passed.
- axe: 6/6 routes passed.
- Final screenshots: 10 captures from production build.
- Commit `6867575` was fast-forwarded to `main` and pushed.
- Vercel automatic deployment entered `READY`.
- Anonymous production browser check: all six routes returned 200 with no login wall; search `camera` returned one product; Portfolio rendered 10 sections, 12 result rows, and all 9 images; mobile widths were 390 and overflow-free; console/page/request errors were zero.
- `pnpm audit --prod`: no known vulnerabilities.

**Status:** Completed.

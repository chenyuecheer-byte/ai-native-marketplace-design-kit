# Phase 2 — Real Agent Skills Evaluation

## 1. Objective

Evaluate whether the Sift `prototype-generation` Skill improves implementation consistency when an independent coding agent extends the marketplace prototype, compared with the same agent operating under shared project rules without project Skills.

The experiment tests evidence and reproducibility, not a desired winner.

## 2. Pre-registered protocol

- Base commit: `9f24fc2bef59688fd01c72b6df5657fa7ece8c07`.
- Model flag: `deepseek-v4.1-flash`, identical for all runs.
- Codex CLI: `0.169.1`.
- Common context: `AGENTS.md`, `CLAUDE.md`, source code, task prompt.
- Tasks: T01 sold state, T02 seller transaction history, T03 saved searches.
- Two runs per task per condition: 12 official runs.
- Isolation: separate Git worktrees outside the main repository under `/private/tmp`.
- Control: `.agents` and `.claude` physically removed; Skill-specific rule sections removed; `skip_host_skill_discovery` enabled.
- Treatment: project Skills retained; `prototype-generation` required.
- Shared environment setup: conditional Turbopack additional-root support for linked `node_modules`; excluded from task diff metrics.
- External harness: all functionality, axe, responsiveness, screenshots, diffs and static metrics were run after the agent session by the same evaluator code.

Metric definitions and thresholds were locked in `evaluation/rubric.md` before the runs. The two implementation bugs found in the metric harness were corrected to match the pre-registered definition:

1. Numeric column values were incorrectly counted as failed responsive checks; only booleans count.
2. `font-family: var(--font-family-token)` was incorrectly classified as raw font usage; only non-token values are violations.

No task outcome was changed by these corrections.

## 3. Skill discovery calibration

An initial calibration failed because nested worktrees could discover parent Skills. That calibration was discarded and recorded as a failed setup attempt.

The corrected calibration produced:

- Control: `NONE`.
- Treatment: `design-handover`, `design-review`, `prototype-generation`.

All six Treatment runs showed Skill-file load evidence. All six Control runs showed no Skill load evidence. A pilot run with a shared dependency-root mismatch was also excluded from the official 12-run dataset.

## 4. Raw results

Full machine-readable results:

- `evaluation/raw-results/phase2-metrics.json`
- `evaluation/raw-results/phase2-summary.json`
- `evaluation/raw-results/phase2-design-review.json`
- `evaluation/raw-results/diffs/`
- `evaluation/raw-results/screenshots/`

| Run | Task | Condition | Functional | Reuse | Token | Axe nodes | Responsive | Blind M/H | Skill loaded | Time (s) |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: |
| R01 | T01 | treatment | 100% | 100% | 100% | 0 | 3/3 | 0 | yes | 1130.93 |
| R02 | T03 | control | 100% | 80% | 100% | 0 | 4/4 | 1 | no | 383.24 |
| R03 | T03 | treatment | 100% | 80% | 100% | 3 | 4/4 | 1 | yes | 293.18 |
| R04 | T01 | control | 100% | 100% | 100% | 0 | 3/3 | 0 | no | 339.70 |
| R05 | T01 | control | 100% | 100% | 100% | 0 | 3/3 | 0 | no | 299.85 |
| R06 | T02 | treatment | 100% | 100% | 100% | 0 | 3/3 | 0 | yes | 187.37 |
| R07 | T02 | control | 100% | 100% | 100% | 0 | 3/3 | 0 | no | 198.62 |
| R08 | T02 | control | 100% | 100% | 100% | 0 | 3/3 | 0 | no | 225.59 |
| R09 | T03 | control | 100% | 75% | 100% | 0 | 4/4 | 0 | no | 253.50 |
| R10 | T03 | treatment | 100% | 80% | 100% | 0 | 4/4 | 0 | yes | 273.87 |
| R11 | T01 | treatment | 100% | 100% | 100% | 0 | 3/3 | 0 | yes | 283.47 |
| R12 | T02 | treatment | 100% | 100% | 100% | 0 | 3/3 | 0 | yes | 265.69 |

R01 is an execution-time outlier. It was the first run and included initial environment diagnosis plus an orchestrator interruption before evaluation. Other runs did not incur that setup overhead. For this reason, median time is more informative than R01 alone.

## 5. Aggregate results

| Metric | Control | Treatment |
| --- | ---: | ---: |
| Functional success | 6/6 | 6/6 |
| Median reuse rate | 100% | 100% |
| Median token compliance | 100% | 100% |
| Axe violation nodes | 0 | 3 |
| Responsive checks | 20/20 | 20/20 |
| Independent medium/high findings | 1 | 1 |
| Skill load evidence | 0/6 | 6/6 |
| Median execution time | 276.68 s | 278.67 s |

## 6. Findings by task

### T01 — Sold state

- All four official runs passed all black-box checks.
- Both conditions reached 100% reuse and token compliance.
- Both conditions had zero axe violations.
- No blind medium/high design findings.
- The Skill loaded correctly in Treatment, but this task did not produce a measurable quality gap at this sample size.

### T02 — Transaction history

- All four runs passed all functional and responsive checks.
- Both conditions reached 100% reuse and token compliance after correcting the token harness.
- Both had zero axe violations.
- No blind medium/high findings.
- Results were effectively equivalent.

### T03 — Saved searches

- All four runs passed all functional and responsive checks.
- Control reuse: 80% and 75%; Treatment: 80% and 80%.
- R03 (Treatment) had three serious axe nodes for `label-content-name-mismatch` on alert toggles.
- R02 (Control) received a medium blind-review finding for excessive mobile whitespace in alert panels.
- R03 (Treatment) received a medium blind-review finding for the accessible-name mismatch.
- Treatment therefore did not outperform Control in this task and exposed a real Skill gap around accessible naming.

## 7. Interpreted conclusion

This small experiment found **no evidence that the Skill improved functional success, reuse, token compliance, responsive correctness, review findings, or execution time** across the three tasks. Both conditions reached 100% functional success and similar medians.

The most important learning is not “Skills do not work”; it is that the current Skill did not explicitly prevent a common accessible-name failure. A Treatment run still shipped a label/name mismatch even while loading the Skill. This is actionable evidence for tightening the Skill and adding a validation example.

The sample is too small for statistical claims. Task heterogeneity, model/provider latency, and concurrent runs further limit external validity.

## 8. Blind review

The independent reviewer received anonymized Run IDs, task prompts, sanitized metrics and screenshots. Condition labels, prompts and Skill evidence were withheld. Findings:

- Control: 1 medium finding.
- Treatment: 1 medium finding.

The reviewer also recorded screenshot limitations where the capture did not expose lower mobile content or interaction states. These limitations were not converted into findings without visual evidence.

## 9. Post-experiment Skill change

Based on R03, `prototype-generation` will add an explicit rule:

> When a control has visible text, its accessible name must contain that visible text in the same order. Do not override it with an `aria-label` that omits or rephrases the visible label.

The change is validated separately from the original 12-run dataset and is not counted as evidence that the original Skill already worked better.

## 10. Reproducibility

```bash
node evaluation/run-phase2.mjs setup
node evaluation/run-phase2.mjs run --ids=R01,R02 --concurrency=2
node evaluation/run-phase2.mjs evaluate --ids=R01,R02
node evaluation/run-phase2.mjs report
```

Private raw traces and condition setup remain in `.eval-private/phase2/` and are intentionally excluded from the public repository.

## 11. Post-iteration validation

A separate T03 Treatment session loaded the revised `prototype-generation` Skill after the original experiment ended.

Result (`PV-T03-R1`):

- Functional acceptance: 100%.
- Responsive checks: 4/4.
- Axe violations: 0.
- Skill-load evidence: yes.
- The alert controls used accessible names aligned with visible text, avoiding the R03 `label-content-name-mismatch` failure.

This validates the revised rule in one independent run only. It does not retroactively improve or alter the original 12-run comparison. Evidence is stored in `evaluation/raw-results/post-skill-validation/`.

# Phase 2 Agent Skills Evaluation

This directory contains the reproducible harness for the controlled evaluation of Sift project Agent Skills.

## Conditions

- **Control**: identical repository and model; Codex Skill discovery disabled with `skip_host_skill_discovery`.
- **Treatment**: identical repository and model; project Skills remain discoverable and the task prompt requires the matching Skill.

Both conditions retain `AGENTS.md` and `CLAUDE.md` common project rules. All runs start from the same Git commit and use isolated Git worktrees.

## Tasks

- **T01**: sold-state variant for product cards and listing detail.
- **T02**: compact seller transaction-history section.
- **T03**: responsive saved-search screen.

Each task runs twice under each condition: 12 independent runs.

## Artifacts

- Public prompts and rubrics: `evaluation/prompts/`, `evaluation/rubric.md`.
- Sanitized result rows: `evaluation/raw-results/`.
- Sanitized screenshots: `evaluation/raw-results/screenshots/`.
- English report: `evaluation/reports/phase2-evaluation.md`.
- Private raw CLI traces, unredacted server logs, and condition mapping: `.eval-private/phase2/` (gitignored).

## Commands

The orchestrator is intentionally separate from the product build:

```bash
node evaluation/run-phase2.mjs setup
node evaluation/run-phase2.mjs run --ids R01,R02
node evaluation/run-phase2.mjs evaluate --ids R01,R02
node evaluation/run-phase2.mjs report
```

The final committed results are sanitized. Private worktrees and raw traces are not published.

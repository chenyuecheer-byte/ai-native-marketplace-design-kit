# Phase 2 Pre-Registered Rubric

> Locked before any evaluated run. Standards below must not be changed after seeing outcomes. Any correction must be documented with its timestamp and reason.

## Functional acceptance pass rate

Per task, four black-box checks are defined in `evaluation/harness/evaluate-run.mjs`.

- Score: `passed checks / 4 × 100`.
- A run is functionally successful only at 100%.
- Missing route, missing required test ID, broken keyboard/click behavior, or insufficient required content counts as a failure.

## Existing component reuse rate

Static formula over the run diff from the shared base commit:

```text
reuse rate = existing component imports added
             / (existing component imports added + new files under components/)
             × 100
```

Definitions:

- Existing component imports are unique imports from `@/components/ui`, `@/components/product`, `@/components/listing`, `@/components/layout`, or other pre-existing component folders, added in changed TSX files.
- New files under `components/` count once each.
- No reuse and no new component file → `100` (no fragmentation introduced).
- No reuse and one or more new component files → `0`.

This metric measures composition, not visual quality.

## Design token compliance

Raw style violations:

- added hex color literals in `app/**/*.tsx` or `components/**/*.tsx`, excluding `ProductArt` data-driven art and existing palette files;
- added inline `style={{ ... }}` in TSX;
- added hard-coded `font-family` declarations outside the token block.

Score:

```text
token compliance = max(0, 100 - 25 × raw style violations)
```

Any score below 100 is treated as token drift and reviewed manually.

## Accessibility violations

- Use axe tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` on the task’s modified route.
- Count total violation nodes across tested desktop and mobile pages.
- Record each violation ID and target in the result JSON.

## Responsive layout correctness

Each task supplies viewport requirements in its prompt. The harness checks:

- no horizontal overflow (`scrollWidth <= clientWidth`);
- required grid/column behavior;
- required controls/content remain visible at 390 and 834 px.

Score: `passed responsive checks / total responsive checks × 100`.

## Independent design review findings

An evaluator that does not know condition mapping reviews anonymized screenshots and run summaries.

Count medium- and high-severity findings that are:

- supported by the screenshot or behavior;
- attributable to the run under review;
- within the task scope.

The evaluator must not infer condition labels.

## Execution time

Measured wall-clock time from CLI process start to completion. Reported in seconds, median and individual values, for reference only. It is not a productivity claim because model latency and machine load are noisy.

## Aggregate comparison

No weighted “winner” score is used.

Report separately:

- functional success count;
- median reuse rate;
- median token compliance;
- total axe violations;
- responsive pass count;
- total independent medium/high findings;
- median execution time.

Conclusions are limited to this small sample. Negative or neutral results must be published.

---
name: "TesterKit"
aliases: []
description: "Pytest-centered electronics validation and production-test platform with measurement judgments, run storage and manufacturing analysis. Optional model-hosted skills generate test procedures and choose metrics and filters; the platform itself does not call an AI model."
scope:
  analysis: { ai: true }
  test: { ai: true }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited for the integrated optional-unit and unknown-unit handling. Retained verification code inherits missing limit units, resolves known units and reports warnings at the caller location."
  sources: [development-credit, measurement-verification]
  reviewedAt: '2026-12-20'
access: "Apache-2.0; physical tests require configured instrument bindings and hardware. Quick-start examples use mocks; optional AI workflows require an external model host."
addedAt: '2026-12-20'
reviewedAt: '2027-01-02'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/pragmatest-dev/testerkit"
    purpose: code
  - id: activity
    title: "Report undefined default_station or default_fixture in testerkit validate (PR #392)"
    url: "https://github.com/pragmatest-dev/testerkit/commit/2df1e097cd2e42108c3215f831718f51c172831d"
  - id: activity-202612
    title: "December 2026 CI and release verification checkpoint"
    url: "https://github.com/pragmatest-dev/testerkit/commit/77e52671783a59d33c8695e3378037efd948dc42"
  - id: earlier-maintenance
    title: "Earlier substantive engineering maintenance"
    url: "https://github.com/pragmatest-dev/testerkit/commit/024be20423b370db68abece516d6472bdfce6bec"
  - id: license
    title: "Project license terms"
    url: "https://github.com/pragmatest-dev/testerkit/blob/77e52671783a59d33c8695e3378037efd948dc42/LICENSE"
  - id: project-guide
    title: "Project workflows, dependencies and limitations"
    url: "https://github.com/pragmatest-dev/testerkit/blob/77e52671783a59d33c8695e3378037efd948dc42/README.md"
  - id: manufacturing-metrics
    title: "Yield, capability, Pareto and trend calculations"
    url: "https://github.com/pragmatest-dev/testerkit/blob/77e52671783a59d33c8695e3378037efd948dc42/src/testerkit/analysis/metrics.py"
  - id: measurement-verification
    title: "Retained measurement judgment and unit handling"
    url: "https://github.com/pragmatest-dev/testerkit/blob/77e52671783a59d33c8695e3378037efd948dc42/src/testerkit/execution/verify.py"
  - id: analysis-skill
    title: "Optional model-hosted metric and filter selection"
    url: "https://github.com/pragmatest-dev/testerkit/blob/77e52671783a59d33c8695e3378037efd948dc42/src/testerkit/skills/testerkit-analysis/SKILL.md"
  - id: test-skill
    title: "Optional model-hosted test generation and validation"
    url: "https://github.com/pragmatest-dev/testerkit/blob/77e52671783a59d33c8695e3378037efd948dc42/src/testerkit/skills/testerkit-tests/SKILL.md"
  - id: development-credit
    title: "Credited executable development contribution"
    url: "https://github.com/pragmatest-dev/testerkit/commit/e19706ac2018056bd703969a73a3f18f4435da86"
---

### Scope and limits

TesterKit coordinates external instrument bindings, so this entry claims Analysis and Test without inheriting Control or Acquisition from those drivers. Fixture and station YAML are not hardware-design artifacts. The deterministic runner and numerical metrics do not call a model; optional shipped skills supply model-hosted stage decisions. [Project guide](#source-project-guide) · [License](#source-license).

### Implementation

Verification judges and records measured values while pytest integrates repeatable execution. Recorded results feed first-pass and final yield, process capability, Pareto and period-trend calculations. The analysis skill chooses metrics and filters with phase exclusions and sample-count constraints; the testing skill selects observe, measure or verify operations, derives guardbands, generates sweeps and validates generated tests. These concrete optional workflows establish both AI flags. [Verification](#source-measurement-verification) · [Metrics](#source-manufacturing-metrics) · [Analysis skill](#source-analysis-skill) · [Testing skill](#source-test-skill).

### Maintenance evidence

January 1, 2027 merges PR #392 (`2df1e097`) so `testerkit validate` reports an undefined `default_station` or `default_fixture` in `testerkit.yaml` with regression tests matching runtime error messages. Earlier checkpoints include December 20, 2026 updating CI and release verification to four workers with slow-test reporting, the preceding unit-handling repair, and October 1, 2026 correcting live event accumulation so a marker sweep stays running between points. These are substantive verification and product maintenance checkpoints in UTC history. [Validation fix](#source-activity) · [December verification change](#source-activity-202612) · [Unit repair](#source-development-credit) · [Earlier sweep fix](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is credited on the integrated unit-handling change. Missing limit units inherit the call unit, known units are resolved and unknown-unit warnings identify the caller; those executable paths remain in the pinned verification implementation. This attribution is independent of the runtime skills. [Development credit](#source-development-credit) · [Retained verification](#source-measurement-verification).

### Selection boundary

Pytest-native adoption, runner-neutral recording, operator/run data and stage-specific skills provide a distinct workflow alongside OpenHTF and Fixate. Mocks support the quick start, while real tests require configured instruments. No production yield, calibration or upstream test result was independently reproduced. [Canonical implementation](#source-code) · [Project guide](#source-project-guide).

---
name: "ARES OS 2.0"
aliases: ["ARES OS", "ARES"]
description: "Distributed laboratory orchestration suite that coordinates persistent campaigns through planning, execution, analysis and replanning. Runtime Bayesian experiment selection requires the optional PyAres Ax planner; physical device operations and analysis depend on separately configured drivers, services and compatible laboratory equipment."
scope:
  test: { ai: true }
access: "MIT; requires the ARES services and their runtime and storage dependencies, plus configured device and analysis services. The AI planning path requires the optional Python PyAres Ax planner and its dependencies; physical campaigns require compatible laboratory hardware and drivers."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: code
    title: "Canonical ARES OS implementation"
    url: "https://github.com/AFRL-ARES/ARES"
    purpose: code
  - id: documentation
    title: "ARES architecture and operating documentation"
    url: "https://afrl-ares.github.io/"
    purpose: official
  - id: bayesian-planner
    title: "Official optional PyAres Ax Bayesian planner implementation"
    url: "https://github.com/AFRL-ARES/pyares-ax-planners/blob/Develop/src/pyares_Ax/ax/bo_continuous.py"
  - id: activity
    title: "Revise campaign execution, analysis-result stopping and visualization with SiLA conversion tests"
    url: "https://github.com/AFRL-ARES/ARES/commit/3c82f67a0fba76ec653b7859e9a834b5e9e351f7"
  - id: maintenance-earlier
    title: "Correct script validation for indexed assignments"
    url: "https://github.com/AFRL-ARES/ARES/commit/8d83fe8bf5ecf67956823f3882a45dc7c8f4de2e"
---

### Scope and limits

Test covers the plan, execute, analyze and replan campaign loop. Runtime AI is grounded in the optional implemented PyAres Ax Bayesian planner and requires that planner's configuration. Individual device drivers and analyzer services supply their own operations; the orchestrator does not inherit separate Control, Acquisition or Analysis stages from them. [System architecture](#source-documentation) · [Optional Bayesian planner](#source-bayesian-planner).

### Implementation

ARES coordinates persistent campaigns across replaceable planning, device and analysis services. Its core and user interface manage execution and results, while the optional Python planner uses Ax to propose subsequent experiment parameters. The planner is a separate official implementation dependency; its repository history is not counted as ARES core activity. [Canonical core](#source-code) · [Architecture](#source-documentation) · [Planner implementation](#source-bayesian-planner).

### Maintenance evidence

September 16, 2026 maintenance corrects script validation for indexed assignments. The October 25 first-parent change on `main` revises campaign execution, analysis-result stopping conditions and visualization services, with SiLA conversion tests. These separate changes establish continued maintenance of campaign behavior and integration; dates are UTC committer dates. [Script-validation correction](#source-maintenance-earlier) · [Campaign and integration changes](#source-activity).

### Development provenance

Review did not establish credited AI contributions to retained executable project code. Optional Bayesian planning is a runtime capability and does not establish AI-development provenance; no development label is assigned. [Canonical implementation](#source-code) · [Reviewed change](#source-activity).

### Selection boundary

The reusable contribution is distributed campaign orchestration with persistent state and replaceable services. The configured Bayesian planner supports adaptive experiment selection, while actual hardware and analyzer coverage remain deployment-specific. Review covered public implementation and maintenance evidence, without deploying a laboratory or independently reproducing autonomous campaign results. [Architecture and operating boundaries](#source-documentation) · [Planner implementation](#source-bayesian-planner).

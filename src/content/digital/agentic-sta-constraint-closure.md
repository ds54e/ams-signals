---
name: Agentic STA Constraint Closure
aliases: []
description: Agent-hosted timing triage and physical ECO workflow using OpenSTA and OpenROAD. A model-hosted skill audits constraint intent, selects proof tasks and proposes measured resize, buffer or hold-delay repairs; fixed Yosys preparation remains conventional, and constraint changes require human approval.
scope:
  synthesis:
    ai: false
  verification:
    ai: true
  layout:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude is credited for implementing repair trials, CLI wiring, ledger validation and tests. The retained trial code selects endpoints, runs OpenROAD and reports measured before-and-after timing.
  sources:
  - development-credit
  - development-retained
  reviewedAt: '2026-12-20'
access: MIT public source; requires an external model-hosted agent, Docker, OpenROAD, OpenSTA, Yosys and suitable design and library inputs.
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
relations: []
sources:
- id: code
  title: Canonical Agentic STA Constraint Closure implementation
  url: https://github.com/arivuu-ai/agentic-sta-constraint-closure
  purpose: code
- id: activity
  title: Latest reviewed meaningful first-parent implementation
  url: https://github.com/arivuu-ai/agentic-sta-constraint-closure/commit/f2c6758ef5c6c255df8a408eb4caf6a9800b4580
- id: license
  title: MIT license
  url: https://github.com/arivuu-ai/agentic-sta-constraint-closure/blob/dd3462320552ee8e1e017539337120682920b360/LICENSE
- id: earlier-maintenance
  title: Earlier substantive implementation and maintenance
  url: https://github.com/arivuu-ai/agentic-sta-constraint-closure/commit/d9062e57f5db8d25c23d1d262081743e53b8ef16
- id: synthesis
  title: Fixed Yosys preparation script
  url: https://github.com/arivuu-ai/agentic-sta-constraint-closure/blob/dd3462320552ee8e1e017539337120682920b360/src/sta_loop/synth.py
- id: agent-workflow
  title: Timing triage and ECO decision workflow
  url: https://github.com/arivuu-ai/agentic-sta-constraint-closure/blob/dd3462320552ee8e1e017539337120682920b360/.claude/skills/sta-triage/SKILL.md
- id: formal-checks
  title: Yosys induction proof execution
  url: https://github.com/arivuu-ai/agentic-sta-constraint-closure/blob/dd3462320552ee8e1e017539337120682920b360/src/sta_loop/formal.py
- id: eco-engine
  title: Physical ECO execution
  url: https://github.com/arivuu-ai/agentic-sta-constraint-closure/blob/dd3462320552ee8e1e017539337120682920b360/src/sta_loop/eco.py
- id: routed-checks
  title: Routed ECO and parasitic gates
  url: https://github.com/arivuu-ai/agentic-sta-constraint-closure/blob/dd3462320552ee8e1e017539337120682920b360/src/sta_loop/routed.py
- id: development-retained
  title: Retained endpoint repair-trial implementation
  url: https://github.com/arivuu-ai/agentic-sta-constraint-closure/blob/dd3462320552ee8e1e017539337120682920b360/src/sta_loop/trial.py
- id: development-credit
  title: Claude-credited executable contribution
  url: https://github.com/arivuu-ai/agentic-sta-constraint-closure/commit/f2c6758ef5c6c255df8a408eb4caf6a9800b4580
---

### Scope and limits

An external model-hosted agent executes the timing-triage skill; the project does not supply a standalone model client. Constraint changes require human approval. Evidence from synthetic faults on small designs does not establish commercial signoff or universal convergence, and a failed repair trial does not rule out every possible ECO. [Agent workflow](#source-agent-workflow) · [Repair trials](#source-development-retained).

### Implementation

Fixed Yosys preparation establishes conventional Synthesis. The agent interprets SDC intent and chooses multicycle or reset proof tasks, establishing AI Verification while induction remains conventional. It also selects resize, buffer and hold-delay ECOs from measured physical timing; OpenROAD execution, routing and extracted-parasitic checks establish AI Layout. No independent DUT Design operation is assigned. [Synthesis](#source-synthesis) · [Agent decisions](#source-agent-workflow) · [Proof execution](#source-formal-checks) · [ECO engine](#source-eco-engine) · [Routed checks](#source-routed-checks).

### Maintenance evidence

On December 17, 2026 UTC, routed ECO integration began preserving the detailed route and gating acceptance on extracted parasitics. On December 18, 2026 UTC, repair trials added OpenROAD repair of selected endpoints on a copied design, followed by OpenSTA measurement, before accepting claims that RTL changes are necessary. Later result and documentation updates do not replace that executable checkpoint. No published GitHub release was recorded at review. [Routed integration](#source-earlier-maintenance) · [Repair-trial checkpoint](#source-activity).

### Development provenance

Claude is explicitly coauthor-credited on the repair-trial implementation, CLI wiring, ledger validation and tests. The canonical trial implementation retains endpoint selection, execution and measured reporting, supporting AI-assisted development. [Credited implementation](#source-development-credit) · [Retained trials](#source-development-retained).

### Selection boundary

This workflow makes stage-specific agent decisions through implemented proof and physical-repair commands. Actual timing measurement and routed ECO checks distinguish it from a generic agent transport or read-only constraint linter. [Workflow](#source-agent-workflow) · [Routed checks](#source-routed-checks).

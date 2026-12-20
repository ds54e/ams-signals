---
name: AutoDRC
aliases: []
description: Model-driven analog-layout DRC diagnosis and repair through KLink/KLayout geometry operations and verification feedback. Working-copy checkpoints, exact-shape identity and hierarchy context support bounded repair attempts; DRC improvement does not establish LVS equivalence or tapeout signoff.
scope:
  layout:
    ai: true
access: MIT source; requires KLink/KLayout integration, a usable DRC deck, configured model access and local paths. The default model endpoint is DeepSeek-compatible.
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
sources:
  - id: code
    title: Canonical AutoDRC implementation
    url: https://github.com/youssofhossam/autodrc
    purpose: code
  - id: activity
    title: Latest meaningful first-parent implementation checkpoint
    url: https://github.com/youssofhossam/autodrc/commit/c6d08c0e2335dcd4c63b696533b538417d78ea23
  - id: earlier-maintenance
    title: Earlier substantive implementation and maintenance
    url: https://github.com/youssofhossam/autodrc/commit/209f19bbac3810d9abbed791a156fae971607b2e
  - id: overview
    title: AutoDRC workflows and operating requirements
    url: https://github.com/youssofhossam/autodrc/blob/c6d08c0e2335dcd4c63b696533b538417d78ea23/README.md
  - id: license
    title: AutoDRC source license
    url: https://github.com/youssofhossam/autodrc/blob/c6d08c0e2335dcd4c63b696533b538417d78ea23/LICENSE
  - id: repair-controller
    title: Model-driven DRC repair controller
    url: https://github.com/youssofhossam/autodrc/blob/c6d08c0e2335dcd4c63b696533b538417d78ea23/src/autodrc/agent.py
  - id: geometry-tools
    title: Validated KLink geometry tool execution
    url: https://github.com/youssofhossam/autodrc/blob/c6d08c0e2335dcd4c63b696533b538417d78ea23/src/autodrc/tools.py
  - id: checkpoints
    title: Working-copy checkpoint and rollback implementation
    url: https://github.com/youssofhossam/autodrc/blob/c6d08c0e2335dcd4c63b696533b538417d78ea23/src/autodrc/checkpoint.py
relations: []
---

### Scope and limits

AI Layout covers model-selected geometry repairs guided by DRC feedback. A configured external model and verification stack are required; this is not a self-contained offline model. DRC-guided acceptance supplies neither an independent LVS-equivalence guarantee nor manufacturing signoff. [Overview](#source-overview) · [License](#source-license).

### Implementation

AsyncOpenAI responses select tool calls, while execute_one validates arguments and invokes KLink operations. Full DRC checks, working-copy checkpoints, exact-shape identity and hierarchy context feed repair acceptance back to the agent. [Repair controller](#source-repair-controller) · [Validated geometry operations](#source-geometry-tools) · [Checkpoint implementation](#source-checkpoints).

### Maintenance evidence

The December 10, 2026 UTC first-parent integration adds rollback, exact-shape identity, hierarchy context and bounded/sliding context support. The December 4, 2026 UTC integration adds observability and metrics after the November initial implementation. This young history shows concrete follow-through and merits later review; no published GitHub release was established. [Repair integration](#source-activity) · [Earlier observability work](#source-earlier-maintenance).

### Selection boundary

The repair controller adds model-selected physical changes and verification feedback beyond generic tool transport. Review on December 20, 2026 used source evidence; upstream numerical, model and EDA experiments were not independently rerun. [Implementation](#source-code).

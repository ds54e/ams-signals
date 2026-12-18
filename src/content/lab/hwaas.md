---
name: "HWAAS"
aliases: []
description: "Shared-machine reservation and remote-hands service that allocates hardware exclusively, runs configured power commands and manages machine maintenance. Switching depends on external commands, physical fixtures and Nix/service setup; the service does not provide measurement acquisition or analysis."
scope:
  control: { ai: false }
  test: { ai: false }
access: "Apache-2.0 primary code, with MIT/MIT-0 notices and a GitHub-logo exception documented in REUSE.toml and LICENSES. Requires Nix/service setup and physical fixtures."
addedAt: "2026-12-18"
reviewedAt: "2026-12-18"
sources:
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/secunet-AG/hwaas"
    purpose: code
  - id: activity
    title: "December 17 configured maintenance-file path correction"
    url: "https://github.com/secunet-AG/hwaas/commit/2e164be20a69fe794066e03a5cdfa29a85f973ec"
  - id: license
    title: "Apache-2.0 license for primary code"
    url: "https://github.com/secunet-AG/hwaas/blob/59dd347005ff6a0761f3ddf30dcea4c7f736b9bd/LICENSES/Apache-2.0.txt"
  - id: power-commands
    title: "Configured power-on, power-off and reset operations"
    url: "https://github.com/secunet-AG/hwaas/blob/59dd347005ff6a0761f3ddf30dcea4c7f736b9bd/components/remote-hands/remote-power/src/power/custom.rs"
  - id: reservations
    title: "Constraint-based exclusive machine reservations"
    url: "https://github.com/secunet-AG/hwaas/blob/59dd347005ff6a0761f3ddf30dcea4c7f736b9bd/components/contextapi/contextapi/src/context_reservation/reservation_logic.rs"
  - id: machine-operations
    title: "Machine lifecycle and maintenance operations"
    url: "https://github.com/secunet-AG/hwaas/blob/59dd347005ff6a0761f3ddf30dcea4c7f736b9bd/components/contextapi/machine_ops/src/main.rs"
  - id: earlier-maintenance
    title: "September 30 exclusive USB HID writers and contention tests"
    url: "https://github.com/secunet-AG/hwaas/commit/64f9fd93362e80bc64ddc4fb253969dcd5ce1c3b"
---

### Scope and limits

HWAAS provides shared-machine reservations and remote hardware operations. Power switching relies on configured external commands, and deployment requires Nix/service setup and physical fixtures. No measurement Acquisition or Analysis is claimed. Primary code uses Apache-2.0, with MIT/MIT-0 notices and a GitHub-logo exception enumerated in the repository's license records. [Power implementation](#source-power-commands) · [Primary license](#source-license) · [Repository](#source-code).

### Implementation

The reservation service resolves requested constraints against free machines and constructs exclusive reservations. Machine operations handle lifecycle and maintenance tasks, while remote-power code executes configured power-on, power-off and reset commands with error handling. These operations combine shared-resource coordination with concrete hardware control. [Reservation logic](#source-reservations) · [Machine operations](#source-machine-operations) · [Power commands](#source-power-commands).

### Maintenance evidence

December 17, 2026 corrects maintenance jobs to open the configured file rather than an empty path. September 30, 2026 enforces exclusive USB HID writers and adds contention tests. The checkpoints address both maintenance execution and competing access to hardware. [File-path correction](#source-activity) · [Exclusive-writer change](#source-earlier-maintenance).

### Selection boundary

The service implements reproducible shared-machine allocation and remote-hands operations beyond a Labgrid binding alone. No hardware workflow or upstream test was executed for this review; source inspection does not establish hardware accuracy. [Reservations](#source-reservations) · [Machine lifecycle](#source-machine-operations).

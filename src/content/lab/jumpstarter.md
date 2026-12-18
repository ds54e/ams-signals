---
name: "Jumpstarter"
aliases: []
description: "Hardware exporter and leasing platform that switches power and supplies leased, connected fixtures to pytest hardware tests. Operation requires physical devices and exporter/controller setup; attached devices do not automatically add measurement acquisition or analysis."
scope:
  control: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Code / Claude Opus 4.6 is credited for the executable EnerGenie protocol replacement. The driver remains unchanged at the reviewed head."
  sources: [development-credit, energenie-driver]
  reviewedAt: "2026-12-18"
access: "Apache-2.0; requires physical hardware and exporter/controller setup."
addedAt: "2026-12-18"
reviewedAt: "2026-12-18"
sources:
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/jumpstarter-dev/jumpstarter"
    purpose: code
  - id: activity
    title: "December 17 SNMP community-authentication checkpoint"
    url: "https://github.com/jumpstarter-dev/jumpstarter/commit/96520c967cf1c19f06080ba4bc610cc1fe835603"
  - id: license
    title: "Apache-2.0 license"
    url: "https://github.com/jumpstarter-dev/jumpstarter/blob/96520c967cf1c19f06080ba4bc610cc1fe835603/LICENSE"
  - id: snmp-driver
    title: "SNMP power-switch driver at the reviewed head"
    url: "https://github.com/jumpstarter-dev/jumpstarter/blob/96520c967cf1c19f06080ba4bc610cc1fe835603/python/packages/jumpstarter-driver-snmp/jumpstarter_driver_snmp/driver.py"
  - id: energenie-driver
    title: "Retained EnerGenie TCP power-switch protocol"
    url: "https://github.com/jumpstarter-dev/jumpstarter/blob/96520c967cf1c19f06080ba4bc610cc1fe835603/python/packages/jumpstarter-driver-energenie/jumpstarter_driver_energenie/driver.py"
  - id: pytest-fixture
    title: "Exporter lease and connected fixture for pytest"
    url: "https://github.com/jumpstarter-dev/jumpstarter/blob/96520c967cf1c19f06080ba4bc610cc1fe835603/python/packages/jumpstarter-testing/jumpstarter_testing/pytest.py"
  - id: lease-lifecycle
    title: "Shared hardware lease lifecycle"
    url: "https://github.com/jumpstarter-dev/jumpstarter/blob/96520c967cf1c19f06080ba4bc610cc1fe835603/python/packages/jumpstarter/jumpstarter/client/lease.py"
  - id: development-credit
    title: "Claude-credited EnerGenie protocol implementation"
    url: "https://github.com/jumpstarter-dev/jumpstarter/commit/f0d8f6c0b6bbaf7ab58300f5d812263d8d8e771a"
  - id: earlier-maintenance
    title: "September 1 exporter-field preservation when merging leases"
    url: "https://github.com/jumpstarter-dev/jumpstarter/commit/0f62b797af9261fce47e8412a058a476053b7a0d"
---

### Scope and limits

Jumpstarter provides hardware access through exporters and leases, with deterministic power control and pytest integration. Physical devices and exporter/controller setup are prerequisites. Attached instruments do not by themselves establish Acquisition or Analysis, and MCP or agent compatibility does not establish runtime AI. [Power-switch driver](#source-snmp-driver) · [Hardware fixture](#source-pytest-fixture).

### Implementation

The SNMP driver configures v1, v2c and v3 power switching. The EnerGenie driver implements a native TCP protocol with authentication, timeouts and state decoding. Together these provide concrete power-control operations behind the exporter interface. [SNMP implementation](#source-snmp-driver) · [EnerGenie implementation](#source-energenie-driver).

`JumpstarterTest` supplies an exporter lease and a connected fixture to hardware tests. The client manages the lease lifecycle for shared physical resources, making resource access part of the test setup. [Pytest fixture](#source-pytest-fixture) · [Lease lifecycle](#source-lease-lifecycle).

### Maintenance evidence

December 17, 2026 adds SNMP community authentication. An earlier correction on September 1, 2026 preserves exporter fields when leases are merged. These changes address both hardware access and shared-resource lifecycle behavior. [SNMP checkpoint](#source-activity) · [Lease correction](#source-earlier-maintenance).

### Development provenance

Claude Code / Claude Opus 4.6 is credited for the integrated EnerGenie protocol replacement, whose driver remains unchanged at the reviewed head. Maintainer-reported physical verification was not independently reproduced. [Credited change](#source-development-credit) · [Retained driver](#source-energenie-driver).

### Selection boundary

The reusable contribution combines hardware exporters, resource leasing and executable pytest fixtures. Source inspection supports those operations; no hardware workflow or upstream test was executed for this review, and the review does not establish hardware accuracy. [Canonical source](#source-code) · [Test fixture](#source-pytest-fixture).

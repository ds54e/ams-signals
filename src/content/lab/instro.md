---
name: "Instro"
aliases: ["Nominal Instro"]
description: "Vendor-agnostic Python instrumentation library with typed drivers, measurement and command publishers, and optional PyMeasure integration. Virtual DMM, PSU, oscilloscope and electronic-load drivers plus reusable TCP SCPI simulators support tests without hardware; physical operation needs compatible devices, while local use does not require the Nominal service."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited on the integrated centralized resource-locking and shared-Modbus fixes. Current instrument locking and the shared-bus concurrency regression retain the executable contribution."
  sources: [development-credit, development-retained, modbus-concurrency-regression]
  reviewedAt: '2026-12-20'
access: "Apache-2.0; virtual drivers and local SCPI simulators support software tests without hardware. Physical operation requires compatible instruments and drivers; Nominal cloud publishing requires separate service access."
addedAt: "2026-11-25"
reviewedAt: '2026-12-20'
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/nominal-io/instro"
    purpose: code
  - id: activity
    title: "Reviewed implementation or canonical integration"
    url: "https://github.com/nominal-io/instro/commit/4aaaf15118c52b53fc1eb0f4d3010422d4821909"
  - id: earlier
    title: "August AWG sweep operations and regression cases"
    url: "https://github.com/nominal-io/instro/commit/a55974c1cbecc561e721440556dc2031dd3d0faa"
  - id: standalone
    title: "Optional Nominal dependency and local import correction"
    url: "https://github.com/nominal-io/instro/commit/7bd4b77bfbe599f6f4c820c31944134c40ea2cfe"
  - id: pymeasure
    title: "Retained command and measurement publishing adapter"
    url: "https://github.com/nominal-io/instro/blob/6fa91f45f5d178ab0013d9146143603e9df0a505/packages/instro-pymeasure/instro/pymeasure/wrapper.py"
  - id: driver
    title: "Retained experimental Fluke serial implementation"
    url: "https://github.com/nominal-io/instro/blob/6fa91f45f5d178ab0013d9146143603e9df0a505/packages/instro-unstable/instro/unstable/dmm/drivers/fluke_8808a.py"
  - id: simulated-instruments
    title: "Virtual instrument drivers and reusable local TCP SCPI simulators"
    url: "https://github.com/nominal-io/instro/blob/main/docs/library/simulated-instruments.md"
  - id: scpi-psu-server
    title: "Reusable SCPI power-supply server implementation"
    url: "https://github.com/nominal-io/instro/blob/main/instro/psu/scpi_sim_server.py"
  - id: scpi-psu-tests
    title: "PSU simulator command and end-to-end regression tests"
    url: "https://github.com/nominal-io/instro/blob/main/tests/psu/test_scpi_sim_server.py"
  - id: release-v1-27
    title: "Instro v1.27.0 release"
    url: "https://github.com/nominal-io/instro/releases/tag/instro-v1.27.0"
  - id: development-credit
    title: "Claude-credited centralized locking and driver lifecycle integration"
    url: "https://github.com/nominal-io/instro/commit/959ec421cf70e5c69c01bc774432ac47105a6e2c"
  - id: centralized-locking-review
    title: "Integrated centralized resource-locking review"
    url: "https://github.com/nominal-io/instro/pull/828"
  - id: shared-modbus-fix
    title: "Claude-credited shared-Modbus concurrency repair"
    url: "https://github.com/nominal-io/instro/commit/5de51d0e0dc3c6b6dbf9a3040a25fc7426c1763f"
  - id: shared-modbus-review
    title: "Integrated shared-Modbus concurrency review"
    url: "https://github.com/nominal-io/instro/pull/822"
  - id: development-retained
    title: "Retained centralized instrument locking and lifecycle implementation"
    url: "https://github.com/nominal-io/instro/blob/959ec421cf70e5c69c01bc774432ac47105a6e2c/instro/lib/instrument.py"
  - id: modbus-concurrency-regression
    title: "Retained shared-bus Modbus concurrency regression"
    url: "https://github.com/nominal-io/instro/blob/959ec421cf70e5c69c01bc774432ac47105a6e2c/tests/modbus/test_modbus_shared_bus.py"
---

### Scope and limits

`VirtualDMM`, `VirtualPSU`, `VirtualScope` and `VirtualELoad` provide in-process instrument substitutes. Bundled TCP SCPI simulators expose executable instrument fixtures for driver and system tests without physical hardware. The PSU server models channel settings, load/sense behavior, protection and error queues, with command and end-to-end regression coverage. These reusable fixtures establish conventional Test alongside existing Control and Acquisition. They do not demonstrate hardware accuracy or calibration, and this review inspected source/tests without running them. [Virtual and TCP workflows](#source-simulated-instruments) · [Server implementation](#source-scpi-psu-server) · [Regression cases](#source-scpi-psu-tests).

Instro combines instrument-category interfaces with structured measurement and command publishers. It has its own drivers and can also wrap existing PyMeasure properties: reads publish measurements and writes publish command channels. The latter is an optional integration, not a second source of independent driver validation. Local operation does not require the Nominal service, and separate service dependencies apply to its cloud publishers. Publishing readings alone does not establish Analysis; Test is supported separately by the reusable instrument fixtures described below. [Publishing adapter](#source-pymeasure) · [Standalone operation](#source-standalone).

### Maintenance evidence

August 2026 adds linear and logarithmic sweep configuration to the Keysight 33521B AWG driver with software and hardware test cases. November adds an experimental Fluke 8808A serial driver, including prompt errors, timeout recovery and software tests, and removes the mandatory Nominal package import. The experimental driver remains in the reviewed tree. Tests were inspected, not executed against hardware. [AWG sweep](#source-earlier) · [DMM integration](#source-activity) · [Retained driver](#source-driver).

Version v1.27.0 was published December 15, 2026. December 16 branch changes then repair shared-Modbus concurrency in PR #822 and centralize resource locking and serialized driver lifecycle in PR #828. The latter is the latest meaningful UTC checkpoint and accompanies driver cataloguing and JSON argument invocation. These APIs expose deterministic operations, not autonomous AI behavior. The current implementation centralizes locking in the instrument layer; it does not preserve the earlier ModbusDevice locking code unchanged. [Release](#source-release-v1-27) · [Shared-Modbus repair](#source-shared-modbus-fix) · [PR #822](#source-shared-modbus-review) · [Centralized integration](#source-development-credit) · [PR #828](#source-centralized-locking-review) · [Current instrument layer](#source-development-retained).

### Development provenance

Claude is explicitly credited on both December 16, 2026 integrations. The current instrument layer retains centralized resource locking and driver-lifecycle serialization, while the shared-Modbus regression retains concurrency coverage from the preceding repair. Attribution is grounded in that current implementation and regression rather than an assertion that the earlier locking layout survived unchanged. [Centralized locking credit](#source-development-credit) · [Earlier repair credit](#source-shared-modbus-fix) · [Retained implementation](#source-development-retained) · [Retained regression](#source-modbus-concurrency-regression).

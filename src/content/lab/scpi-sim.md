---
name: "scpi-sim"
aliases: []
description: "Simulated SCPI multimeters, power supplies and multiplexers expose raw TCP, VXI-11 and HiSLIP endpoints, with connected PSU-MUX-DMM bench wiring, fault injection and pytest fixtures. This synthetic bench emulation supports instrument-software tests rather than calibrated physical acquisition, complementing PyVISA-sim's in-process fixtures, Lewis's device state machines and Instro's driver-oriented simulators."
scope:
  test:
    ai: false
access: "MIT Python package; requires Python 3.10 or newer and PyYAML, with pytest for fixtures; simulated endpoints run without physical instruments."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical scpi-sim repository"
    url: "https://github.com/steitec/scpi-sim"
    purpose: code
  - id: readme
    title: "Instrument protocols, bench wiring, fixtures and fidelity limits"
    url: "https://github.com/steitec/scpi-sim/blob/fe24e107e788700fc85113b07099f679069e59cd/README.md"
  - id: activity
    title: "Fix port-mapper retries when TCP and UDP cannot share a free port"
    url: "https://github.com/steitec/scpi-sim/commit/ca1cd78dca433387e9ba63192a596a5c65e64113"
  - id: maintenance-earlier
    title: "Correct the simulated Keysight 34461A default resolution and regressions"
    url: "https://github.com/steitec/scpi-sim/commit/d26d2111c8b8c592ea880c2f95692b99485f1809"
  - id: bench
    title: "Retained connected-bench implementation and network transports"
    url: "https://github.com/steitec/scpi-sim/blob/fe24e107e788700fc85113b07099f679069e59cd/src/scpi_sim/bench.py"
  - id: bench-tests
    title: "PSU-MUX-DMM wiring and current-limit regressions"
    url: "https://github.com/steitec/scpi-sim/blob/fe24e107e788700fc85113b07099f679069e59cd/tests/test_bench.py"
  - id: fixtures
    title: "pytest bench and bench-factory fixtures"
    url: "https://github.com/steitec/scpi-sim/blob/fe24e107e788700fc85113b07099f679069e59cd/src/scpi_sim/pytest_plugin.py"
  - id: faults
    title: "Runtime fault types and parameter validation"
    url: "https://github.com/steitec/scpi-sim/blob/fe24e107e788700fc85113b07099f679069e59cd/src/scpi_sim/faults.py"
  - id: history
    title: "Canonical commit history through the reviewed main head"
    url: "https://github.com/steitec/scpi-sim/commits/fe24e107e788700fc85113b07099f679069e59cd/"
  - id: activity-pr
    title: "Merged port-mapper correctness pull request"
    url: "https://github.com/steitec/scpi-sim/pull/12"
  - id: contributing
    title: "Project development and contribution documentation"
    url: "https://github.com/steitec/scpi-sim/blob/fe24e107e788700fc85113b07099f679069e59cd/CONTRIBUTING.md"
  - id: related-pyvisa
    title: "PyVISA-sim YAML dialogue and property definitions"
    url: "https://github.com/pyvisa/pyvisa-sim/blob/3132559456e32677139290b5d779d394045b89b2/pyvisa_sim/default.yaml"
  - id: related-lewis
    title: "Lewis Python device state-machine example"
    url: "https://github.com/ISISComputingGroup/lewis/blob/1b2086d6ce5eda9a46c264067f3e6d66d15ac8cf/lewis/devices/julabo/devices/device.py"
  - id: related-instro
    title: "Instro virtual drivers and bundled TCP SCPI simulators"
    url: "https://github.com/nominal-io/instro/blob/main/docs/library/simulated-instruments.md"
---

### Scope and limits

Test covers executable instrument fixtures for driver and system regressions. The DMM, power supply and multiplexer return synthetic responses over raw TCP, VXI-11 or HiSLIP; they do not configure physical instruments or acquire calibrated measurements. Profiles follow programming manuals but are not verified on real hardware, and do not reproduce exact timing or accuracy. [Protocols and profile limits](#source-readme).

### Implementation

A YAML bench connects PSU outputs and loads through multiplexer relays to a DMM input. The implementation resolves connected nets and supply loading; regressions check that opening a relay disconnects the reading and current limiting reduces the voltage seen by the DMM. This is behavioral bench emulation, not general SPICE circuit analysis. [Bench implementation](#source-bench) · [Wiring regressions](#source-bench-tests).

Runtime fault injection includes missing responses, delays, disconnects, incorrect identities and measurement offsets/noise. The `scpi_bench` and `scpi_bench_factory` pytest fixtures create benches on free ports, expose raw TCP, VXI-11 and HiSLIP resources, and stop them after each test. [Fault definitions](#source-faults) · [Fixture lifecycle](#source-fixtures).

### Maintenance evidence

October 27, 2026 corrected the simulated Keysight 34461A default resolution and its command-response regressions. The November 8, 2026 first-parent commit on `main` repairs port-mapper startup when TCP and UDP cannot share an automatically assigned port, adding randomized retries and tests for blocked or occupied ports. These distinct corrections provide follow-through beyond the initial implementation. The later December 1 Dependabot update is not the meaningful activity checkpoint. [Instrument correction](#source-maintenance-earlier) · [First-parent port-mapper fix](#source-activity) · [History](#source-history).

### Development provenance

Inspection of canonical commit messages and trailers, pull-request descriptions, the README and development documentation found no qualifying credited AI implementation. Dependabot co-author trailers identify dependency automation and do not establish AI-assisted code development. The development label is omitted; this is a limit of public attribution evidence, not a claim of exclusively human authorship. [Commit history](#source-history) · [Inspected technical PR](#source-activity-pr) · [README](#source-readme) · [Contribution guide](#source-contributing).

### Selection boundary

PyVISA-sim supplies YAML dialogues and properties inside a Python VISA backend; Lewis supports authored Python device state machines with protocol adapters. Instro combines instrument-driver interfaces with virtual drivers and bundled TCP SCPI simulators. scpi-sim adds a standalone connected PSU-MUX-DMM bench across three network transports, with shared wiring, runtime faults and pytest resource fixtures. These concrete operations justify a separate Test listing without implying calibrated physical acquisition. [PyVISA-sim definitions](#source-related-pyvisa) · [Lewis device model](#source-related-lewis) · [Instro simulators](#source-related-instro) · [scpi-sim workflow](#source-readme).

Source and regression inspection only; upstream simulator tests and hardware comparisons were not executed.

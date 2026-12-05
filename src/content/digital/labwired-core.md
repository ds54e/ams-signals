---
name: "LabWired Core"
aliases: ["LabWired"]
description: "Firmware execution with modeled peripherals, declarative wiring and assertions couples ADC/GPIO feedback to circuits through an ngspice transient co-simulation adapter. The built-in analog engine supports a limited component/model subset without vendor-library imports or AC/DC sweeps, and FMI remains unsupported despite its presence in the manifest vocabulary."
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-credited commit implements ATmega169P ADC input mapping and channel decoding with regression tests. PR #2446 merged it into main, and the reviewed head retains the code and tests."
  sources: ["dev-adc-commit", "activity", "dev-retained-adc"]
  reviewedAt: "2026-12-05"
access: "MIT Rust firmware simulator; native ngspice co-simulation requires Python 3 and libngspice, while the browser integration requires a host-supplied ngspice callback."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical LabWired Core repository"
    url: "https://github.com/w1ne/labwired-core"
    purpose: code
  - id: cosim
    title: "Co-simulation adapters, signal routing and supported analog subset"
    url: "https://github.com/w1ne/labwired-core/blob/3cc409ff9852823be678567837c958906e1279ba/docs/cosimulation_plugins.md"
  - id: activity
    title: "Merge PR #2446 implementing ATmega169P ADC feedback"
    url: "https://github.com/w1ne/labwired-core/commit/5b9c8c9df4301f15cd9f2602a4bdc9b060fbc23b"
  - id: maintenance-earlier
    title: "Repair STM32F1 ADC channel selection and thermistor regression"
    url: "https://github.com/w1ne/labwired-core/commit/503e59eafaf2fcf056b88da8f41dbf8c14402fcb"
  - id: ngspice-host
    title: "Retained native ngspice transient adapter implementation"
    url: "https://github.com/w1ne/labwired-core/blob/3cc409ff9852823be678567837c958906e1279ba/tools/cosim/labwired_ngspice.py"
  - id: dev-adc-commit
    title: "Claude-credited ATmega169P ADC implementation and tests"
    url: "https://github.com/w1ne/labwired-core/commit/3b4b669eaf24d6209c4e29385c9c77006ac60053"
  - id: dev-adc-pr
    title: "Merged ATmega169P ADC pull request with Claude Code attribution"
    url: "https://github.com/w1ne/labwired-core/pull/2446"
  - id: dev-retained-adc
    title: "Retained AVR ADC decoding and regression tests"
    url: "https://github.com/w1ne/labwired-core/blob/3cc409ff9852823be678567837c958906e1279ba/crates/core/src/cpu/avr.rs"
---

### Scope and limits

Verification covers compiled firmware running against modeled peripherals, routed circuit signals and executable assertions. The reviewed workflow exercises virtual targets; circuit feedback does not establish physical acquisition or certify a board's electrical accuracy. Fidelity depends on the selected CPU, peripheral and circuit models. [Co-simulation contract](#source-cosim).

The built-in analog adapter implements a bounded subset of linear elements, switches and semiconductor models, with omitted device charge and temperature effects. It does not support subcircuits, vendor-library imports or AC/DC sweeps. FMI is present in manifest vocabulary, but selecting its adapter returns an unsupported error. [Supported subset and adapter limits](#source-cosim).

### Implementation

Declarative input/output maps connect firmware GPIO and ADC paths to co-simulation models. The native ngspice adapter alters mapped sources, advances the netlist's transient analysis to each boundary, checks solver time and returns node voltages or thresholded logic outputs. Firmware test scripts can assert returned behavior; the documented mixed-signal fixtures include both enabled and disabled paths. [Routing and assertions](#source-cosim) · [Native adapter](#source-ngspice-host).

Native execution needs Python 3 and libngspice; browser execution needs the host's ngspice callback. The dedicated ngspice bridge rejects control blocks and external include/library directives, so device models must be supplied in the netlist itself. Solver snapshot/restore is unsupported on both hosts. [Host implementation](#source-ngspice-host) · [Execution contract](#source-cosim).

### Maintenance evidence

August 12, 2026 maintenance repaired STM32F1 ADC clock enable and SQR3 channel selection, adding conversion regressions to the thermistor example. The December 5, 2026 first-parent merge on `main` implements ATmega169P ADC input mapping and five-bit channel decoding, with unit and circuit-to-firmware regressions. These separate correctness and coverage changes establish technical follow-through. [Earlier ADC repair](#source-maintenance-earlier) · [First-parent integration](#source-activity).

### Development provenance

Commit `3b4b669eaf24d6209c4e29385c9c77006ac60053` explicitly credits Claude through an Anthropic co-author trailer, and PR #2446 identifies Claude Code. Its executable changes move the ATmega169P ADC input window, correct channel decoding and add regressions. The PR merged through the activity commit; the reviewed head retains the implementation and unit tests. This supports AI-ASSISTED development independently of the conventional Verification runtime. [Attributed diff](#source-dev-adc-commit) · [Merged PR](#source-dev-adc-pr) · [Integration](#source-activity) · [Retained code](#source-dev-retained-adc).

### Selection boundary

The reusable operation is a firmware test with declarative circuit/peripheral feedback and assertions. This belongs in Digital Verification; the ngspice adapter alone does not justify a second Analog listing. Source and test inspection only; firmware execution, ngspice runs and physical measurements were not reproduced. [Workflow and fixtures](#source-cosim).

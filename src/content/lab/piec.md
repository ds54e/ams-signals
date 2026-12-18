---
name: "piec"
aliases: []
description: "Python laboratory framework for SMU control and readback, repeatable IV sweeps, DAQ procedures and measured MOKE hysteresis analysis. Driver coverage and hardware validation vary, and some drivers explicitly declare that they have not been hardware-tested."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  test: { ai: false }
access: "MIT; compatible instruments and driver-specific setup required. Hardware validation varies by driver."
addedAt: "2026-12-18"
reviewedAt: "2026-12-18"
sources:
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/TransluSci/piec"
    purpose: code
  - id: activity
    title: "November 30 package build and version-consistency checks"
    url: "https://github.com/TransluSci/piec/commit/5fb5681b04d64575ef82a7b09dc89a47727ae765"
  - id: license
    title: "MIT license"
    url: "https://github.com/TransluSci/piec/blob/f66f8d7ab0a723d357f27cc398cb8ea610e6966b/LICENSE"
  - id: smu-driver
    title: "Keithley 2400 source configuration and live readback"
    url: "https://github.com/TransluSci/piec/blob/f66f8d7ab0a723d357f27cc398cb8ea610e6966b/src/piec/drivers/sourcemeter/keithley2400.py"
  - id: moke-analysis
    title: "Measured MOKE hysteresis-loop analysis"
    url: "https://github.com/TransluSci/piec/blob/f66f8d7ab0a723d357f27cc398cb8ea610e6966b/src/piec/analysis/moke.py"
  - id: iv-sweep
    title: "Repeatable IV sweep and saved measurement results"
    url: "https://github.com/TransluSci/piec/blob/f66f8d7ab0a723d357f27cc398cb8ea610e6966b/src/piec/measurement/iv_sweep.py"
  - id: disclosure
    title: "Driver labeling disclosure"
    url: "https://github.com/TransluSci/piec/commit/d20d5f373115e33c9350ea2ef10445a8e940a9e2"
  - id: earlier-maintenance
    title: "August 6 driver lifecycle and method-resolution repair"
    url: "https://github.com/TransluSci/piec/commit/e13be5ca34baaff297031f0cd054bf56a6fae7cd"
  - id: moke-daq-integration
    title: "November 23 MOKE analysis and DAQ integration"
    url: "https://github.com/TransluSci/piec/commit/737a17b02b34005780f216645d6445d337be1199"
---

### Scope and limits

piec supplies reusable SMU and DAQ procedures with material-characterization analysis. Compatible instruments and driver-specific setup are required, and hardware validation varies: some drivers declare `HARDWARE_TESTED=False`. Statements about external AI or machine-learning integration do not establish runtime AI in these operations. [Canonical framework](#source-code) · [SMU driver](#source-smu-driver).

### Implementation

The Keithley 2400 driver configures source voltage or current, compliance, sensing and output, then queries live voltage and current readings. `IVSweep.run_experiment` coordinates those operations: it configures the SMU, steps voltage, reads voltage and current, switches the output off and saves results. [SMU control and readback](#source-smu-driver) · [IV procedure](#source-iv-sweep).

For measured MOKE data, `analyze_moke_loop` and `process_moke_csv` extract hysteresis-loop properties. This provides a separate analysis operation alongside instrument control and measurement procedures. [MOKE analysis](#source-moke-analysis).

### Maintenance evidence

November 30, 2026 adds executable package-build and version-consistency checks with publishing automation. The earlier August 6, 2026 change repairs driver lifecycle and method-resolution behavior for virtual and physical drivers, with checks. [Release-integrity checkpoint](#source-activity) · [Driver repair](#source-earlier-maintenance).

The latest reviewed instrument and analysis integration, on November 23, 2026, adds MOKE and DAQ work. The inspected December changes were editorial; the November 30 checkpoint concerns release integrity rather than new instrument capabilities. [MOKE and DAQ integration](#source-moke-daq-integration).

### Development provenance

Concrete drivers disclose generated or assisted development. The AI actor and attribution of subsequently revised executable lines remain unresolved, so no AI-development label is assigned under the credited-commit standard. This does not establish exclusively human development. [Driver-label disclosure](#source-disclosure).

### Selection boundary

The reusable contribution joins source-meter operation and repeatable characterization procedures with measured-data analysis. No hardware workflow or upstream test was executed for this review; source inspection does not independently validate the drivers or establish hardware accuracy. [IV workflow](#source-iv-sweep) · [Measured-data analysis](#source-moke-analysis).

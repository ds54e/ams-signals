---
name: "Open Vibration Node"
aliases: ["open-vibration-node"]
description: "Vibration-sensor hardware and firmware with accelerometer configuration, measurement capture, RMS calculations and repeatable bench checks. Published design assets support reuse, but the radio KiCad layout is unrouted, the sensor layout differs from manufactured Gerbers, and reference-shaker calibration remains outstanding."
scope:
  design: { ai: false }
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  test: { ai: false }
access: "Firmware/tools: MIT; hardware: CERN-OHL-W-2.0; documentation: CC-BY-SA-4.0. Requires compatible sensor hardware, the documented firmware/tool environment and bench setup. The radio board's editable KiCad layout is unrouted, and the sensor layout differs slightly from the manufactured Gerbers; reproduction must account for those differences. Reference-shaker calibration is outstanding."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical Open Vibration Node hardware, firmware and tools"
    url: "https://github.com/ammygo/open-vibration-node"
    purpose: code
  - id: activity
    title: "Add executable velocity-RMS filter validation against synthetic signals"
    url: "https://github.com/ammygo/open-vibration-node/commit/fb3fc4b098a4562f8d66826b5828fc2b460836cf"
  - id: maintenance-earlier
    title: "Correct accelerometer sample-rate configuration and add hardware self-check"
    url: "https://github.com/ammygo/open-vibration-node/commit/3d38d192adcae9bd2bb29f31ea5c8997cb265bb4"
  - id: licensing
    title: "Project overview and component licensing"
    url: "https://github.com/ammygo/open-vibration-node/blob/main/README.md"
  - id: hardware-license
    title: "Hardware CERN-OHL-W-2.0 license"
    url: "https://github.com/ammygo/open-vibration-node/blob/main/hardware/LICENSE.txt"
  - id: measurements
    title: "Bench measurements, corrections and reproduction instructions"
    url: "https://github.com/ammygo/open-vibration-node/blob/main/docs/measurements.md"
  - id: hardware-limits
    title: "Editable hardware source and manufacturing-file limitations"
    url: "https://github.com/ammygo/open-vibration-node/blob/main/hardware/README.md"
---

### Scope and limits

Design covers published board and fabrication assets; Control and Acquisition cover sensor configuration and measurement capture. Analysis covers exposed RMS calculations, while Test covers repeatable sensor identity, configuration and gravity checks plus executable filter validation. Reference-shaker calibration remains outstanding, so these checks do not establish calibrated vibration accuracy. [Implementation](#source-code) · [Bench evidence](#source-measurements) · [Filter validation](#source-activity).

### Implementation

The firmware configures the accelerometer, acquires samples and supports RMS measurement processing. A hardware self-check sketch exercises sensor identity, configuration and gravity response; synthetic signals provide a separate check of velocity-RMS filtering. The radio board's editable KiCad layout is unrouted, and the sensor layout differs slightly from manufactured Gerbers. Firmware/tools, hardware and documentation have distinct license terms. [Sensor correction and self-check](#source-maintenance-earlier) · [Hardware-source limits](#source-hardware-limits) · [Project licensing](#source-licensing) · [Hardware license](#source-hardware-license).

### Maintenance evidence

The August 27, 2026 first-parent change on `main` corrects the accelerometer sample-rate register configuration and adds a substantive hardware self-check sketch. The September 4, 2026 change adds executable velocity-RMS filter validation against synthetic signals despite its documentation-oriented title. These changes address configuration correctness and repeatable verification; dates are UTC committer dates. [Configuration repair](#source-maintenance-earlier) · [Filter test implementation](#source-activity).

### Development provenance

The reviewed evidence does not establish a credited AI contribution to retained executable project code. No development label is assigned; this leaves unverified development practices unresolved rather than asserting human-only authorship. [Canonical project](#source-code) · [Reviewed executable change](#source-activity).

### Selection boundary

Selection is bounded to the published design assets, sensor operation, RMS calculations and repeatable bench checks. It does not imply a fully routed radio design or completed reference calibration. The documented measurements are project-reported evidence and were not independently reproduced during this review. [Reproduction and measurement limits](#source-measurements) · [Hardware limitations](#source-hardware-limits).

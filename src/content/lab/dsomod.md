---
name: "dsomod"
aliases: []
description: "Experimental Hantek DSO2000 firmware add-on for remote control, waveform access, Bode sweeps and impedance or voltage analysis. It runs on the oscilloscope and depends on stock firmware; most functionality has emulator coverage rather than physical validation."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited for the integrated LCR uncertainty correction. Displayed-quantity uncertainty and resistor/frequency selection logic remain in the measurement calculations."
  sources: [development-credit, impedance-analysis]
  reviewedAt: '2026-12-20'
access: "GPL-2.0 license text covers the add-on source, with separate bundled-component notices; proprietary Hantek firmware and compatible DSO2000 hardware remain dependencies. Installation can require device recovery."
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/smhgzll/hantek_dso2000_custom_firmware"
    purpose: code
  - id: activity
    title: "Latest meaningful first-parent maintenance checkpoint"
    url: "https://github.com/smhgzll/hantek_dso2000_custom_firmware/commit/89c3e2f63f8e6ff5e4672f55c729a90378e7197e"
  - id: earlier-maintenance
    title: "Earlier substantive engineering maintenance"
    url: "https://github.com/smhgzll/hantek_dso2000_custom_firmware/commit/d7eb9f390c96b4eb225dc608d33f3ba92530bd12"
  - id: license
    title: "Project license terms"
    url: "https://github.com/smhgzll/hantek_dso2000_custom_firmware/blob/69c6f174946c2d1eb16b98cb8acde9c930fd9f7f/LICENSE"
  - id: project-guide
    title: "Project workflows, dependencies and limitations"
    url: "https://github.com/smhgzll/hantek_dso2000_custom_firmware/blob/69c6f174946c2d1eb16b98cb8acde9c930fd9f7f/README.md"
  - id: bode-procedure
    title: "Generator control and Bode characterization"
    url: "https://github.com/smhgzll/hantek_dso2000_custom_firmware/blob/69c6f174946c2d1eb16b98cb8acde9c930fd9f7f/workspace/custom_fw/src/dsomod/bode.c"
  - id: waveform-capture
    title: "Live oscilloscope waveform retrieval"
    url: "https://github.com/smhgzll/hantek_dso2000_custom_firmware/blob/69c6f174946c2d1eb16b98cb8acde9c930fd9f7f/workspace/custom_fw/src/dsomod/wave.c"
  - id: impedance-analysis
    title: "Retained impedance and displayed-quantity uncertainty calculations"
    url: "https://github.com/smhgzll/hantek_dso2000_custom_firmware/blob/69c6f174946c2d1eb16b98cb8acde9c930fd9f7f/workspace/custom_fw/src/dsomod/mcalc.c"
  - id: development-credit
    title: "Credited executable development contribution"
    url: "https://github.com/smhgzll/hantek_dso2000_custom_firmware/commit/89c3e2f63f8e6ff5e4672f55c729a90378e7197e"
---

### Scope and limits

This young, experimental add-on uses the canonical slop_firmware branch. Most functionality has emulator coverage; the project reports LCR and voltmeter trials on one DSO2D15, while many accuracy claims remain synthetic. Stock firmware and specific scope hardware remain required, and installation may need device recovery. The add-on is not a calibrated replacement instrument. [Project guide](#source-project-guide) · [License](#source-license).

### Implementation

The Bode procedure configures the generator and scope, steps frequency, retrieves both live waveform channels, calculates response and restores settings. The waveform reader supplies measured samples; impedance routines calculate resistance, inductance, capacitance and uncertainty, and Bode analysis uses a Hann-window DFT. These deterministic operations establish Control, Acquisition, Analysis and Test without a runtime model. [Bode procedure](#source-bode-procedure) · [Waveform capture](#source-waveform-capture) · [Impedance calculations](#source-impedance-analysis).

### Maintenance evidence

December 19, 2026 corrects uncertainty for the displayed L/C/R quantity after a reported small-coil observation and predicts improved resistor and frequency settings. December 12, 2026 separately repairs EMI/VSA screen rendering with tests based on known recordings. The later documentation and release commits are excluded from meaningful activity. Dates use UTC history. [Uncertainty repair](#source-activity) · [Spectrum follow-up](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is credited on the integrated uncertainty correction. The displayed-quantity uncertainty, resistor response and expected-error selection routines remain at the pinned head; the README also discloses Claude-written code on this branch. Attribution does not turn these deterministic formulas into runtime AI. [Credited correction](#source-development-credit) · [Retained calculations](#source-impedance-analysis).

### Selection boundary

On-device characterization distinguishes this add-on from OpenHantek6022 and general scope frontends. Its concrete follow-up repairs support selection despite its short history. Source inspection did not include flashing firmware, running upstream tests or reproducing physical measurements. [Canonical implementation](#source-code).

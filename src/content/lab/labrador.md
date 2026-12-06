---
name: "EspoTek Labrador"
aliases: ["Labrador"]
description: "USB lab board with published KiCad designs, firmware and desktop or Android software for oscilloscope capture, signal generation, multimeter readings and spectrum analysis. Operation requires a Labrador board and compatible host; hardware files carry the CC-BY-NC-SA-4.0 noncommercial restriction, while desktop software is GPL-3.0."
scope:
  design: { ai: false }
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "The macOS bulk USB transport commit explicitly credits Claude and implements transfer setup, frame validation and sample delivery. That executable transport remains integrated in the current master branch."
  sources: [maintenance-earlier, transport]
  reviewedAt: "2026-12-06"
access: "Desktop software GPL-3.0; original microcontroller code BSD-3-Clause with Atmel-provided exceptions; hardware CC-BY-NC-SA-4.0, restricting commercial reuse. Requires a Labrador board and compatible USB host."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: website
    title: "EspoTek Labrador project site and instrument limits"
    url: "https://espotek.com/labrador/"
    purpose: official
  - id: code
    title: "Canonical Labrador hardware and software repository"
    url: "https://github.com/espotek-org/Labrador"
    purpose: code
  - id: readme
    title: "Build instructions and separate hardware, desktop and firmware licenses"
    url: "https://github.com/espotek-org/Labrador/blob/a418b02266aafbaac174dfcf8e8791d3850e4d91/README.md"
  - id: hardware
    title: "KiCad schematic, PCB and bill-of-materials artifacts"
    url: "https://github.com/espotek-org/Labrador/tree/a418b02266aafbaac174dfcf8e8791d3850e4d91/PCB"
  - id: measurements
    title: "Acquired-waveform, spectrum and multimeter processing"
    url: "https://github.com/espotek-org/Labrador/blob/a418b02266aafbaac174dfcf8e8791d3850e4d91/Desktop_Interface/isodriver.cpp"
  - id: transport
    title: "Retained macOS bulk transfer and frame-validation implementation"
    url: "https://github.com/espotek-org/Labrador/blob/a418b02266aafbaac174dfcf8e8791d3850e4d91/Desktop_Interface/unixusbdriver.cpp"
  - id: activity
    title: "Fix the Windows connection and calibration-dialog initialization race"
    url: "https://github.com/espotek-org/Labrador/commit/a418b02266aafbaac174dfcf8e8791d3850e4d91"
  - id: maintenance-earlier
    title: "Implement macOS bulk transport and bundle compatible firmware"
    url: "https://github.com/espotek-org/Labrador/commit/b91bffe371dd0107b338db85cae1c23d7dd7f7f9"
  - id: history
    title: "Canonical history through the reviewed master head"
    url: "https://github.com/espotek-org/Labrador/commits/a418b02266aafbaac174dfcf8e8791d3850e4d91/"
---

### Scope and limits

Design covers published KiCad schematics, PCB and BOM files; Control, Acquisition and Analysis cover the board's stimulation, live measurements and waveform/spectrum processing. Oscilloscope and logic-analyzer modes share USB bandwidth, and the multimeter uses the oscilloscope channels. Some measurements require an external reference resistor. [Design artifacts](#source-hardware) · [Instrument limits](#source-website) · [Measurement implementation](#source-measurements).

Hardware files are CC-BY-NC-SA-4.0 and therefore carry a noncommercial restriction. Desktop GPL-3.0 and original firmware BSD-3-Clause terms are separate, with exceptions for Atmel-provided code; the public hardware should not be described as unrestricted open hardware. [License declarations](#source-readme).

### Implementation

The Qt application consumes USB measurement frames and exposes waveform statistics, spectra and multimeter processing. Its macOS path selects the bulk streaming interface, validates frame checksums and substitutes the last good frame for corrupted frames when available. This behavior is a transport recovery mechanism, not a guarantee of lossless measurement fidelity. [Processing](#source-measurements) · [Bulk transport](#source-transport).

### Maintenance evidence

The July 7, 2026 first-parent commit on `master` implements the macOS bulk path and compatible bundled firmware. The September 30, 2026 first-parent fix initializes the Windows connection-reset flag before modal calibration dialogs can process connection events. These changes address distinct operational compatibility and initialization problems; dates are UTC committer dates. [Bulk integration](#source-maintenance-earlier) · [Windows race correction](#source-activity) · [History](#source-history).

### Development provenance

The macOS transport integration explicitly credits Claude with an Anthropic co-author identity. Its executable diff adds bulk-transfer setup, checksum validation and delivery of measurement payloads; those operations remain in the reviewed `master` implementation. The AI-ASSISTED label is grounded in that retained code, not in removed installer-test workflows elsewhere in the history. [Credited integration](#source-maintenance-earlier) · [Retained transport](#source-transport) · [History](#source-history).

### Selection boundary

Labrador supplies a specific reusable USB instrument design and companion desktop/mobile workflow, giving the entry a concrete hardware and measurement role. Source and history were inspected; board operation, firmware flashing and measurement accuracy were not independently tested. [Project overview](#source-readme) · [Project site](#source-website).

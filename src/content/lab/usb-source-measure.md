---
name: "USB source-measure"
aliases: ["usb-source-measure", "USB-PD SMU"]
description: "USB-PD-powered source-measure hardware project with ESPHome firmware, voltage/current control, buffered measurement logging and repeatable reference-assisted calibration with regression analysis. The canonical repository contains editable enclosure CAD and operating software; KiCad PCB files reside in the linked PolymorphicBlocks repository, and operation requires the custom board, suitable supply and calibration references."
scope:
  design: { ai: false }
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  test: { ai: false }
access: "BSD-3-Clause canonical repository; requires the custom SMU board, USB-PD supply, ESPHome and Python environment. Reference-assisted calibration requires suitable loads and an external reference meter; editable PCB sources are in PolymorphicBlocks."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: code
    title: "Canonical USB source-measure firmware and support repository"
    url: "https://github.com/ducky64/usb-source-measure"
    purpose: code
  - id: readme
    title: "Project purpose, hardware pinning and linked PCB source location"
    url: "https://github.com/ducky64/usb-source-measure/blob/427d46a550280831947d6d0d872df471e48bdd9e/README.md"
  - id: enclosure
    title: "Editable FreeCAD enclosure in the canonical repository"
    url: "https://github.com/ducky64/usb-source-measure/blob/427d46a550280831947d6d0d872df471e48bdd9e/enclosure/Enclosure.FCStd"
  - id: pcb
    title: "Linked PolymorphicBlocks KiCad board and schematic artifacts"
    url: "https://github.com/BerkeleyHCI/PolymorphicBlocks/tree/master/examples/UsbSourceMeasure"
  - id: interface
    title: "Voltage/current settings, live readings and buffered sample retrieval"
    url: "https://github.com/ducky64/usb-source-measure/blob/427d46a550280831947d6d0d872df471e48bdd9e/python-interface/SmuInterface.py"
  - id: logger
    title: "Buffered measurement logging to CSV"
    url: "https://github.com/ducky64/usb-source-measure/blob/427d46a550280831947d6d0d872df471e48bdd9e/python-interface/logger.py"
  - id: calibration
    title: "Reference-assisted current calibration sequence and persisted measurements"
    url: "https://github.com/ducky64/usb-source-measure/blob/427d46a550280831947d6d0d872df471e48bdd9e/python-interface/autocal_amps.py"
  - id: regression
    title: "Calibration regression and residual reporting"
    url: "https://github.com/ducky64/usb-source-measure/blob/427d46a550280831947d6d0d872df471e48bdd9e/python-interface/cal_util.py"
  - id: activity
    title: "Repair newer ESPHome compatibility and delay Wi-Fi startup"
    url: "https://github.com/ducky64/usb-source-measure/commit/427d46a550280831947d6d0d872df471e48bdd9e"
  - id: maintenance-earlier
    title: "Implement current-sense resistance-compensation calibration"
    url: "https://github.com/ducky64/usb-source-measure/commit/7a27af209de71d2e83616c5197058bb8f81c282f"
  - id: history
    title: "Canonical firmware and support history through the reviewed main head"
    url: "https://github.com/ducky64/usb-source-measure/commits/427d46a550280831947d6d0d872df471e48bdd9e/"
  - id: pull-requests
    title: "Canonical project pull-request discussions"
    url: "https://github.com/ducky64/usb-source-measure/pulls?q=is%3Apr"
  - id: license
    title: "Canonical repository BSD-3-Clause license"
    url: "https://github.com/ducky64/usb-source-measure/blob/427d46a550280831947d6d0d872df471e48bdd9e/LICENSE"
---

### Scope and limits

Design is directly supported by the editable FreeCAD enclosure in the canonical repository. The README links the KiCad PCB and schematic sources in PolymorphicBlocks; those artifacts are not presented as files hosted in the firmware repository. Operation requires the custom SMU board and USB-PD power, with an ESPHome/Python environment. [Canonical overview](#source-readme) · [Enclosure CAD](#source-enclosure) · [External board artifacts](#source-pcb).

Control and Acquisition cover output settings, live voltage/current readings and buffered samples. Analysis covers reference-based calibration regression and residuals. Test covers an implemented sequence of setpoints, settling delays, measurements and persisted calibration records; the procedure requires manual load changes and reference-meter readings. [Instrument interface](#source-interface) · [Calibration procedure](#source-calibration) · [Regression](#source-regression).

### Implementation

The Python interface exposes voltage and current-limit settings, output enable, measurement readback and indexed sample-buffer retrieval. The logger aggregates samples into CSV rows. Current calibration steps through range-specific operating points, records the SMU readings alongside entered reference measurements, fits gain and offset, and optionally writes the calibration to the device. This workflow does not establish independently verified instrument accuracy. [Interface](#source-interface) · [Logger](#source-logger) · [Calibration sequence](#source-calibration).

### Maintenance evidence

The January 9, 2026 first-parent change on `main` adds current-sense resistance and common-mode compensation calibration. The September 26, 2026 first-parent change repairs ESPHome compatibility and delays Wi-Fi startup until after power negotiation. Its message calls the compatibility work a stopgap and describes replacement Rust firmware as a future plan, not integrated capability. Both checkpoints belong to the canonical repository, excluding PolymorphicBlocks history; dates are UTC committer dates. [Calibration correction](#source-maintenance-earlier) · [Compatibility repair](#source-activity) · [History](#source-history).

### Development provenance

Inspection of the canonical README, commit messages and trailers, pull-request descriptions and reviewed Python implementation found no verified AI attribution for retained executable code. The label is omitted without asserting exclusively human authorship. Attribution from the separate PCB project or upstream ESPHome components would not by itself establish this project's development provenance. [README](#source-readme) · [History](#source-history) · [Pull requests](#source-pull-requests) · [Calibration implementation](#source-calibration).

### Selection boundary

The listing covers a physical USB-PD SMU project with editable enclosure, operating firmware and a concrete calibration workflow. This gives it a reusable instrument role beyond a generic driver wrapper or saved-data viewer. Review covered public sources and implementation, not hardware operation, calibration execution or firmware rebuilding. [Project boundary](#source-readme) · [Calibration workflow](#source-calibration) · [License](#source-license).

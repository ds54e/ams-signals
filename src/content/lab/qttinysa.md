---
name: "QtTinySA"
aliases:
  - "TinySA"
  - "TinySA Ultra"
description: "Cross-platform desktop GUI for controlling TinySA and TinySA Ultra handheld spectrum analyzers over USB serial, acquiring live raw RF sweeps and plotting spectrum traces, 3D waterfalls, polar patterns and carrier-referenced phase noise. Measurement sensitivity, frequency ceiling and phase-noise floor depend on the connected hardware and firmware."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
access: "GPL-3.0; Python desktop application using PySide6 and PyQtGraph; live sweeps require a connected TinySA or TinySA Ultra analyzer over USB serial."
addedAt: '2026-12-26'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: "Canonical QtTinySA repository"
    url: "https://github.com/g4ixt/QtTinySA"
    purpose: code
  - id: wiki
    title: "Official QtTinySA documentation wiki"
    url: "https://github.com/g4ixt/QtTinySA/wiki"
    purpose: official
  - id: activity
    title: "November 2026 TinySA-Ultra USB device identifier update"
    url: "https://github.com/g4ixt/QtTinySA/commit/de39f0a891fab12598c12c66c38b183756f0427b"
  - id: maintenance-june
    title: "June 2026 external-mixer frequency-limit bugfix"
    url: "https://github.com/g4ixt/QtTinySA/commit/244bd996eff04ba427e3d02371ac3a9e36d2ca01"
  - id: maintenance-october
    title: "October 2026 exporter and WiFi band-table update"
    url: "https://github.com/g4ixt/QtTinySA/commit/1cc609d6876184fe308de72f78846decf4752246"
  - id: license
    title: "Project GPL-3.0 license terms"
    url: "https://github.com/g4ixt/QtTinySA/blob/388d4f63bedd28fde7416060a40a4a142bb62409/LICENSE"
  - id: device-interface
    title: "USB device probing, control commands and raw sweep acquisition"
    url: "https://github.com/g4ixt/QtTinySA/blob/388d4f63bedd28fde7416060a40a4a142bb62409/src/modules/devices.py"
  - id: main-application
    title: "Desktop spectrum analyzer window and instrument controls"
    url: "https://github.com/g4ixt/QtTinySA/blob/388d4f63bedd28fde7416060a40a4a142bb62409/src/QtTinySA.py"
  - id: spectrum-graphs
    title: "Phase-noise, 3D waterfall and polar pattern plotting modules"
    url: "https://github.com/g4ixt/QtTinySA/blob/388d4f63bedd28fde7416060a40a4a142bb62409/src/modules/graphs.py"
  - id: rf-exporters
    title: "Wireless frequency-coordination CSV exporters"
    url: "https://github.com/g4ixt/QtTinySA/blob/388d4f63bedd28fde7416060a40a4a142bb62409/src/modules/exporters.py"
---

### Scope and limits

QtTinySA covers deterministic Control, Acquisition and Analysis for TinySA and TinySA Ultra instruments. It does not publish hardware designs (omitting Design) and operates as an interactive bench spectrum analyzer rather than a repeatable pass/fail test sequencer (omitting Test). Measurement sensitivity, dynamic range, maximum frequency and phase-noise floor remain strictly bounded by the attached TinySA hardware and firmware; no physical hardware sweeps were executed during this source review. [Device interface](#source-device-interface) · [Documentation wiki](#source-wiki) · [License](#source-license).

### Implementation

Device discovery over USB serial and interactive configuration of span, resolution bandwidth, attenuator, LNA, spur removal and split-band scans establish Control. Threaded live `scanraw` serial sweeps decoding binary level payloads into live frequency-amplitude arrays establish Acquisition. User-facing spectrum traces, 3D waterfall surfaces, polar pattern plots, carrier-referenced single-sideband phase-noise computation with RBW shape-factor correction and Shure WWB or Sennheiser WSM CSV exports establish Analysis without runtime AI. [Main application](#source-main-application) · [Device interface](#source-device-interface) · [Spectrum graphs](#source-spectrum-graphs) · [RF exporters](#source-rf-exporters).

### Maintenance evidence

First-parent commits across separate periods demonstrate continued hardware and feature maintenance: June 17, 2026 raised external-mixer frequency handling from 6 GHz to 12 GHz and clamped UI spinbox limits; October 11, 2026 updated exporters and split 2.4/5/6 GHz WiFi band tables; and November 3, 2026 added USB VID/PID discovery support for TinySA-Ultra firmware 1.4273 and newer. Dates reflect UTC commit history. [November USB update](#source-activity) · [October update](#source-maintenance-october) · [June bugfix](#source-maintenance-june).

### Development provenance

No AI-ASSISTED label is assigned. Earlier May 2025 commits carrying Copilot Autofix co-author credit modified only declarative `permissions:` keys in GitHub Actions workflow YAML files that were later replaced, with no AI-credited executable Python code found in the repository. [Canonical repository](#source-code).

### Selection boundary

Alongside narrow single-purpose utilities such as tinySA-Ultra-Phase-Noise and VNA frontends such as NanoVNA-Saver, QtTinySA provides a full cross-platform desktop control, live multi-device sweep acquisition, 3D waterfall, polar and band-coordination spectrum workbench for TinySA instruments. Source inspection only; no physical RF bench measurements were independently reproduced. [Canonical repository](#source-code).

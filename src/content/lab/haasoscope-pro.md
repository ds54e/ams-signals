---
name: "Haasoscope Pro"
aliases:
  - "HaasoscopePro"
description: "Expandable USB oscilloscope with published KiCad board designs, FPGA firmware and a Python interface for instrument settings, waveform capture, measurements and FFT analysis. Operation requires Haasoscope Pro hardware, matching firmware and FTDI drivers; published sampling and bandwidth specifications are project claims rather than independently verified accuracy."
scope:
  design:
    ai: false
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-credited correction fixes per-board sample selection and timestamp scaling in two-channel CSV recordings. The executable change is integrated into main and retained in data_recorder.py."
  sources:
    - activity
    - recorder
  reviewedAt: '2026-12-06'
access: "MIT repository license; requires assembled or purchased Haasoscope Pro hardware, matching firmware, FTDI D2xx drivers and the host application. Rebuilding FPGA firmware uses Quartus Lite."
addedAt: '2026-12-06'
reviewedAt: '2026-12-28'
sources:
  - id: code
    title: "Canonical Haasoscope Pro repository"
    url: "https://github.com/drandyhaas/HaasoscopePro"
    purpose: code
  - id: readme
    title: "Hardware prerequisites, firmware branches and host setup"
    url: "https://github.com/drandyhaas/HaasoscopePro/blob/1dc91b5127e5f80aa8170788289d3c5871640ff1/README.md"
  - id: hardware
    title: "Editable KiCad schematics and PCB design"
    url: "https://github.com/drandyhaas/HaasoscopePro/tree/1dc91b5127e5f80aa8170788289d3c5871640ff1/adc%20board/Kicad"
  - id: control
    title: "Board setup and instrument control implementation"
    url: "https://github.com/drandyhaas/HaasoscopePro/blob/1dc91b5127e5f80aa8170788289d3c5871640ff1/software/hardware_controller.py"
  - id: analysis
    title: "Captured-data processing, FFT and waveform measurements"
    url: "https://github.com/drandyhaas/HaasoscopePro/blob/1dc91b5127e5f80aa8170788289d3c5871640ff1/software/data_processor.py"
  - id: recorder
    title: "Retained per-board two-channel recording correction"
    url: "https://github.com/drandyhaas/HaasoscopePro/blob/1dc91b5127e5f80aa8170788289d3c5871640ff1/software/data_recorder.py"
  - id: activity
    title: "Correct recorded timestamps and sample selection in two-channel mode"
    url: "https://github.com/drandyhaas/HaasoscopePro/commit/0fb73ba62c6e57e4dd00144e50d6340268ca3da9"
  - id: maintenance-earlier
    title: "Add trigger-crossing frequency and period measurements"
    url: "https://github.com/drandyhaas/HaasoscopePro/commit/b0ebf22ae226570a7a77587a53db1fc9b94b9284"
  - id: history
    title: "Canonical history through the reviewed main head"
    url: "https://github.com/drandyhaas/HaasoscopePro/commits/1dc91b5127e5f80aa8170788289d3c5871640ff1/"
  - id: license
    title: "Repository MIT license"
    url: "https://github.com/drandyhaas/HaasoscopePro/blob/1dc91b5127e5f80aa8170788289d3c5871640ff1/LICENSE"
  - id: release-v33-beta
    title: "Release 33.0-beta integrating v33 firmware and host software"
    url: "https://github.com/drandyhaas/HaasoscopePro/releases/tag/33.0-beta"
  - id: clock-fallback-integration
    title: "Merge PR #123 adding clock-switch fallback and tests"
    url: "https://github.com/drandyhaas/HaasoscopePro/commit/7932cb1acdad7f706d55f05e5d71010db31d6646"
  - id: readme-v33
    title: "Updated v33 branch and startup firmware update documentation"
    url: "https://github.com/drandyhaas/HaasoscopePro/blob/7932cb1acdad7f706d55f05e5d71010db31d6646/README.md"
  - id: recorder-v33
    title: "Retained data recorder implementation at release 33.0-beta"
    url: "https://github.com/drandyhaas/HaasoscopePro/blob/7932cb1acdad7f706d55f05e5d71010db31d6646/software/data_recorder.py"
---

### Scope and limits

Design covers editable board schematics and PCB artifacts. Control and Acquisition cover board settings and physical waveform capture; Analysis covers FFT and waveform measurements. The application requires the matching board, firmware and FTDI driver. In the December 2026 `33.0-beta` release, the earlier `v32_test` and firmware 32.3–33.0 changes landed on `main`, which now carries v33 firmware and software with startup firmware update offers; `v32_test` remains referenced only for subsequent branch work. Project bandwidth and sampling specifications were not independently measured. [Hardware designs](#source-hardware) · [v33 branch documentation](#source-readme-v33) · [Release 33.0-beta](#source-release-v33-beta).

### Implementation

The Python application configures board channels, clocks and multi-board LVDS phase calibration, processes captured samples, computes spectra and trigger-crossing measurements, and records waveforms. Release `33.0-beta` integrates multi-board LVDS phase recentering without PLL reset, rolling-trigger priority and downsampled trigger-alignment fixes, clock-switch fallback with tests, SCPI threading and math/FFT/recording hardening, and automated platform release builds. Two-channel recording resolves the mode separately for each board, selects the valid half-buffer and doubles the stored time spacing. [Instrument control](#source-control) · [Measurement processing](#source-analysis) · [Recorder](#source-recorder-v33) · [Clock fallback merge](#source-clock-fallback-integration).

### Maintenance evidence

First-parent history on `main` documents sustained follow-through across separate periods in 2026: February 24 adds trigger-crossing frequency and period measurements, September 5 fixes two-channel CSV timing and mixed-board sample selection, and December 19 merges PR #123 (`clock-fallback` across board control, hardware controller, UI and tests) at the `33.0-beta` tag following multi-board LVDS calibration, firmware 32.3/33.0 triggering and SCPI robustness merges. All dates are UTC committer dates. [Earlier measurements](#source-maintenance-earlier) · [Recording correction](#source-activity) · [Clock fallback merge](#source-clock-fallback-integration) · [Release 33.0-beta](#source-release-v33-beta).

### Development provenance

The September 2026 recording correction explicitly credits Claude through an Anthropic co-author trailer and a Claude session reference. Its diff adds executable per-board indexing, sample selection and timestamp scaling; `software/data_recorder.py` remains retained on `main` through `33.0-beta`. This supports AI-ASSISTED for the retained correction without attributing the hardware design or unrelated software to AI. [Credited diff](#source-activity) · [Retained implementation](#source-recorder) · [v33 recorder](#source-recorder-v33).

### Selection boundary

The reusable contribution is an expandable physical oscilloscope design with its own firmware and host measurement workflow. Its editable hardware and integrated capture/analysis path justify the listing; an optional connection to ngscopeclient does not establish additional test-automation scope. Review covered source and history, not hardware operation or FPGA rebuilding. [Project workflow](#source-readme) · [Design artifacts](#source-hardware) · [License](#source-license).

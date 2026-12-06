---
name: "Haasoscope Pro"
aliases: ["HaasoscopePro"]
description: "Expandable USB oscilloscope with published KiCad board designs, FPGA firmware and a Python interface for instrument settings, waveform capture, measurements and FFT analysis. Operation requires Haasoscope Pro hardware, matching firmware and FTDI drivers; published sampling and bandwidth specifications are project claims rather than independently verified accuracy."
scope:
  design: { ai: false }
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-credited correction fixes per-board sample selection and timestamp scaling in two-channel CSV recordings. The executable change is integrated into main and retained in data_recorder.py."
  sources: [activity, recorder]
  reviewedAt: "2026-12-06"
access: "MIT repository license; requires assembled or purchased Haasoscope Pro hardware, matching firmware, FTDI D2xx drivers and the host application. Rebuilding FPGA firmware uses Quartus Lite."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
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
---

### Scope and limits

Design covers editable board schematics and PCB artifacts. Control and Acquisition cover board settings and physical waveform capture; Analysis covers FFT and waveform measurements. The application requires the matching board, firmware and FTDI driver, and the README distinguishes the integrated `main` version from ongoing development on `v32_test`. Project bandwidth and sampling specifications were not independently measured. [Hardware designs](#source-hardware) · [Setup and branch boundaries](#source-readme).

### Implementation

The Python application configures board channels and clocks, processes captured samples, computes spectra and trigger-crossing measurements, and records waveforms. Two-channel recording resolves the mode separately for each board, selects the valid half-buffer and doubles the stored time spacing. [Instrument control](#source-control) · [Measurement processing](#source-analysis) · [Recorder](#source-recorder).

### Maintenance evidence

The February 24, 2026 first-parent change on `main` adds frequency and period estimates from same-direction trigger crossings. The September 5, 2026 first-parent correction fixes two-channel CSV timing and mixed-board sample selection. These separate technical changes establish follow-through beyond the original instrument implementation; dates are UTC committer dates. [Earlier measurements](#source-maintenance-earlier) · [Recording correction](#source-activity) · [History](#source-history).

### Development provenance

The recording correction explicitly credits Claude through an Anthropic co-author trailer and a Claude session reference. Its diff adds executable per-board indexing, sample selection and timestamp scaling; those operations remain in the reviewed `main` recorder. This supports AI-ASSISTED for the retained correction without attributing the hardware design or unrelated software to AI. [Credited diff](#source-activity) · [Retained implementation](#source-recorder).

### Selection boundary

The reusable contribution is an expandable physical oscilloscope design with its own firmware and host measurement workflow. Its editable hardware and integrated capture/analysis path justify the listing; an optional connection to ngscopeclient does not establish additional test-automation scope. Review covered source and history, not hardware operation or FPGA rebuilding. [Project workflow](#source-readme) · [Design artifacts](#source-hardware) · [License](#source-license).

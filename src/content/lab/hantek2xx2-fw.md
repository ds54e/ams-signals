---
name: "Hantek 2xx2 Firmware"
aliases: []
description: "Replacement Rust firmware for Hantek 2C42, 2C72, 2D42 and 2D72 handheld oscilloscopes, with scope and multimeter acquisition, remote configuration and waveform analysis. This early implementation retains the vendor bootloader and FPGA environment, and several device, storage and model-specific paths remain unverified on hardware."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Fable 5.2 is co-credited on the integrated first-bin spectrum peak correction. The executable next_peak and Axis::first_column routines remain in the pinned FFT implementation."
  sources:
    - ai-credit-commit
    - ai-retained-impl
  reviewedAt: '2026-12-21'
access: "GPL-3.0 license text with applicable third-party notices; compatible Hantek hardware and its vendor bootloader/FPGA environment are required."
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/anarsoul/hantek2xx2-fw"
    purpose: code
  - id: activity
    title: "December mode-key settings correction and virtual-device regression"
    url: "https://github.com/anarsoul/hantek2xx2-fw/commit/b4b0a70c75778f6d766b5c26e3410370b53aa5c2"
  - id: earlier-maintenance
    title: "December first-bin spectrum peak correction"
    url: "https://github.com/anarsoul/hantek2xx2-fw/commit/9a8bbbaf1fc504b56961ac1a6a87242bb842eb79"
  - id: readme
    title: "Project workflows and hardware prerequisites"
    url: "https://github.com/anarsoul/hantek2xx2-fw/blob/7cbb6c28443bcb9cc3589782112caef3fe53993b/README.md"
  - id: license
    title: "Project license terms"
    url: "https://github.com/anarsoul/hantek2xx2-fw/blob/7cbb6c28443bcb9cc3589782112caef3fe53993b/LICENSE"
  - id: ai-credit-commit
    title: "Claude-credited spectrum peak selection repair"
    url: "https://github.com/anarsoul/hantek2xx2-fw/commit/9a8bbbaf1fc504b56961ac1a6a87242bb842eb79"
  - id: ai-retained-impl
    title: "Retained windowed FFT and peak selection implementation"
    url: "https://github.com/anarsoul/hantek2xx2-fw/blob/7cbb6c28443bcb9cc3589782112caef3fe53993b/src/fft.rs"
  - id: scpi-control
    title: "USB SCPI configuration dispatch"
    url: "https://github.com/anarsoul/hantek2xx2-fw/blob/7cbb6c28443bcb9cc3589782112caef3fe53993b/src/scpi.rs"
  - id: fpga-capture
    title: "Scope configuration and physical sample retrieval"
    url: "https://github.com/anarsoul/hantek2xx2-fw/blob/7cbb6c28443bcb9cc3589782112caef3fe53993b/src/fpga.rs"
  - id: multimeter-readout
    title: "Physical multimeter readout"
    url: "https://github.com/anarsoul/hantek2xx2-fw/blob/7cbb6c28443bcb9cc3589782112caef3fe53993b/src/dmm.rs"
  - id: waveform-measurements
    title: "Measured waveform calculations"
    url: "https://github.com/anarsoul/hantek2xx2-fw/blob/7cbb6c28443bcb9cc3589782112caef3fe53993b/src/measure.rs"
  - id: untested-paths
    title: "Explicit device and storage validation gaps"
    url: "https://github.com/anarsoul/hantek2xx2-fw/blob/7cbb6c28443bcb9cc3589782112caef3fe53993b/UNTESTED.md"
---

### Scope and limits

This is very young replacement firmware, with initial implementation on December 13, 2026 and only a short follow-up record. It requires compatible Hantek hardware and retains the vendor bootloader and FPGA environment. The project enumerates device, model and storage paths not yet tried on hardware; virtual-device coverage does not establish measurement accuracy. [Project guide](#source-readme) · [Validation gaps](#source-untested-paths) · [License](#source-license).

### Implementation

USB SCPI dispatch configures the instrument, the FPGA interface configures capture and retrieves scope samples, and the multimeter path reads physical measurements. Windowed FFT, peak selection and waveform calculations provide Analysis. All three stages use conventional executable logic; firmware for an existing device does not establish board Design. [SCPI control](#source-scpi-control) · [Scope samples](#source-fpga-capture) · [Multimeter](#source-multimeter-readout) · [Spectrum](#source-ai-retained-impl) · [Waveform calculations](#source-waveform-measurements).

### Maintenance evidence

December 20, 2026 fixes closing the settings list with the active mode key and adds a virtual-device regression; the author reports only virtual-device validation for that change. December 17 separately fixes first-bin peak selection, which could select a third harmonic instead. These dated corrections establish early follow-through, not long-term maintenance or hardware qualification. Dates use UTC commit history. [Settings correction](#source-activity) · [Peak correction](#source-earlier-maintenance).

### Development provenance

Claude Fable 5.2 is explicitly coauthor-credited with an Anthropic address on the integrated peak correction. The diff introduces next_peak and Axis::first_column with tests and updates the FPGA call site; both routines remain in the pinned FFT source. This supports AI-ASSISTED development without runtime model inference. [Credited repair](#source-ai-credit-commit) · [Retained implementation](#source-ai-retained-impl).

### Selection boundary

On-device scope and multimeter operation distinguishes this firmware from a host waveform viewer or a generic SCPI wrapper. Concrete post-launch fixes support inclusion with an explicit early-maturity boundary. No firmware was flashed and no upstream tests or physical measurements were independently executed. [Canonical implementation](#source-code).

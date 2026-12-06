---
name: "OpenHantek6022"
aliases: []
description: "Desktop oscilloscope software for Hantek 6022BE/BL and explicitly supported compatible USB scopes, providing instrument configuration, live waveform acquisition, calibrated spectra, RMS measurements and harmonic analysis. Linux receives full maintainer support; Windows and macOS builds have limited testing and support, and physical acquisition requires compatible hardware and USB access."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
access: "GPL-3.0 C++/Qt application using libusb and FFTW; requires a Hantek 6022BE/BL or specifically supported compatible USB oscilloscope; Linux is the fully supported host platform."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: code
    title: "Canonical OpenHantek6022 repository"
    url: "https://github.com/OpenHantek/OpenHantek6022"
    purpose: code
  - id: readme
    title: "Supported instruments, analysis features and platform support limits"
    url: "https://github.com/OpenHantek/OpenHantek6022/blob/00a622ab2e18290af7c4290e492dadbec3321fb7/README.md"
  - id: activity
    title: "Restore MinGW packaging and repair source-archive version handling"
    url: "https://github.com/OpenHantek/OpenHantek6022/commit/059be93cd385cc32ca720a86d19c554670a1240e"
  - id: maintenance-earlier
    title: "Reconnect the oscilloscope after USB disconnection"
    url: "https://github.com/OpenHantek/OpenHantek6022/commit/cf3b0db2afb834baf65581d6c2aa7abb8c088d75"
  - id: instrument
    title: "Instrument settings and acquisition lifecycle"
    url: "https://github.com/OpenHantek/OpenHantek6022/blob/00a622ab2e18290af7c4290e492dadbec3321fb7/openhantek/src/hantekdso/hantekdsocontrol.cpp"
  - id: spectrum
    title: "FFT spectrum scaling, AC/DC/RMS and harmonic measurements"
    url: "https://github.com/OpenHantek/OpenHantek6022/blob/00a622ab2e18290af7c4290e492dadbec3321fb7/openhantek/src/post/spectrumgenerator.cpp"
  - id: history
    title: "Canonical history through the reviewed main head"
    url: "https://github.com/OpenHantek/OpenHantek6022/commits/00a622ab2e18290af7c4290e492dadbec3321fb7/"
  - id: proposed-ai-fix
    title: "Unmerged Windows window-restoration fix with a Claude session reference"
    url: "https://github.com/OpenHantek/OpenHantek6022/pull/483"
  - id: proposed-remote
    title: "Unmerged optional SCPI and MCP remote-control proposal"
    url: "https://github.com/OpenHantek/OpenHantek6022/pull/474"
---

### Scope and limits

Control covers supported scope configuration and acquisition settings; Acquisition covers live USB samples; Analysis covers calibrated spectra, AC/DC/RMS measurements, frequency estimation and harmonic distortion. Linux receives full maintainer support, while Windows is mostly untested and macOS completely untested according to the reviewed README. Compatibility is limited to explicitly supported devices, not all Hantek instruments. [Device and platform boundaries](#source-readme).

### Implementation

The C++/Qt host configures sample rate, gain and triggering through its instrument-control implementation. Postprocessing consumes captured voltage samples, calculates DC and RMS components, applies spectral windows and uses FFTW for spectrum and harmonic measurements. These exposed results establish Analysis beyond capture and export. [Instrument implementation](#source-instrument) · [Spectrum processing](#source-spectrum).

### Maintenance evidence

The April 27, 2026 change repairs reconnection after USB disconnection. The October 8, 2026 integration restores Windows MinGW portable packaging and adds reliable CMake version fallback for source archives without Git metadata. Both are first-parent technical commits on default branch `main`; dates are UTC committer dates. Packaging improvements do not change the README's Linux-primary support policy. [Reconnection repair](#source-maintenance-earlier) · [Build and packaging integration](#source-activity).

### Development provenance

The reviewed README and recent canonical commit messages and trailers did not establish credited AI implementation. Pull request 483 contains a Claude session reference but was unmerged at review, and the SCPI/MCP proposal in pull request 474 was also unmerged. Neither establishes retained canonical AI-developed code or a shipped runtime AI workflow, so the development label is omitted. [History](#source-history) · [Unmerged attributed proposal](#source-proposed-ai-fix) · [Unmerged remote-control proposal](#source-proposed-remote).

### Selection boundary

This listing adds a maintained, hardware-specific USB oscilloscope host with a complete measurement-analysis path. Its canonical development and supported device list are distinct from the unmaintained OpenHantek predecessor; predecessor activity is not counted. [Project identity and support](#source-readme). Source inspection only; no oscilloscope was connected or calibrated.

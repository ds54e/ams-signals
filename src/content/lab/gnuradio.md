---
name: "GNU Radio"
aliases: ["GRC", "GNU Radio Companion"]
description: "Modular C++ and Python software-defined radio flowgraph runtime and GNU Radio Companion IDE for configuring UHD, SoapySDR and libiio hardware, streaming or recording live I/Q, and running real-time or offline FFT spectrum, waterfall, constellation, filtering and demodulation analysis. Live RF requires supported SDR drivers, and displayed RF power requires external calibration."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
access: "GPL-3.0 C++/Python/CMake framework; live RF capture and transmission require supported SDR hardware and drivers (UHD, SoapySDR or libiio), while offline file or simulated flowgraphs run without hardware and displayed RF power is uncalibrated without external reference calibration."
addedAt: "2027-01-02"
reviewedAt: "2027-01-02"
sources:
  - id: code
    title: "Canonical GNU Radio repository"
    url: "https://github.com/gnuradio/gnuradio"
    purpose: code
  - id: official
    title: "Official GNU Radio website"
    url: "https://gnuradio.org"
    purpose: official
  - id: activity
    title: "Fix grc-qt port wire update for unparented ports with regression test"
    url: "https://github.com/gnuradio/gnuradio/commit/85237ea33ad44724ea683fde00e7f6088149fe80"
  - id: phase-shift-templates
    title: "Add C++ code-generation templates to Phase Shift block"
    url: "https://github.com/gnuradio/gnuradio/commit/ebfc0b06f4d3026565581c2e347ea56a1d6eea82"
  - id: fastnoise-fix
    title: "Fix imaginary component handling in fastnoise_source_c unbiased sampling"
    url: "https://github.com/gnuradio/gnuradio/commit/ec1bf153c9222eca81f59d4e063e73d525a51a1a"
  - id: readme
    title: "GNU Radio README and architecture overview"
    url: "https://github.com/gnuradio/gnuradio/blob/85237ea33ad44724ea683fde00e7f6088149fe80/README.md"
  - id: license
    title: "GPL-3.0 license text"
    url: "https://github.com/gnuradio/gnuradio/blob/85237ea33ad44724ea683fde00e7f6088149fe80/COPYING"
  - id: cmake-build
    title: "Top-level CMake build configuration"
    url: "https://github.com/gnuradio/gnuradio/blob/85237ea33ad44724ea683fde00e7f6088149fe80/CMakeLists.txt"
  - id: grc-launcher
    title: "GNU Radio Companion graphical flowgraph editor entry point"
    url: "https://github.com/gnuradio/gnuradio/blob/85237ea33ad44724ea683fde00e7f6088149fe80/grc/scripts/gnuradio-companion"
  - id: uhd-source
    title: "USRP Hardware Driver (UHD) source block implementation"
    url: "https://github.com/gnuradio/gnuradio/blob/85237ea33ad44724ea683fde00e7f6088149fe80/gr-uhd/lib/usrp_source_impl.cc"
  - id: soapy-source
    title: "SoapySDR generic hardware source block implementation"
    url: "https://github.com/gnuradio/gnuradio/blob/85237ea33ad44724ea683fde00e7f6088149fe80/gr-soapy/lib/source_impl.cc"
  - id: iio-source
    title: "Industrial I/O (libiio) device source block implementation"
    url: "https://github.com/gnuradio/gnuradio/blob/85237ea33ad44724ea683fde00e7f6088149fe80/gr-iio/lib/device_source_impl.cc"
  - id: qtgui-freq-sink
    title: "Qt GUI FFT spectrum frequency sink implementation"
    url: "https://github.com/gnuradio/gnuradio/blob/85237ea33ad44724ea683fde00e7f6088149fe80/gr-qtgui/lib/freq_sink_c_impl.cc"
---

### Scope and limits

GNU Radio provides conventional Control, Acquisition and Analysis for software-defined radio flowgraphs and RF signal processing. Control covers hardware frequency, sample-rate, gain, antenna, clock and transmit configuration through built-in `gr-uhd`, `gr-soapy` and `gr-iio` blocks; Acquisition covers streaming live complex I/Q samples from SDR frontends and recording captures to disk; Analysis covers real-time and offline FFT spectrum, waterfall, time and constellation displays (`gr-qtgui`) alongside modular filtering, synchronization and demodulation blocks. Live RF operation requires compatible SDR hardware and host drivers, displayed RF power is uncalibrated without external reference calibration, and generic flowgraph scripting does not establish a standalone automated Test framework. [Official site](#source-official) · [README](#source-readme) · [License](#source-license).

### Implementation

The GPL-3.0 C++ and Python framework builds with CMake (`CMakeLists.txt`) into a streaming flowgraph scheduler paired with the GNU Radio Companion graphical IDE (`grc/scripts/gnuradio-companion`) that generates Python or C++ flowgraphs. In-tree modules implement SDR frontend control and streaming via UHD (`gr-uhd/lib/usrp_source_impl.cc`), SoapySDR (`gr-soapy/lib/source_impl.cc`) and libiio (`gr-iio/lib/device_source_impl.cc`), while `gr-qtgui/lib/freq_sink_c_impl.cc` drives interactive spectrum visualization. [CMake build](#source-cmake-build) · [GRC launcher](#source-grc-launcher) · [UHD source](#source-uhd-source) · [SoapySDR source](#source-soapy-source) · [IIO source](#source-iio-source) · [Qt GUI frequency sink](#source-qtgui-freq-sink).

### Maintenance evidence

First-parent history on `main` carries continuous DSP, hardware-block and GRC maintenance through late 2026: October 20, 2026 fixes imaginary-component handling in `fastnoise_source_c::sample_unbiased()`, December 23, 2026 adds C++ code-generation templates to the Phase Shift block, and December 31, 2026 fixes `grc-qt` wire updates for ports without a parent alongside regression coverage in `test_qt_port_parent.py`. All dates are UTC committer dates. [Fast noise source fix](#source-fastnoise-fix) · [Phase Shift templates](#source-phase-shift-templates) · [GRC-Qt port wire fix](#source-activity).

### Development provenance

Review of the inspected 2026 commits and repository metadata found no verified credited AI code contribution; no AI-ASSISTED provenance label is applied, and all runtime AI stage flags remain false. [Canonical repository](#source-code) · [GRC-Qt port wire fix](#source-activity).

### Selection boundary

GNU Radio complements lower-level hardware driver stacks (UHD, SoapySDR, libiio) and turnkey desktop receivers such as SDR++ by providing a general-purpose programmable DSP flowgraph runtime and graphical block IDE for custom RF acquisition and analysis pipelines. Supported hardware driver names denote compatible SDR ecosystems rather than a Golden Company relation. Review covered public source code and commit history only; no SDR hardware or RF measurement accuracy was independently tested. [Canonical repository](#source-code) · [Official site](#source-official).

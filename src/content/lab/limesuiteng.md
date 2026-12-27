---
name: "Lime Suite NG"
aliases:
  - "LimeSuiteNG"
  - "LimeSDR"
description: "Next-generation C++ driver library, command-line tools and wxWidgets workbench for configuring LMS7002M and LMS8001 LimeSDR platforms, streaming baseband IQ samples, inspecting FFT spectra and running repeatable OEM RF pass/fail tests. Hardware calibration accuracy and RF verification verdicts require compatible LimeSDR or LimeRFE hardware."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  test:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is co-credited for adding the wxWidgets 3.0 NewChoice initializer-list overload in the LimeRFE GUI panel. The C++ helper remains integrated in LimeRFE_wxgui.cpp on the default develop branch."
  sources:
    - development-credit
    - limerfe-gui
  reviewedAt: '2026-12-26'
access: "Apache-2.0; C++ build with optional wxWidgets, OpenGL, SoapySDR and GNU Radio plugins; live RF control, streaming and OEM testing require supported LimeSDR or LimeRFE hardware."
addedAt: '2026-12-26'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: "Canonical Lime Suite NG repository"
    url: "https://github.com/myriadrf/LimeSuiteNG"
    purpose: code
  - id: activity
    title: "December 2026 wxWidgets 3.0 build compatibility fix"
    url: "https://github.com/myriadrf/LimeSuiteNG/commit/56c849bb3721b09a6563fd721da9c7e66db70b4b"
  - id: maintenance-july
    title: "July 2026 Si5351C clock output disable fix"
    url: "https://github.com/myriadrf/LimeSuiteNG/commit/e0cd2b3b6ff7cd083c82ae36d0c2022a0ebfc312"
  - id: maintenance-january
    title: "January 2026 X8 FPGA bus-width packet alignment fix"
    url: "https://github.com/myriadrf/LimeSuiteNG/commit/c2c619bc03a38487321f42bcdb816b78e1cee0b0"
  - id: development-credit
    title: "December 2026 Claude-credited LimeRFE GUI wxWidgets helper commit"
    url: "https://github.com/myriadrf/LimeSuiteNG/commit/5e287d1a263b8a0383b59ab9425fa1fd690ead50"
  - id: limerfe-gui
    title: "Retained LimeRFE wxWidgets panel with NewChoice overload"
    url: "https://github.com/myriadrf/LimeSuiteNG/blob/043c6441c062395a67ac38b97b59ef76fbc10467/GUI/boards/LimeRFE_wxgui.cpp"
  - id: license
    title: "Project Apache-2.0 license terms"
    url: "https://github.com/myriadrf/LimeSuiteNG/blob/043c6441c062395a67ac38b97b59ef76fbc10467/COPYING"
  - id: rfic-driver
    title: "LMS7002M RF transceiver configuration and calibration driver"
    url: "https://github.com/myriadrf/LimeSuiteNG/blob/043c6441c062395a67ac38b97b59ef76fbc10467/src/chips/LMS7002M/LMS7002M.cpp"
  - id: iq-streaming
    title: "Baseband IQ streaming engine for USB and PCIe boards"
    url: "https://github.com/myriadrf/LimeSuiteNG/blob/043c6441c062395a67ac38b97b59ef76fbc10467/src/streaming/TRXLooper.cpp"
  - id: fft-analysis
    title: "Built-in FFT DSP module for spectrum visualization"
    url: "https://github.com/myriadrf/LimeSuiteNG/blob/043c6441c062395a67ac38b97b59ef76fbc10467/src/DSP/FFT/FFT.cpp"
  - id: oem-testing
    title: "Repeatable OEM RF tolerance verification suite"
    url: "https://github.com/myriadrf/LimeSuiteNG/blob/043c6441c062395a67ac38b97b59ef76fbc10467/src/OEMTesting.cpp"
  - id: oem-cli
    title: "Command-line runner for OEM RF hardware tests"
    url: "https://github.com/myriadrf/LimeSuiteNG/blob/043c6441c062395a67ac38b97b59ef76fbc10467/cli/limeOEM.cpp"
---

### Scope and limits

Lime Suite NG covers deterministic Control, Acquisition, Analysis and Test for LimeSDR platforms on its default `develop` branch. Board schematics and PCB files live in separate hardware repositories, so hardware Design is omitted. RF calibration results, streaming stability and OEM pass/fail verdicts require compatible physical LimeSDR or LimeRFE hardware; no hardware bench runs were executed during this source review. [RFIC driver](#source-rfic-driver) · [OEM testing](#source-oem-testing) · [License](#source-license).

### Implementation

The C++ library, CLI utilities and wxWidgets `limeGUI` configure LMS7002M and LMS8001 transceivers, Si5351C and ADF4002 clock synthesizers, LimeRFE front ends and FPGA registers for Control. The USB and PCIe `TRXLooper` streaming engine and `limeTRX` utility capture complex baseband IQ samples for Acquisition. Built-in FFT DSP routines, the OpenGL FFT viewer and terminal spectrum analyzer expose live RF spectra for Analysis. The `OEMTesting` suite and `limeOEM` CLI run repeatable RF verification checks comparing captured FFT peak frequency and amplitude against configured pass/fail tolerances for Test, with no runtime AI in any stage. [RFIC driver](#source-rfic-driver) · [IQ streaming](#source-iq-streaming) · [FFT analysis](#source-fft-analysis) · [OEM testing](#source-oem-testing) · [OEM CLI](#source-oem-cli).

### Maintenance evidence

Multi-period first-parent history on `develop` shows sustained driver, FPGA and GUI maintenance: January 12, 2026 fixed MMX8 packet data alignment to match FPGA bus width; July 29, 2026 corrected Si5351C clock-output power-down handling before range checks; and December 21, 2026 repaired wxWidgets 3.0 build compatibility in the SC1905 GUI panel alongside LimeRFE and board updates. Dates use UTC commit history. [December compatibility fix](#source-activity) · [July clock fix](#source-maintenance-july) · [January FPGA fix](#source-maintenance-january).

### Development provenance

First-parent commit `5e287d1a` on December 21, 2026 carries `Co-Authored-By: Claude Opus 5.5` credit and adds the executable C++ `NewChoice` `std::initializer_list` overload in `LimeRFE_wxgui.cpp` for wxWidgets 3.0 compatibility. That helper remains retained at the reviewed head, supporting AI-ASSISTED provenance without attributing unrelated driver or DSP code to AI. [Credited commit](#source-development-credit) · [Retained LimeRFE panel](#source-limerfe-gui).

### Selection boundary

Alongside Ettus UHD and Analog Devices IIO stacks, Lime Suite NG provides the canonical next-generation C++ transceiver control workbench, high-throughput IQ streamer, FFT spectrum viewer and OEM RF pass/fail verification suite for LimeSDR platforms, plus SoapySDR and GNU Radio integration. Source inspection only; no physical RF tests or builds were independently executed. [Canonical repository](#source-code).

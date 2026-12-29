---
name: "SDR++"
aliases: ["SDRPlusPlus"]
description: "Cross-platform modular C++ software-defined radio receiver for tuning and controlling over 25 SDR frontends, streaming and recording wideband I/Q captures, and inspecting live or saved FFT spectra and waterfalls with demodulation plugins. Displayed RF power levels are uncalibrated without external reference calibration."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
access: "GPL-3.0 C++ application built with CMake, FFTW3, Volk and GLFW/ImGui (rolling nightly builds rather than versioned releases since 1.0.4); live RF capture requires supported SDR hardware and host libraries, while file_source replays saved I/Q recordings offline."
addedAt: "2026-12-29"
reviewedAt: "2026-12-29"
sources:
  - id: code
    title: "Canonical SDR++ repository"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus"
    purpose: code
  - id: activity
    title: "Fix duplicate RFNM dual-transport device entry"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus/commit/cd06c7d19214b6c5250d9d46c21d5294f8d89fa0"
  - id: librfnm-update
    title: "Update RFNM source module to librfnm 2.0"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus/commit/6058306abce93a2b9c4344422b6d3f3897a6031d"
  - id: usrp-clock-fix
    title: "Fix USRP B-series device sampling rate handling"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus/commit/809b7213a20aa3f03f393292a5522f7ed85c3b3f"
  - id: dsp-squelch-dragonlabs
    title: "DSP chain fix, new squelch system and Dragon Labs source module"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus/commit/2bf3faebae41c629c7456fdd2fc8195161bbe540"
  - id: readme
    title: "SDR++ README and supported hardware overview"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus/blob/cd06c7d19214b6c5250d9d46c21d5294f8d89fa0/readme.md"
  - id: license
    title: "GPL-3.0 license text"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus/blob/cd06c7d19214b6c5250d9d46c21d5294f8d89fa0/license"
  - id: cmake-build
    title: "CMake build configuration and module matrix"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus/blob/cd06c7d19214b6c5250d9d46c21d5294f8d89fa0/CMakeLists.txt"
  - id: core-engine
    title: "SDR++ core engine and module manager"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus/blob/cd06c7d19214b6c5250d9d46c21d5294f8d89fa0/core/src/core.cpp"
  - id: waterfall-widget
    title: "Live and replay FFT spectrum and waterfall widget"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus/blob/cd06c7d19214b6c5250d9d46c21d5294f8d89fa0/core/src/gui/widgets/waterfall.cpp"
  - id: recorder-module
    title: "Baseband I/Q and audio recorder module"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus/blob/cd06c7d19214b6c5250d9d46c21d5294f8d89fa0/misc_modules/recorder/src/main.cpp"
  - id: usrp-source
    title: "USRP hardware source module"
    url: "https://github.com/AlexandreRouma/SDRPlusPlus/blob/cd06c7d19214b6c5250d9d46c21d5294f8d89fa0/source_modules/usrp_source/src/main.cpp"
---

### Scope and limits

SDR++ provides conventional Control, Acquisition and Analysis for benchtop RF spectrum monitoring and wideband I/Q capture across more than 25 SDR frontends. Control covers center-frequency tuning, sample-rate, clock, antenna and gain configuration per hardware source module; Acquisition covers live wideband I/Q streaming and baseband recording (`recorder`); Analysis covers real-time and offline (`file_source`) FFT spectrum and waterfall inspection alongside modular demodulators and decoders. Displayed RF power levels are uncalibrated relative readings without external reference calibration, and the project does not provide automated RF test sequencing or pass/fail compliance verification. [README](#source-readme) · [License](#source-license).

### Implementation

The GPL-3.0 C++ application uses CMake, FFTW3, Volk and GLFW/ImGui with a plugin architecture loading source, decoder, sink and utility modules from `core/src/core.cpp`. Key modules include the interactive FFT/waterfall display (`core/src/gui/widgets/waterfall.cpp`), baseband/audio recording (`misc_modules/recorder/src/main.cpp`) and hardware drivers such as `source_modules/usrp_source/src/main.cpp`. [CMake build](#source-cmake-build) · [Core engine](#source-core-engine) · [Waterfall widget](#source-waterfall-widget) · [Recorder module](#source-recorder-module) · [USRP source](#source-usrp-source).

### Maintenance evidence

First-parent history on `master` carries ongoing rolling development (distributed via nightly builds rather than versioned releases since `1.0.4`): March 22, 2026 updates the DSP chain, squelch subsystem and Dragon Labs source module, November 18, 2026 fixes USRP B-series clock and sampling-rate handling, December 14, 2026 migrates the RFNM source module to `librfnm` 2.0, and December 15, 2026 fixes duplicate RFNM dual-transport device enumeration. All dates are UTC committer dates. [DSP and squelch update](#source-dsp-squelch-dragonlabs) · [USRP sample-rate fix](#source-usrp-clock-fix) · [librfnm 2.0 update](#source-librfnm-update) · [RFNM duplicate-entry fix](#source-activity).

### Development provenance

Review of the inspected 2026 commits and repository metadata found no verified credited AI code contribution; no AI-ASSISTED provenance label is applied, and all runtime AI stage flags remain false. [Canonical repository](#source-code) · [RFNM duplicate-entry fix](#source-activity).

### Selection boundary

SDR++ complements lower-level SDR driver libraries such as SoapySDR, UHD, HackRF and LimeSuiteNG by providing a standalone desktop receiver, wideband I/Q recorder and live/offline FFT waterfall inspection GUI across heterogeneous frontends. Hardware names in source modules denote compatible SDR devices rather than a Golden Company relation. Review covered public source code and commit history only; no SDR hardware or RF measurement accuracy was independently tested. [Canonical repository](#source-code) · [Waterfall widget](#source-waterfall-widget).

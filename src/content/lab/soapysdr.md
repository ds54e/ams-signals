---
name: "SoapySDR"
aliases: []
description: "Vendor- and platform-neutral C/C++ library and language bindings for configuring SDR and RF transceiver hardware and streaming live IQ samples across heterogeneous backends. Its SoapySDRUtil CLI probes hardware modules and runs repeatable streaming rate tests; physical RF operation requires separate driver plugins and compatible hardware."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  test:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited on the C API IQ-balance mode dispatch fix in DeviceC.cpp, its recording-driver regression test, and Python stream-buffer validation fixes retained on master."
  sources:
    - ai-device-c-fix
    - device-c-retained
    - device-c-tests-retained
  reviewedAt: '2026-12-28'
access: "BSL-1.0 public source; physical RF control and streaming require compatible SDR hardware and its corresponding SoapySDR driver plugin."
addedAt: '2026-12-28'
reviewedAt: '2026-12-28'
sources:
  - id: website
    title: "Official SoapySDR documentation wiki"
    url: "https://github.com/pothosware/SoapySDR/wiki"
    purpose: official
  - id: code
    title: "Canonical SoapySDR repository"
    url: "https://github.com/pothosware/SoapySDR"
    purpose: code
  - id: activity
    title: "Validate Python stream buffers against configured stream parameters"
    url: "https://github.com/pothosware/SoapySDR/commit/6aa26a2a0edb2ebf212ae5b92cae1a76fd8ae2fd"
  - id: freethreaded-python
    title: "Support free-threaded Python in SWIG bindings"
    url: "https://github.com/pothosware/SoapySDR/commit/cf0c0eb5279aa202d5b3a48aee423294b10244eb"
  - id: ai-device-c-fix
    title: "Claude-credited C API IQ-balance dispatch fix and wrapper tests"
    url: "https://github.com/pothosware/SoapySDR/commit/1401559c50bad85d42d0afc2ea79752519fad083"
  - id: device-api
    title: "Device configuration and IQ stream API header"
    url: "https://github.com/pothosware/SoapySDR/blob/756886fdae059444f26b9ac03a166af402a61df0/include/SoapySDR/Device.hpp"
  - id: device-c-retained
    title: "Retained C wrapper implementation with IQ-balance dispatch fix"
    url: "https://github.com/pothosware/SoapySDR/blob/756886fdae059444f26b9ac03a166af402a61df0/lib/DeviceC.cpp"
  - id: device-c-tests-retained
    title: "Retained C wrapper regression test suite"
    url: "https://github.com/pothosware/SoapySDR/blob/756886fdae059444f26b9ac03a166af402a61df0/tests/TestDeviceCWrappers.cpp"
  - id: python-bindings
    title: "Python SWIG stream and device bindings"
    url: "https://github.com/pothosware/SoapySDR/blob/756886fdae059444f26b9ac03a166af402a61df0/swig/python/SoapySDR.in.i"
  - id: rate-test
    title: "Command-line streaming throughput and overflow test"
    url: "https://github.com/pothosware/SoapySDR/blob/756886fdae059444f26b9ac03a166af402a61df0/apps/SoapyRateTest.cpp"
  - id: util-cli
    title: "Hardware discovery, probe and rate-test CLI"
    url: "https://github.com/pothosware/SoapySDR/blob/756886fdae059444f26b9ac03a166af402a61df0/apps/SoapySDRUtil.cpp"
  - id: license
    title: "Boost Software License 1.0 text"
    url: "https://github.com/pothosware/SoapySDR/blob/756886fdae059444f26b9ac03a166af402a61df0/LICENSE_1_0.txt"
---

### Scope and limits

SoapySDR provides conventional Control, Acquisition and Test across pluggable SDR driver modules. Control covers uniform frequency, gain, bandwidth, antenna, clock, calibration-mode, register, GPIO and sensor configuration; Acquisition covers live IQ sample stream setup and timestamped read/write streaming; Test covers repeatable module probing and streaming throughput verification through `SoapySDRUtil`. The core library does not bundle hardware drivers, RF calibration fixtures or offline spectral analysis, and actual RF fidelity and sustained throughput depend on the attached hardware and driver plugin. [Documentation wiki](#source-website) · [Device API](#source-device-api) · [License](#source-license).

### Implementation

The C++ and C device interfaces expose tuning, gain, clock and stream lifecycle operations (`setupStream`, `activateStream`, `readStream`, `writeStream`) with SWIG Python bindings and LuaJIT/C# wrappers. `SoapySDRUtil` probes loaded modules and executes configurable RX/TX streaming rate tests that report pass or fail outcomes through process exit status. [Device API](#source-device-api) · [Python bindings](#source-python-bindings) · [Util CLI](#source-util-cli) · [Rate test](#source-rate-test).

### Maintenance evidence

First-parent history on `master` includes separate substantive changes across 2026: the October 26, 2026 commit adds free-threaded Python support in the SWIG build and bindings, and the December 23, 2026 commit adds buffer count, contiguity, writability and byte-size checks to Python `readStream` and `writeStream` calls alongside same-day C API, timing, LuaJIT and rate-test exit-code fixes. All dates are UTC committer dates. [Free-threaded Python support](#source-freethreaded-python) · [Stream buffer validation](#source-activity).

### Development provenance

First-parent commit `1401559c50bad85d42d0afc2ea79752519fad083` on December 23, 2026 carries an explicit `Co-Authored-By` trailer crediting Claude Opus 5.5, alongside the same-day stream-buffer validation commit. The credited diff fixes `SoapySDRDevice_setIQBalanceMode` dispatch in `lib/DeviceC.cpp` and adds the C wrapper regression suite in `tests/TestDeviceCWrappers.cpp`, both retained at the reviewed `master` head. This supports AI-ASSISTED for those retained fixes without attributing unrelated historical code to AI; all runtime AI stage flags remain false. [Credited C API fix](#source-ai-device-c-fix) · [Retained C wrapper](#source-device-c-retained) · [Retained wrapper tests](#source-device-c-tests-retained).

### Selection boundary

SoapySDR complements device-specific RF stacks such as UHD, HackRF, LimeSuiteNG and libiio by providing the vendor-neutral SDR configuration, streaming and cross-driver rate-test layer. No listed source names a canonical Golden Company as developer or maintainer. Review covered source code and history only; no physical SDR hardware or driver plugin was independently tested. [Canonical repository](#source-code) · [Util CLI](#source-util-cli).

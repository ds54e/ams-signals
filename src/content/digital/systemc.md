---
name: SystemC
description: Accellera's reference IEEE 1666 C++ class library for discrete-event hardware simulation, RTL and TLM-2.0 transaction-level modeling, fixed-width hardware data types, and VCD or WIF waveform tracing. Users compile and link C++ models and testbenches against the library rather than running an RTL synthesizer or Verilog simulator.
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: GPT-5.5 and GitHub Copilot are credited for replacing nonstandard MSVC ostream opfx/osfx hooks with standard std::ostream::sentry handling in 64-bit integer stream insertion operators; the merged change remains retained in sc_int64_io.cpp.
  sources:
    - msvc-sentry-commit
    - msvc-sentry-merge
    - sc-int64-io
  reviewedAt: '2026-12-29'
access: Apache-2.0 C++17 class library built with CMake or Autotools; compiles and links into user-provided C++ simulation executables.
addedAt: '2026-12-29'
reviewedAt: '2026-12-29'
relations:
  - company: stmicroelectronics
    kind: organization-named-in-source
    source: releasenotes
sources:
  - id: official
    title: Official Accellera SystemC overview
    url: https://systemc.org/overview/systemc/
    purpose: official
  - id: code
    title: Canonical Accellera SystemC repository
    url: https://github.com/accellera-official/systemc
    purpose: code
  - id: activity
    title: October 20 sign-extension fix for sc_signed and sc_unsigned concatenations
    url: https://github.com/accellera-official/systemc/commit/97854d65db14c0fe74db45fb018592451617a519
  - id: thread-headers-fix
    title: January 19 standard thread header compatibility merge
    url: https://github.com/accellera-official/systemc/commit/98bb919a09acdd791ca90719256332e78aaac9a8
  - id: fft-handshake-fix
    title: August 25 FFT example handshake fix merge
    url: https://github.com/accellera-official/systemc/commit/a005834402afff7c69fd5e93c5b3ec28daa16e17
  - id: releasenotes
    title: SystemC 3.0.3 release notes
    url: https://github.com/accellera-official/systemc/blob/f43db02fb59b2fae122dcb94f6378c043fcd7122/RELEASENOTES.md
  - id: cmake-build
    title: CMake build definition at reviewed HEAD
    url: https://github.com/accellera-official/systemc/blob/f43db02fb59b2fae122dcb94f6378c043fcd7122/CMakeLists.txt
  - id: license
    title: Apache-2.0 license text
    url: https://github.com/accellera-official/systemc/blob/f43db02fb59b2fae122dcb94f6378c043fcd7122/LICENSE
  - id: simcontext
    title: SystemC discrete-event simulation kernel context implementation
    url: https://github.com/accellera-official/systemc/blob/f43db02fb59b2fae122dcb94f6378c043fcd7122/src/sysc/kernel/sc_simcontext.cpp
  - id: tlm-interfaces
    title: TLM-2.0 forward and backward transport interface definitions
    url: https://github.com/accellera-official/systemc/blob/f43db02fb59b2fae122dcb94f6378c043fcd7122/src/tlm_core/tlm_2/tlm_2_interfaces/tlm_fw_bw_ifs.h
  - id: vcd-trace
    title: VCD waveform tracing backend implementation
    url: https://github.com/accellera-official/systemc/blob/f43db02fb59b2fae122dcb94f6378c043fcd7122/src/sysc/tracing/sc_vcd_trace.cpp
  - id: msvc-sentry-commit
    title: Credited MSVC std::ostream::sentry compatibility commit
    url: https://github.com/accellera-official/systemc/commit/3570c374f3c98e060d6267183ccb8de51aab5129
  - id: msvc-sentry-merge
    title: First-parent merge integrating MSVC std::ostream::sentry fix
    url: https://github.com/accellera-official/systemc/commit/db4f5ad68b42c0d66761e64622cd2c476f5843c1
  - id: sc-int64-io
    title: Retained 64-bit integer stream insertion sentry handling in sc_int64_io.cpp
    url: https://github.com/accellera-official/systemc/blob/f43db02fb59b2fae122dcb94f6378c043fcd7122/src/sysc/datatypes/int/sc_int64_io.cpp#L160-L185
---

### Scope and limits

Verification covers conventional discrete-event hardware simulation, RTL and TLM-2.0 transaction-level modeling, bit-accurate integer and fixed-point data types, and VCD/WIF waveform tracing in C++. No runtime AI capability is present. SystemC is a C++17 class library linked into user-provided executables rather than a standalone Verilog/SystemVerilog simulator or RTL synthesizer. The SystemC 3.0.3 release notes attribute authorship to Laurent Maillet-Contoz at STMicroelectronics alongside Andrew C. Goodrich, grounding the `organization-named-in-source` relation. [Canonical repository](#source-code) · [Project overview](#source-official) · [Release notes](#source-releasenotes).

### Implementation

The core simulation kernel (`sc_simcontext.cpp`) implements event scheduling, delta-cycle evaluation, module hierarchy and process execution, paired with TLM-2.0 transport interfaces (`tlm_fw_bw_ifs.h`), VCD waveform tracing (`sc_vcd_trace.cpp`) and CMake/Autotools build infrastructure under Apache-2.0. Users compile C++ models and testbenches against the installed library headers and archives. [Simulation kernel](#source-simcontext) · [TLM-2.0 interfaces](#source-tlm-interfaces) · [VCD tracing](#source-vcd-trace) · [CMake build](#source-cmake-build) · [License](#source-license).

### Maintenance evidence

Canonical default-branch history shows sustained technical maintenance across separate periods in 2026. On January 19, 2026, PR #757 updated standard C++ thread header includes. On August 25, 2026, PR #767 fixed handshake handling in the FFT example. On October 20, 2026 UTC, first-parent merge PR #772 (`97854d65db14c0fe74db45fb018592451617a519`) fixed sign extension on `sc_signed` and `sc_unsigned` concatenations with a regression test, establishing the reviewed meaningful checkpoint. [Thread header merge](#source-thread-headers-fix) · [FFT handshake fix](#source-fft-handshake-fix) · [Sign-extension merge](#source-activity).

### Development provenance

Commit `3570c374f3c98e060d6267183ccb8de51aab5129` credits `Submitted by GPT-5.5.` with a `Co-authored-by: Copilot` trailer and was integrated onto the default branch via first-parent merge `db4f5ad68b42c0d66761e64622cd2c476f5843c1` on August 25, 2026. Its executable diff replaces removed nonstandard MSVC `opfx`/`osfx` stream hooks with standard `std::ostream::sentry` handling in `src/sysc/datatypes/int/sc_int64_io.cpp`, which remains retained at reviewed HEAD `f43db02fb59b2fae122dcb94f6378c043fcd7122`. This supports AI-ASSISTED provenance without setting a runtime AI stage flag. [Credited commit](#source-msvc-sentry-commit) · [Canonical merge](#source-msvc-sentry-merge) · [Retained implementation](#source-sc-int64-io).

### Selection boundary

SystemC is Accellera's canonical IEEE 1666 C++ modeling and discrete-event simulation reference implementation, distinct from Verilog/SystemVerilog simulators (`verilator`, `iverilog`, `xezim`) and Python verification frameworks (`cocotb`). Static inspection verified the kernel, TLM-2.0 interfaces, tracing backend, release notes and maintenance commits without locally compiling or running the upstream regression suite. [Canonical repository](#source-code) · [Sign-extension fix](#source-activity).

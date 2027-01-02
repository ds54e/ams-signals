---
name: Project Trellis
description: Open-source Lattice ECP5 and MachXO2/3 FPGA physical device and routing database library (libtrellis) with bitstream packing and unpacking (ecppack, ecpunpack) plus PLL and BRAM configuration utilities. Complete RTL-to-bitstream flows pair Project Trellis with external synthesis and place-and-route tools such as Yosys and nextpnr-ecp5.
scope:
  layout:
    ai: false
access: ISC-licensed C++14 and Python tools with a database submodule; full RTL-to-bitstream flows pair Project Trellis with external Yosys and nextpnr-ecp5, programming uses external OpenOCD or openFPGALoader, and regenerating fuzz databases requires Lattice Diamond.
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
sources:
  - id: official
    title: Official Project Trellis documentation
    url: https://prjtrellis.readthedocs.io
    purpose: official
  - id: code
    title: Canonical Project Trellis repository
    url: https://github.com/YosysHQ/prjtrellis
    purpose: code
  - id: activity
    title: December 9 Merge PR #276 fixing missing PIO BELs for MachXO3/3D 9600
    url: https://github.com/YosysHQ/prjtrellis/commit/2b85dc46e8a2fee99b267fca49b2b617f1e6df5f
  - id: ecp5-extref-fix
    title: October 12 Merge PR #272 fixing ECP5-85K EXTREF routing database
    url: https://github.com/YosysHQ/prjtrellis/commit/c459f2c500bc22e10c8c635b97e383d08959a2b2
  - id: wasm-build-fix
    title: August 9 Merge PR #267 fixing WebAssembly build configuration
    url: https://github.com/YosysHQ/prjtrellis/commit/3afe7b52b30f4b4417ee98f03016767a502006e3
  - id: readme
    title: Project README at reviewed HEAD
    url: https://github.com/YosysHQ/prjtrellis/blob/8e1feb3a8f8740962c409f85dc2e90bc2b178306/README.md
  - id: license
    title: ISC license text
    url: https://github.com/YosysHQ/prjtrellis/blob/8e1feb3a8f8740962c409f85dc2e90bc2b178306/COPYING
  - id: ecppack
    title: ECP5 bitstream packer implementation
    url: https://github.com/YosysHQ/prjtrellis/blob/8e1feb3a8f8740962c409f85dc2e90bc2b178306/libtrellis/tools/ecppack.cpp
  - id: ecpunpack
    title: ECP5 bitstream unpacker implementation
    url: https://github.com/YosysHQ/prjtrellis/blob/8e1feb3a8f8740962c409f85dc2e90bc2b178306/libtrellis/tools/ecpunpack.cpp
  - id: ecppll
    title: ECP5 PLL configuration utility implementation
    url: https://github.com/YosysHQ/prjtrellis/blob/8e1feb3a8f8740962c409f85dc2e90bc2b178306/libtrellis/tools/ecppll.cpp
  - id: chip
    title: libtrellis chip model and PIO BEL handling
    url: https://github.com/YosysHQ/prjtrellis/blob/8e1feb3a8f8740962c409f85dc2e90bc2b178306/libtrellis/src/Chip.cpp
---

### Scope and limits

Layout covers conventional Lattice ECP5 (and MachXO2/3) physical device and routing databases (`libtrellis`), text-to-binary bitstream packing and unpacking (`ecppack`, `ecpunpack`), and PLL/BRAM configuration utilities (`ecppll`, `ecpbram`). No runtime AI capability is present. Project Trellis does not perform RTL synthesis, place-and-route or hardware JTAG programming itself; full RTL-to-bitstream flows pair it with external Yosys and `nextpnr-ecp5`, device programming uses external tools such as OpenOCD or `openFPGALoader`, and regenerating reverse-engineered fuzz databases from scratch requires Lattice Diamond. [Canonical repository](#source-code) · [Documentation](#source-official) · [README](#source-readme).

### Implementation

The C++14 `libtrellis` library models Lattice ECP5 and MachXO2/3 tile grids, routing arcs and BELs (`libtrellis/src/Chip.cpp`) backed by a companion database submodule, with CLI tools implementing bitstream packing (`ecppack.cpp`), bitstream decoding (`ecpunpack.cpp`) and PLL parameter calculation (`ecppll.cpp`), all distributed under the ISC license. Python bindings and fuzzing scripts complement the C++ core consumed by `nextpnr-ecp5`. [Chip model](#source-chip) · [ecppack](#source-ecppack) · [ecpunpack](#source-ecpunpack) · [ecppll](#source-ecppll) · [License](#source-license).

### Maintenance evidence

Canonical `master` first-parent history shows continued maintenance across late 2026. On August 9, 2026 UTC, PR #267 (`3afe7b52b30f4b4417ee98f03016767a502006e3`) repaired the WebAssembly build. On October 12, 2026 UTC, PR #272 (`c459f2c500bc22e10c8c635b97e383d08959a2b2`) fixed ECP5-85K EXTREF database handling. On December 9, 2026 UTC, first-parent merge PR #276 (`2b85dc46e8a2fee99b267fca49b2b617f1e6df5f`) fixed missing PIO BELs for MachXO3/3D 9600 in `libtrellis/src/Chip.cpp`, establishing the reviewed meaningful checkpoint ahead of the December 14 database-submodule bump (`8e1feb3a8f8740962c409f85dc2e90bc2b178306`). [WASM build fix](#source-wasm-build-fix) · [ECP5-85K EXTREF fix](#source-ecp5-extref-fix) · [MachXO3/3D PIO BEL fix](#source-activity).

### Development provenance

No AI-credited executable code commits or actor attribution trailers were identified in the reviewed repository history, so no AI-ASSISTED provenance label is applied. [Canonical repository](#source-code).

### Selection boundary

Project Trellis supplies the dedicated Lattice ECP5 and MachXO2/3 physical database and bitstream assembly layer complementary to synthesis (`yosys`) and place-and-route (`nextpnr`), alongside sibling FPGA bitstream toolchains such as `icestorm`. Static inspection verified the C++ tools, chip model and recent first-parent commits without locally regenerating fuzz databases or programming FPGA hardware. [Canonical repository](#source-code) · [MachXO3/3D PIO BEL fix](#source-activity).

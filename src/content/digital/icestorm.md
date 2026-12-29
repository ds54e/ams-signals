---
name: Project IceStorm
description: Open-source Lattice iCE40 FPGA physical device database and bitstream toolchain providing chip databases (icebox), bitstream packing and unpacking (icepack), static timing analysis (icetime), and PLL, BRAM and programmer utilities. Complete RTL-to-bitstream flows pair IceStorm with external synthesis and place-and-route tools such as Yosys and nextpnr-ice40.
scope:
  layout:
    ai: false
access: ISC-licensed C++ and Python tools; full RTL-to-bitstream flows pair IceStorm with external Yosys and nextpnr-ice40, and regenerating fuzz databases from scratch requires Lattice iCEcube2.
addedAt: '2026-12-29'
reviewedAt: '2026-12-29'
sources:
  - id: official
    title: Official Project IceStorm documentation
    url: https://prjicestorm.readthedocs.io
    purpose: official
  - id: code
    title: Canonical Project IceStorm repository
    url: https://github.com/YosysHQ/icestorm
    purpose: code
  - id: activity
    title: December 13 icebox_chipdb.py global-clock PIO sentinel fix for nextpnr
    url: https://github.com/YosysHQ/icestorm/commit/d9526279e3eacd12ff9168976ef0a384061902ab
  - id: release-1-2
    title: Project IceStorm v1.2 release
    url: https://github.com/YosysHQ/icestorm/releases/tag/v1.2
  - id: up5k-dsp-arcs
    title: December 11 UP5K DSP routing arc database update
    url: https://github.com/YosysHQ/icestorm/commit/9da72db04c269614fab6616cd45a7160ef971be4
  - id: icepack-spi-freq
    title: November 2 icepack Master SPI frequency option support
    url: https://github.com/YosysHQ/icestorm/commit/00da9c3e6ceff056248e3451dd6fd3210d6ceec9
  - id: license
    title: ISC license text
    url: https://github.com/YosysHQ/icestorm/blob/3e2956fe3bb7d216d3e796a3ad5e8e122b7ae1a7/COPYING
  - id: readme
    title: Project README at reviewed HEAD
    url: https://github.com/YosysHQ/icestorm/blob/3e2956fe3bb7d216d3e796a3ad5e8e122b7ae1a7/README
  - id: icepack
    title: Bitstream packer and unpacker implementation
    url: https://github.com/YosysHQ/icestorm/blob/3e2956fe3bb7d216d3e796a3ad5e8e122b7ae1a7/icepack/icepack.cc
  - id: icetime
    title: Static timing analyzer implementation
    url: https://github.com/YosysHQ/icestorm/blob/3e2956fe3bb7d216d3e796a3ad5e8e122b7ae1a7/icetime/icetime.cc
  - id: icebox-chipdb
    title: iCE40 chip database generator for place-and-route
    url: https://github.com/YosysHQ/icestorm/blob/3e2956fe3bb7d216d3e796a3ad5e8e122b7ae1a7/icebox/icebox_chipdb.py
  - id: icepll
    title: iCE40 PLL configuration calculator
    url: https://github.com/YosysHQ/icestorm/blob/3e2956fe3bb7d216d3e796a3ad5e8e122b7ae1a7/icepll/icepll.cc
---

### Scope and limits

Layout covers conventional Lattice iCE40 physical device databases (`icebox`), ASCII-to-binary bitstream packing and unpacking (`icepack`), backend static timing analysis (`icetime`), and PLL, BRAM and hardware programming utilities. No runtime AI capability is present. Project IceStorm does not perform RTL logic synthesis or place-and-route itself; full RTL-to-bitstream flows pair it with external tools such as Yosys and `nextpnr-ice40`, and regenerating the reverse-engineered fuzz databases from scratch requires Lattice iCEcube2. [Canonical repository](#source-code) · [Documentation](#source-official) · [README](#source-readme).

### Implementation

C++ utilities implement bitstream encoding/decoding (`icepack/icepack.cc`), static timing estimation over routed iCE40 designs (`icetime/icetime.cc`) and PLL divider calculation (`icepll/icepll.cc`), while Python tooling under `icebox/` (`icebox_chipdb.py`) builds the physical routing and tile chip databases consumed by `nextpnr-ice40`, all distributed under the ISC license. [icepack](#source-icepack) · [icetime](#source-icetime) · [icebox_chipdb](#source-icebox-chipdb) · [icepll](#source-icepll) · [License](#source-license).

### Maintenance evidence

Canonical default-branch history shows active physical-database and bitstream-tool maintenance across late 2026. On November 2, 2026, commit `00da9c3e6ceff056248e3451dd6fd3210d6ceec9` added Master SPI frequency options to `icepack`. On December 11, 2026, commit `9da72db04c269614fab6616cd45a7160ef971be4` updated UP5K DSP routing arcs. On December 13, 2026 UTC, first-parent commit `d9526279e3eacd12ff9168976ef0a384061902ab` fixed the `icebox_chipdb.py` global-clock PIO sentinel for `nextpnr` ahead of the `v1.2` release published the same day, establishing the reviewed meaningful checkpoint. [Master SPI options](#source-icepack-spi-freq) · [UP5K DSP arcs](#source-up5k-dsp-arcs) · [Global-clock PIO fix](#source-activity) · [Release v1.2](#source-release-1-2).

### Development provenance

No AI-credited executable code commits or actor attribution trailers were identified in the reviewed repository history, so no AI-ASSISTED provenance label is applied. [Canonical repository](#source-code).

### Selection boundary

Project IceStorm supplies the dedicated iCE40 bitstream assembly, chip-database and static timing backend layer complementary to synthesis (`yosys`) and place-and-route (`nextpnr`), alongside sibling FPGA bitstream databases for other device families. Static inspection verified the core C++ tools, chipdb scripts, release tag and recent commits without executing hardware programming or iCEcube2 database fuzzing locally. [Canonical repository](#source-code) · [Global-clock PIO fix](#source-activity).

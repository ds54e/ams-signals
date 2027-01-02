---
name: Project Oxide
description: Open-source Rust physical device and routing database library (libprjoxide) with bitstream encoding, decoding and compression (prjoxide) plus BBA and FPGA interchange export for 28 nm Lattice Nexus FPGAs including LIFCL, Certus-NX and CertusPro-NX. Complete RTL-to-bitstream flows pair Project Oxide with external Yosys synthesis and nextpnr-nexus place-and-route.
scope:
  layout:
    ai: false
access: ISC-licensed Rust Cargo workspace (libprjoxide) with database submodule; full RTL-to-bitstream flows pair Project Oxide with external Yosys and nextpnr-nexus, hardware programming uses external ecpprog or openFPGALoader, and regenerating fuzz databases requires Lattice Radiant.
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
sources:
  - id: official
    title: Official Project Oxide HTML documentation
    url: https://gatecat.github.io/prjoxide-html/
    purpose: official
  - id: code
    title: Canonical Project Oxide repository
    url: https://github.com/gatecat/prjoxide
    purpose: code
  - id: activity
    title: July 19 Fix DDRDLL bel name in bels.rs
    url: https://github.com/gatecat/prjoxide/commit/ea3fe12094dec200afcecdf9ed3306f82e6e3eb2
  - id: dqsbuf-ddrdll-bels
    title: July 19 Add DQSBUF and DDRDLL BEL definitions
    url: https://github.com/gatecat/prjoxide/commit/832a00c6c92b189eb2ae0277ff855fcd3df5ca9c
  - id: bitstream-compression
    title: February 9 Add bitstream compression option in bitstream.rs
    url: https://github.com/gatecat/prjoxide/commit/38230456c5fe0d89859d976d505a56aae3013259
  - id: readme
    title: Project README at reviewed HEAD
    url: https://github.com/gatecat/prjoxide/blob/ea3fe12094dec200afcecdf9ed3306f82e6e3eb2/README.md
  - id: license
    title: ISC license text
    url: https://github.com/gatecat/prjoxide/blob/ea3fe12094dec200afcecdf9ed3306f82e6e3eb2/COPYING
  - id: cli
    title: prjoxide command-line interface implementation
    url: https://github.com/gatecat/prjoxide/blob/ea3fe12094dec200afcecdf9ed3306f82e6e3eb2/libprjoxide/prjoxide/src/bin/prjoxide.rs
  - id: bitstream
    title: Nexus bitstream encoding, decoding and compression implementation
    url: https://github.com/gatecat/prjoxide/blob/ea3fe12094dec200afcecdf9ed3306f82e6e3eb2/libprjoxide/prjoxide/src/bitstream.rs
  - id: bels
    title: Nexus BEL definitions including DQSBUF and DDRDLL
    url: https://github.com/gatecat/prjoxide/blob/ea3fe12094dec200afcecdf9ed3306f82e6e3eb2/libprjoxide/prjoxide/src/bels.rs
  - id: database
    title: Physical device and routing database loader
    url: https://github.com/gatecat/prjoxide/blob/ea3fe12094dec200afcecdf9ed3306f82e6e3eb2/libprjoxide/prjoxide/src/database.rs
---

### Scope and limits

Layout covers conventional physical device and routing database handling (`libprjoxide`), Nexus bitstream encoding, decoding and compression (`prjoxide`), and BBA and FPGA interchange device-data export for 28 nm Lattice Nexus FPGAs (LIFCL, Certus-NX and CertusPro-NX). No runtime AI capability is present. Project Oxide does not perform RTL synthesis, place-and-route or hardware JTAG programming itself; full RTL-to-bitstream flows pair it with external Yosys and `nextpnr-nexus`, programming uses external tools such as `ecpprog` or `openFPGALoader`, and regenerating reverse-engineered fuzz databases requires Lattice Radiant. [Canonical repository](#source-code) · [HTML documentation](#source-official) · [README](#source-readme).

### Implementation

The ISC-licensed Rust Cargo workspace (`libprjoxide`) loads the companion Nexus device database submodule (`database.rs`), defines tile BEL models (`bels.rs`), and implements Nexus bitstream packing, unpacking and compression (`bitstream.rs`) exposed through the `prjoxide` CLI (`prjoxide.rs`) alongside BBA export consumed by `nextpnr-nexus` and partial FPGA interchange output. [CLI](#source-cli) · [Bitstream implementation](#source-bitstream) · [BEL definitions](#source-bels) · [Database loader](#source-database) · [License](#source-license).

### Maintenance evidence

Canonical `master` first-parent history shows substantive maintenance across 2026. On February 9, 2026 UTC, commit `38230456c5fe0d89859d976d505a56aae3013259` added an option to compress generated Nexus bitstreams in `bitstream.rs`. On July 19, 2026 UTC, commit `832a00c6c92b189eb2ae0277ff855fcd3df5ca9c` added `DQSBUF` and `DDRDLL` BEL definitions, immediately followed by `ea3fe12094dec200afcecdf9ed3306f82e6e3eb2` fixing the `DDRDLL` BEL name in `bels.rs`, establishing the reviewed meaningful checkpoint. [Bitstream compression](#source-bitstream-compression) · [DQSBUF and DDRDLL BELs](#source-dqsbuf-ddrdll-bels) · [DDRDLL BEL name fix](#source-activity).

### Development provenance

No AI-credited executable code commits or actor attribution trailers were identified in the reviewed repository history, so no AI-ASSISTED provenance label is applied. [Canonical repository](#source-code).

### Selection boundary

Project Oxide supplies the dedicated 28 nm Lattice Nexus physical database and bitstream assembly layer complementary to synthesis (`yosys`) and place-and-route (`nextpnr`), parallel to sibling FPGA bitstream toolchains such as `prjtrellis` and `icestorm`. Static inspection verified the Rust workspace implementation and 2026 commits without locally regenerating fuzz databases or programming FPGA hardware. [Canonical repository](#source-code) · [DDRDLL BEL name fix](#source-activity).

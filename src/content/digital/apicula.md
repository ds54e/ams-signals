---
name: "Project Apicula"
aliases:
  - "Apicula"
  - "Apycula"
description: "Reverse-engineered physical device databases, timing-model parsers and bitstream packing and unpacking tools for Gowin FPGAs. It converts routed nextpnr netlists into device bitstreams and reconstructs netlists from bitstreams, with reverse-engineered coverage varying across GW1N, GW2A and GW5A families."
scope:
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is co-credited for fixing LVDS bank VCCIO and IO_TYPE fuse packing, escalating fuzzer mismatch detection and fixing an HCLK branch NameError in gowin_pack.py. The canonical master head retains these changes."
  sources:
    - activity
    - development-lvds-fuse-fix
    - development-gowin-pack-retained
  reviewedAt: '2026-12-25'
access: "Public Python source and prebuilt chip databases under the MIT license. Rebuilding device databases from scratch requires proprietary Gowin EDA software; synthesis and place-and-route use external Yosys and nextpnr tools."
addedAt: '2026-12-25'
reviewedAt: '2026-12-25'
sources:
  - id: code
    title: "Canonical Project Apicula repository"
    url: "https://github.com/YosysHQ/apicula"
    purpose: code
  - id: activity
    title: "December 2026 Claude Opus 5.5 co-authored HCLK fuse NameError fix in gowin_pack"
    url: "https://github.com/YosysHQ/apicula/commit/2b32dffbbb0cb0d88b0b3f5e62e5e819d1f0889a"
  - id: development-lvds-fuse-fix
    title: "December 2026 Claude Opus 5.5 co-authored LVDS bank fuse packing and fuzzer checks"
    url: "https://github.com/YosysHQ/apicula/commit/81d10fd55f1c5ecfb676b599c55a05e92c3971c6"
  - id: development-gowin-pack-retained
    title: "Retained HCLK fuse fix in gowin_pack implementation"
    url: "https://github.com/YosysHQ/apicula/blob/2b32dffbbb0cb0d88b0b3f5e62e5e819d1f0889a/apycula/gowin_pack.py#L1271-L1277"
  - id: maintenance-hclk-pip-fuses
    title: "June 2026 pre-GW5A HCLK PIP fuse packing fix"
    url: "https://github.com/YosysHQ/apicula/commit/4d5e1ea35a0b9414493711959467b34f8dac632e"
  - id: cli-entrypoints
    title: "Package setup and CLI entry points for packing, unpacking and PLL helpers"
    url: "https://github.com/YosysHQ/apicula/blob/2b32dffbbb0cb0d88b0b3f5e62e5e819d1f0889a/setup.py"
  - id: bitstream-packer
    title: "Routed netlist to Gowin FPGA bitstream packer"
    url: "https://github.com/YosysHQ/apicula/blob/2b32dffbbb0cb0d88b0b3f5e62e5e819d1f0889a/apycula/gowin_pack.py"
  - id: bitstream-unpacker
    title: "Gowin bitstream unpacker and netlist reconstructor"
    url: "https://github.com/YosysHQ/apicula/blob/2b32dffbbb0cb0d88b0b3f5e62e5e819d1f0889a/apycula/gowin_unpack.py"
  - id: chip-database
    title: "Physical Gowin device, routing and bank database module"
    url: "https://github.com/YosysHQ/apicula/blob/2b32dffbbb0cb0d88b0b3f5e62e5e819d1f0889a/apycula/chipdb.py"
  - id: timing-model-parser
    title: "Gowin device timing-model parser"
    url: "https://github.com/YosysHQ/apicula/blob/2b32dffbbb0cb0d88b0b3f5e62e5e819d1f0889a/apycula/tm_parser.py"
---

### Scope and limits

Layout covers physical Gowin FPGA device and routing databases, timing-model parsing, bitstream packing from routed `nextpnr` netlists and bitstream unpacking/reconstruction. The narrow `gowin_pll` primitive helper does not establish a general RTL Design stage, and logic synthesis and placement/routing remain external (`Yosys` and `nextpnr`). Reverse-engineered device, I/O standard and timing-model coverage varies by family across GW1N, GW1NR, GW1NS, GW2A and GW5A parts, and regenerating chip databases from vendor data requires proprietary Gowin EDA software. Runtime operation is purely deterministic (`ai: false`). [Canonical repository](#source-code) · [CLI entry points](#source-cli-entrypoints).

### Implementation

The Python package exposes `gowin_pack`, `gowin_unpack` and `gowin_pll` CLI tools backed by physical device/routing databases (`chipdb.py`) and a timing-model parser (`tm_parser.py`). `gowin_pack` translates routed `nextpnr` JSON netlists into Gowin FPGA fuse bitstreams, while `gowin_unpack` decodes bitstreams back into inspectable netlists and primitive configurations. [CLI entry points](#source-cli-entrypoints) · [Bitstream packer](#source-bitstream-packer) · [Bitstream unpacker](#source-bitstream-unpacker) · [Chip database](#source-chip-database) · [Timing-model parser](#source-timing-model-parser).

### Maintenance evidence

Canonical `master` history shows active monthly maintenance across all twelve months of 2026. In June 2026, a packing repair prevented pre-GW5A devices from applying GW5A HCLK wire-fuse logic across duplicated single-cell HCLK PIP numbers. In December 2026, updates corrected LVDS bank `VCCIO` and `IO_TYPE` fuse packing across GW1N, GW2A and GW5A devices, escalated fuzzer mismatch checks, and landed the latest reviewed meaningful commit on December 22 at 15:27:14 UTC repairing an undefined-variable `NameError` (`sec` to `src`) in `get_inter_hclk_fuses`. [June HCLK PIP fix](#source-maintenance-hclk-pip-fuses) · [December LVDS fuse fix](#source-development-lvds-fuse-fix) · [December HCLK NameError fix](#source-activity).

### Development provenance

First-parent `master` commits on December 18 and December 22, 2026 include explicit collaborative-work disclosures and `Co-Authored-By: Claude Opus 5.5` trailers. The credited diffs fix LVDS bank `VCCIO`/`IO_TYPE` fuse packing and fuzzer mismatch detection, and repair the `HCLK_TO_IHCLK` branch variable error in `apycula/gowin_pack.py`. Inspection of the canonical `master` head confirms the retained executable fix. This supports `AI-ASSISTED` development provenance without attributing runtime AI behavior to the toolchain. [December 18 LVDS fuse fix](#source-development-lvds-fuse-fix) · [December 22 HCLK fix](#source-activity) · [Retained implementation](#source-development-gowin-pack-retained).

### Selection boundary

Project Apicula fills a distinct FPGA backend role from `nextpnr`: `nextpnr` performs timing-driven packing, placement and routing, whereas Apicula supplies the reverse-engineered Gowin device/timing databases and bitstream packing/unpacking layer. Source code and git diffs were inspected statically without running hardware bitstreams or Gowin vendor regeneration flows locally. [Canonical repository](#source-code) · [Bitstream packer](#source-bitstream-packer).

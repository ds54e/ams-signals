---
name: GmIdW
description: Pure-Python MOSFET characterization and lookup-table sizing toolkit supporting gm/Id, Id/W and gm/W queries over SPICE raw files from ngspice, Xyce, ESPice and VACASK. Includes a Lua-configured Schemify plugin and optional SPRack/ngspice PDK sweep generation; operating-point definitions and derived capacitance or fT values differ across simulator backends.
scope:
  design:
    ai: false
  simulation:
    ai: false
access: Public pure-Python source (standard library only, Python >=3.10) with Nix flake support; the plugin requires Schemify, while characterization requires supported PDK models, SPRack and a simulator such as ngspice.
addedAt: '2026-11-16'
reviewedAt: '2027-01-02'
sources:
- id: code
  title: Canonical public implementation
  url: https://github.com/Scouren/GmIdW
  purpose: code
- id: readme
  title: Reviewed pure-Python workflow, sizing flows and access boundaries
  url: https://github.com/Scouren/GmIdW/blob/f74000ebe11d9b8268a59905e3664c0026b76660/README.md
- id: activity
  title: Lua-configured Schemify plugin declarations and Python plugin bridge
  url: https://github.com/Scouren/GmIdW/commit/810c014b9d04e35893fb9312c5933231f680aa17
- id: implementation
  title: Release 0.3.0 unified gmid.point sizing query and vdsat lookup-table support
  url: https://github.com/Scouren/GmIdW/commit/ce5ec8a2c25d7ab41c450e84264122f931a350b0
- id: retained
  title: Retained pure-Python lookup-table and sizing query implementation
  url: https://github.com/Scouren/GmIdW/blob/f74000ebe11d9b8268a59905e3664c0026b76660/python/lut.py
- id: schemify-plugin
  title: Retained Schemify plugin Python entry point
  url: https://github.com/Scouren/GmIdW/blob/f74000ebe11d9b8268a59905e3664c0026b76660/schemify/src/plugin.py
---

### Implementation

Following a rewrite onto rewritten `main`, GmIdW is now a pure-Python standard-library package (Python >=3.10, replacing the earlier Rust/WASM and C++ core `src/lut.rs` with `python/lut.py`). It reads and writes `.glut` lookup tables, parses SPICE raw files written by ngspice, Xyce, ESPice and VACASK, and optionally characterizes PDK devices via SPRack and ngspice. Version 0.3.0 (`ce5ec8a2c25d7ab41c450e84264122f931a350b0`) unifies `gm/Id`, `Id/W` (`jd`) and `gm/W` sizing queries through `lut.point()` / `lut.w()` and records `vdsat` in newly generated tables, while `schemify/` exposes the lookup, sizing and characterization tools as a Lua-configured Schemify plugin (`schemify/src/plugin.py`). [Workflow](#source-readme) · [Release 0.3.0 commit](#source-implementation) · [Retained Python LUT](#source-retained) · [Schemify plugin](#source-schemify-plugin).

### Scope and limits

Lookup-table inversion and MOSFET sizing support conventional Design, while PDK sweep orchestration and raw-file characterization support conventional Simulation; neither stage uses runtime AI. Canonical default-branch history was checked on the rewritten `main` lineage: the latest reviewed meaningful first-parent checkpoint is `810c014b9d04e35893fb9312c5933231f680aa17` (2026-12-28T18:35:24Z), migrating the Schemify plugin descriptor to Lua and updating `schemify/src/plugin.py` ahead of the December 30 documentation/icon layout commit `f74000ebe11d9b8268a59905e3664c0026b76660`. Code and fixtures were inspected without executing upstream simulator runs or reproducing numerical accuracy. [Latest meaningful checkpoint](#source-activity) · [Workflow](#source-readme).

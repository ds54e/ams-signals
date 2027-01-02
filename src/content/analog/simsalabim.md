---
name: SIMsalabim
aliases: []
description: "1D semiconductor drift-diffusion TCAD suite combining SimSS steady-state JV simulation with ZimT transient, optoelectronic and impedance modeling, including mobile ions, trap-assisted recombination and 1D optical transfer-matrix generation for diodes, LEDs, solar cells and organic or perovskite devices. Modeling is limited to one-dimensional device physics rather than multi-dimensional TCAD or SPICE circuit simulation."
scope:
  simulation:
    ai: false
access: "GPL-3.0 Free Pascal source with precompiled 64-bit Linux and Windows binaries and a parameter-file Updater tool; builds natively with Free Pascal Compiler (fpc)."
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
relations: []
sources:
  - id: code
    title: Canonical SIMsalabim Free Pascal repository
    url: https://github.com/kostergroup/SIMsalabim
    purpose: code
  - id: official
    title: Official SIMsalabim online manual
    url: http://simsalabim-online.com/manual/
    purpose: official
  - id: activity
    title: Version 5.37 fixIons handling in Solve_Poisson across SimSS, ZimT and DDRoutines
    url: https://github.com/kostergroup/SIMsalabim/commit/cb60f4de75ac3945d47f48a10339b19840ada8c3
  - id: maintenance-v536
    title: Version 5.36 ZimT tracking improvements and error-handling fixes
    url: https://github.com/kostergroup/SIMsalabim/commit/d48e0e78cb2be8462363fb93f639c8081009dc33
  - id: maintenance-v532
    title: Version 5.32 solver and parameter update
    url: https://github.com/kostergroup/SIMsalabim/commit/510272c84fe1f0ab767e7284e52934ec48de16d0
  - id: license
    title: GNU General Public License v3 text (COPYING.txt)
    url: https://github.com/kostergroup/SIMsalabim/blob/cb60f4de75ac3945d47f48a10339b19840ada8c3/COPYING.txt
  - id: simss-impl
    title: SimSS steady-state 1D drift-diffusion simulator entry point
    url: https://github.com/kostergroup/SIMsalabim/blob/cb60f4de75ac3945d47f48a10339b19840ada8c3/SimSS/simss.pas
  - id: zimt-impl
    title: ZimT transient, optoelectronic and impedance simulator entry point
    url: https://github.com/kostergroup/SIMsalabim/blob/cb60f4de75ac3945d47f48a10339b19840ada8c3/ZimT/zimt.pas
  - id: ddroutines
    title: Shared Poisson and drift-diffusion solver routines
    url: https://github.com/kostergroup/SIMsalabim/blob/cb60f4de75ac3945d47f48a10339b19840ada8c3/Units/DDRoutines.pas
  - id: transfer-matrix
    title: 1D optical transfer-matrix generation module
    url: https://github.com/kostergroup/SIMsalabim/blob/cb60f4de75ac3945d47f48a10339b19840ada8c3/Units/TransferMatrix.pas
  - id: changelog
    title: Version changelog through v5.37
    url: https://github.com/kostergroup/SIMsalabim/blob/cb60f4de75ac3945d47f48a10339b19840ada8c3/Docs/change_log.txt
---

### Scope and limits

Simulation covers deterministic one-dimensional semiconductor device TCAD solving coupled Poisson and drift-diffusion equations for electrons, holes, dopants, mobile ions and trapped carriers across steady-state current-voltage sweeps (`SimSS`) and transient, optoelectronic or impedance-spectroscopy protocols (`ZimT`), coupled with 1D optical transfer-matrix generation. Runtime AI is false; Design and Layout are absent because SIMsalabim models 1D multilayer device stacks rather than circuit topologies, schematics or physical IC layouts. [SimSS](#source-simss-impl) · [ZimT](#source-zimt-impl) · [Drift-diffusion routines](#source-ddroutines) · [Transfer matrix](#source-transfer-matrix).

Device modeling is strictly one-dimensional and does not replace 2D/3D TCAD or multi-device SPICE circuit simulation. Input parameter schemas evolve across minor releases, so older parameter files require the bundled `Updater` utility; the online manual is served over plain HTTP (`simsalabim-online.com` does not serve HTTPS on port 443). Static source review did not compile the Free Pascal sources or execute device test cases. [Official manual](#source-official) · [GPL-3.0 license](#source-license) · [Changelog](#source-changelog).

### Implementation

The codebase is written in Free Pascal (`fpc`) with two front-end programs (`SimSS/simss.pas` and `ZimT/zimt.pas`) sharing core numerical units under `Units/`, including self-consistent Poisson/continuity solvers (`Units/DDRoutines.pas`) and multilayer optical field and generation-profile calculation (`Units/TransferMatrix.pas`). Precompiled 64-bit Linux and Windows executables ship alongside source code and a parameter-file `Updater` tool. [SimSS](#source-simss-impl) · [ZimT](#source-zimt-impl) · [Drift-diffusion routines](#source-ddroutines) · [Transfer matrix](#source-transfer-matrix).

### Maintenance evidence

First-parent `master` history shows steady academic-group maintenance across 2026 version updates documented in `Docs/change_log.txt`. Reviewed checkpoints include `510272c84fe1f0ab767e7284e52934ec48de16d0` (2026-04-21T09:51:36Z, version 5.32), `d48e0e78cb2be8462363fb93f639c8081009dc33` (2026-06-26T10:49:01Z, version 5.36 improving `ZimT` state tracking and exception handling), and the latest reviewed meaningful first-parent checkpoint `cb60f4de75ac3945d47f48a10339b19840ada8c3` (2026-10-21T11:07:12Z, version 5.37 restoring `fixIons` handling via an `UpdateIons` guard in `Solve_Poisson` across `SimSS`, `ZimT` and `DDRoutines.pas`). [Latest meaningful checkpoint](#source-activity) · [v5.36 update](#source-maintenance-v536) · [v5.32 update](#source-maintenance-v532) · [Changelog](#source-changelog).

### Development provenance

No qualifying credited AI code contribution was verified in the reviewed repository history, so no AI-development provenance label is assigned. This absence does not assert exclusively human authoring. [Canonical repository](#source-code) · [Latest meaningful checkpoint](#source-activity).

### Selection boundary

SIMsalabim adds a maintained, standalone open-source 1D drift-diffusion and optoelectronic TCAD suite (`SimSS`/`ZimT`) covering diodes, LEDs, solar cells and organic/perovskite devices with mobile-ion physics distinct from compact-model SPICE simulators and 2D/3D general FEM TCAD engines. One-dimensional physical scope and parameter-format migration boundaries are recorded explicitly. Static source review only; no `fpc` builds or device simulations were executed. [Canonical repository](#source-code) · [Latest meaningful checkpoint](#source-activity).

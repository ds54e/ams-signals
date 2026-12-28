---
name: Xnec2c
aliases: []
description: Multi-threaded C and GTK3 Method-of-Moments (NEC2) RF antenna simulator and interactive optimizer for radiation patterns, impedance, VSWR, Smith charts and Touchstone S-parameters. Built-in Particle Swarm and Nelder-Mead Simplex engines tune NEC2 geometry and symbolic expressions against RF fitness targets; models wire and patch decks rather than IC mask layouts.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Maintainer commits on master carry explicit claude-opus-5-5 attribution trailers on executable C bug fixes, including batch OpenGL-to-Cairo widget teardown in src/quit.c and math-library configuration notice handling in src/mathlib.c. Both fixes remain untouched through the reviewed master head.
  sources:
    - activity
    - development-teardown-fix
    - mathlib-source
  reviewedAt: '2026-12-28'
access: GPL-3.0 C/GTK3 desktop and batch application (with legacy NEC2-derived C modules carrying GPL-2.0-or-later notices). Requires Linux/UNIX GTK3, OpenGL, BLAS/LAPACK and GSL dependencies.
addedAt: '2026-12-28'
reviewedAt: '2026-12-28'
relations: []
sources:
  - id: code
    title: Canonical Xnec2c implementation
    url: https://github.com/KJ7LNW/xnec2c
    purpose: code
  - id: website
    title: Official Xnec2c website and documentation
    url: https://www.xnec2c.org/
    purpose: official
  - id: activity
    title: Math-library batch configuration notice fix with Claude trailer
    url: https://github.com/KJ7LNW/xnec2c/commit/e5f67eec9fefa5ad617d95e1011ff6220ed6e578
  - id: development-teardown-fix
    title: Claude-credited batch OpenGL-to-Cairo teardown fix
    url: https://github.com/KJ7LNW/xnec2c/commit/fb5f1bd7362a543dce2f0fa72f2dc0b63f7fc0d4
  - id: midyear-conditioning
    title: Solver conditioning panel and goal-eligible measurement gating
    url: https://github.com/KJ7LNW/xnec2c/commit/d0226797b3a4bd3805f1ce9da1229777e463c75d
  - id: earlier-field-refactor
    title: Per-frequency-step electromagnetic field storage refactor
    url: https://github.com/KJ7LNW/xnec2c/commit/0548b9225a8e0c9e80ea623cbc81318ce352d842
  - id: mom-calculations
    title: Core NEC2 Method-of-Moments calculation engine
    url: https://github.com/KJ7LNW/xnec2c/blob/f7615fc81ccabf1d5fdc1c4e2f2f0981e64b8f22/src/calculations.c
  - id: sommerfeld-ground
    title: Sommerfeld-Norton ground integral solver
    url: https://github.com/KJ7LNW/xnec2c/blob/f7615fc81ccabf1d5fdc1c4e2f2f0981e64b8f22/src/somnec.c
  - id: touchstone-export
    title: Touchstone S-parameter output writer
    url: https://github.com/KJ7LNW/xnec2c/blob/f7615fc81ccabf1d5fdc1c4e2f2f0981e64b8f22/src/touchstone.c
  - id: optimizer-core
    title: Interactive multi-algorithm RF antenna optimizer
    url: https://github.com/KJ7LNW/xnec2c/blob/f7615fc81ccabf1d5fdc1c4e2f2f0981e64b8f22/src/optimizers/optimizer.c
  - id: particleswarm-optimizer
    title: Particle Swarm Optimization engine for NEC2 decks
    url: https://github.com/KJ7LNW/xnec2c/blob/f7615fc81ccabf1d5fdc1c4e2f2f0981e64b8f22/src/optimizers/particleswarm.c
  - id: geom-editor
    title: Interactive NEC2 antenna geometry editor
    url: https://github.com/KJ7LNW/xnec2c/blob/f7615fc81ccabf1d5fdc1c4e2f2f0981e64b8f22/src/geom_edit.c
  - id: mathlib-source
    title: Retained math-library configuration handling at reviewed head
    url: https://github.com/KJ7LNW/xnec2c/blob/f7615fc81ccabf1d5fdc1c4e2f2f0981e64b8f22/src/mathlib.c
---

### Scope and limits

Design covers interactive NEC2 antenna geometry, command and symbolic-expression editing alongside a built-in multi-algorithm optimizer (Particle Swarm Optimization and Nelder-Mead Simplex) tuning gain, VSWR, input impedance and front-to-back targets. Simulation covers multi-threaded C Method-of-Moments (NEC2) solving of wire and surface currents, Sommerfeld-Norton ground integrals, lumped/network loads, near/far-field radiation patterns, Smith-chart impedance loci and Touchstone S-parameter export. All Method-of-Moments solvers, optimizers and interactive plots are conventional C algorithms; repository developer notes do not establish runtime AI. [Geometry editor](#source-geom-editor) · [Optimizer core](#source-optimizer-core) · [MoM calculations](#source-mom-calculations) · [Touchstone export](#source-touchstone-export).

Xnec2c models thin-wire and surface-patch NEC2 decks rather than planar IC GDSII/PDK layouts and requires Linux/UNIX GTK3, OpenGL, BLAS/LAPACK and GSL build dependencies. Static source review did not compile the application or verify solver accuracy and optimizer convergence. [Official website](#source-website) · [Sommerfeld ground](#source-sommerfeld-ground).

### Implementation

The C and GTK3 codebase combines a multi-threaded NEC2 Method-of-Moments engine (`src/calculations.c`, `src/somnec.c` and matrix/radiation/network modules) with frequency-sweep plotting, Smith-chart graphing and Touchstone export (`src/touchstone.c`). Built-in interactive geometry/command editors (`src/geom_edit.c`) pair with an integrated optimization subsystem (`src/optimizers/optimizer.c`, `src/optimizers/particleswarm.c` and Simplex/NEC2 evaluators) that drives repeated EM evaluations directly from symbolic deck parameters. [MoM calculations](#source-mom-calculations) · [Optimizer core](#source-optimizer-core) · [Particle swarm](#source-particleswarm-optimizer) · [Geometry editor](#source-geom-editor).

### Maintenance evidence

First-parent `master` history spans twelve active months across December 2025 through November 2026 with continuous core EM, optimizer and diagnostics engineering (note that later December pushes reside on non-default feature branches rather than `master`). The March 31, 2026 checkpoint (`0548b9225a8e0c9e80ea623cbc81318ce352d842`) refactors per-frequency-step electromagnetic field storage, and the August 23, 2026 checkpoint (`d0226797b3a4bd3805f1ce9da1229777e463c75d`) adds a solver conditioning panel and goal-eligible measurement gating. The latest reviewed meaningful `master` checkpoint is `e5f67eec9fefa5ad617d95e1011ff6220ed6e578` (2026-11-25T23:26:53Z), fixing duplicate batch math-library configuration notices across `src/mathlib.c`, `src/mathlib.h` and `src/rc_config.c`, chosen ahead of the November 26 PO-catalog tooling update at `master` head `f7615fc81ccabf1d5fdc1c4e2f2f0981e64b8f22`. [Earlier field refactor](#source-earlier-field-refactor) · [Conditioning panel](#source-midyear-conditioning) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

Maintainer commits on `master` include explicit `ai: claude-opus-5-5(xhigh)` session trailers across executable C fixes retained untouched through `master` head `f7615fc81ccabf1d5fdc1c4e2f2f0981e64b8f22`. Verified retained examples include `fb5f1bd7362a543dce2f0fa72f2dc0b63f7fc0d4` (2026-11-25T22:59:39Z), repairing freed-widget teardown in `src/quit.c` and `src/callback_func.c` during batch OpenGL-to-Cairo fallback, and `e5f67eec9fefa5ad617d95e1011ff6220ed6e578` (2026-11-25T23:26:53Z) in `src/mathlib.c`. These retained executable contributions support `AI-ASSISTED` independently of conventional runtime Design and Simulation. [Mathlib fix](#source-activity) · [Teardown fix](#source-development-teardown-fix) · [Retained mathlib source](#source-mathlib-source).

### Selection boundary

Xnec2c provides a mature, actively maintained C/GTK3 Method-of-Moments (NEC2) wire-and-patch electromagnetic simulator and built-in antenna optimizer, filling a distinct integral-equation solver niche alongside the catalog's FDTD, finite-element and circuit-level RF tools. Static source review only; no numerical or optimization benchmarks were rerun. [Canonical implementation](#source-code) · [Official website](#source-website).

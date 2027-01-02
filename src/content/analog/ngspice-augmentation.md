---
name: ngspice-augmentation
aliases:
  - ngspice_augmentation
description: "Fork of ngspice adding native Tian .stb loop-stability analysis, shooting-Newton .pss with Krylov acceleration, saltation and free-running Floquet multipliers, time-domain periodic small-signal .pac/.pstb/.pxf/.pnoise, and implicit .tranenv envelope following for switching circuits. It also fixes upstream device and frontend defects, with builds and verification currently limited to Linux."
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Commit 93f5bac64821 (2026-10-23) is co-authored with Claude Opus 5.5 and implements the implicit .tranenv envelope-following engine and solver hooks, retained in src/spicelib/analysis/pssenv.c at the reviewed main head.
  sources:
    - development-tranenv
    - tranenv-retained
  reviewedAt: '2027-01-02'
access: "Mixed upstream ngspice licensing (Modified BSD core, LGPL-2.0 KLU/tclspice, MPL-2.0 OSDI, MIT sparse, public-domain XSPICE; BSD-3-Clause companion test suite); prebuilt Linux x86-64 binaries or Autotools/CMake source builds, tested on Linux only."
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
relations: []
sources:
  - id: code
    title: Canonical ngspice-augmentation source repository
    url: https://github.com/sawmacharles/ngspice_augmentation-src
    purpose: code
  - id: activity
    title: BSIM4 4.5–4.7 .pnoise solver=td support and unknown output net refusal (s179)
    url: https://github.com/sawmacharles/ngspice_augmentation-src/commit/4c3642cf5d7412b9893521d1c0646a5d83cbd107
  - id: release-s179
    title: ngspice-augmentation s179 release and Linux x86-64 binary archive
    url: https://github.com/sawmacharles/ngspice_augmentation-src/releases/tag/s179
  - id: earlier-floquet
    title: Rewritten Floquet multiplier eigensolver for .pss stability checks
    url: https://github.com/sawmacharles/ngspice_augmentation-src/commit/080c759eed0073456b332951b90ed76c7694d9ac
  - id: readme
    title: Fork overview, upstream base boundary and added analyses at s179
    url: https://github.com/sawmacharles/ngspice_augmentation-src/blob/c7663eae55804251d6cfb50e5f880e30439724ab/README.md
  - id: stb-impl
    title: Native Tian two-injection .stb loop-stability implementation
    url: https://github.com/sawmacharles/ngspice_augmentation-src/blob/c7663eae55804251d6cfb50e5f880e30439724ab/src/spicelib/analysis/stban.c
  - id: pss-impl
    title: Shooting-Newton .pss solver with Krylov, saltation and Floquet support
    url: https://github.com/sawmacharles/ngspice_augmentation-src/blob/c7663eae55804251d6cfb50e5f880e30439724ab/src/spicelib/analysis/pssshoot.c
  - id: pac-impl
    title: Time-domain periodic small-signal .pac/.pstb/.pxf/.pnoise solver
    url: https://github.com/sawmacharles/ngspice_augmentation-src/blob/c7663eae55804251d6cfb50e5f880e30439724ab/src/spicelib/analysis/pacshoot.c
  - id: development-tranenv
    title: Claude Opus 5.5 co-authored implicit .tranenv envelope-following commit
    url: https://github.com/sawmacharles/ngspice_augmentation-src/commit/93f5bac648216f238c91a4a935cd5e6238f377c4
  - id: tranenv-retained
    title: Retained implicit .tranenv envelope-following implementation at s179
    url: https://github.com/sawmacharles/ngspice_augmentation-src/blob/c7663eae55804251d6cfb50e5f880e30439724ab/src/spicelib/analysis/pssenv.c
  - id: tests-repo
    title: Companion BSD-3-Clause ngspice-augmentation verification test suite
    url: https://github.com/sawmacharles/ngspice_augmentation-tests/blob/02bfea3c6044b0627b63d5bcdd78be75c1cf0d39/README.md
---

### Scope and limits

Simulation covers deterministic SPICE circuit simulation extending ngspice with native Tian `.stb` loop-stability analysis, shooting-Newton `.pss` (including Krylov acceleration, saltation matrices for switching discontinuities and free-running Floquet multipliers), time-domain periodic small-signal analyses (`.pac`, `.pstb`, `.pxf`, `.pnoise`) and implicit `.tranenv` envelope following for multi-thousand-period switching transients. Runtime AI is false; Design and Layout are absent because the fork provides circuit-level numerical analysis rather than schematic editing, sizing synthesis or physical layout tools. [Overview](#source-readme) · [Loop stability](#source-stb-impl) · [Shooting PSS](#source-pss-impl) · [Periodic small-signal](#source-pac-impl).

Prebuilt binaries target Linux x86-64 only, and builds and regression testing are conducted on Linux; Windows and macOS ports are not verified. The fork preserves mixed upstream ngspice licensing across subsystems (Modified BSD core, LGPL-2.0 KLU/tclspice, MPL-2.0 OSDI, MIT sparse, public-domain XSPICE), while the companion verification suite is licensed separately under BSD-3-Clause. Static source review did not build the binaries or rerun any `.stb`, `.pss`, `.pnoise` or `.tranenv` test decks. [Overview](#source-readme) · [s179 release](#source-release-s179) · [Companion tests](#source-tests-repo).

### Implementation

C analysis modules under `src/spicelib/analysis/` integrate directly into ngspice's parser, device matrix stampers and transient engine: `stban.c` computes Tian loop gain around a spliced probe source, `pssshoot.c` drives shooting-Newton periodic steady-state solves and Floquet stability eigenvalues, `pacshoot.c` evaluates time-domain periodic transfer, loop-gain and noise responses (including BSIM4 4.5–4.7 devices in `.pnoise solver=td`), and `pssenv.c` implements chord-Newton multi-period `.tranenv` jumps with finite-difference monodromy caching. [Loop stability](#source-stb-impl) · [Shooting PSS](#source-pss-impl) · [Periodic small-signal](#source-pac-impl) · [Envelope following](#source-tranenv-retained).

### Maintenance evidence

Fork development begins atop upstream ngspice `pre-master-48` commit `aaba50ba3f49` (2026-09-27), with later upstream commits through `47eb8ad02` (2026-11-21) cherry-picked unchanged; all pre-2026-09-27 history in the repository is inherited upstream ngspice history rather than independent fork activity. Within fork history, `080c759eed0073456b332951b90ed76c7694d9ac` (2026-12-23T02:24:25Z) rewrites the Floquet multiplier eigenvalue routine for `.pss`, and the latest reviewed meaningful first-parent checkpoint is `4c3642cf5d7412b9893521d1c0646a5d83cbd107` (2027-01-02T01:27:30Z), which enables BSIM4 4.5–4.7 in `.pnoise solver=td` (repairing BSIM4 4.5 `tnoimod=1` noise loss) and refuses unknown output nets in `.pnoise`/`.pxf`. The subsequent `main` tip `c7663eae55804251d6cfb50e5f880e30439724ab` (2027-01-02T01:35:08Z) is a docs-only `README`/`CHANGES-FORK` update for release tag `s179` (published 2027-01-02T02:17:36Z) and is excluded as the meaningful activity checkpoint. [Latest meaningful checkpoint](#source-activity) · [s179 release](#source-release-s179) · [Floquet eigensolver commit](#source-earlier-floquet) · [Overview](#source-readme).

### Development provenance

First-parent commit `93f5bac648216f238c91a4a935cd5e6238f377c4` (2026-10-23T12:22:55Z) carries an explicit `Co-Authored-By: Claude Opus 5.5` trailer and implements the `.tranenv` implicit envelope-following engine and solver hooks across `dctran.c`, `pssshoot.c`, `dcpss.c`, `psssetp.c`, `inp2dot.c` and `pssenv.c`. The retained executable implementation in `src/spicelib/analysis/pssenv.c` at `s179` establishes `AI-ASSISTED` independently of conventional runtime Simulation, without attributing unrelated fork or upstream ngspice code to AI. [Credited .tranenv commit](#source-development-tranenv) · [Retained pssenv.c](#source-tranenv-retained).

### Selection boundary

ngspice-augmentation is a substantial, actively released fork adding native `.stb`, shooting `.pss`/Floquet, periodic small-signal and `.tranenv` analyses plus silent-wrong-answer fixes missing from upstream ngspice. The pre-2026-09-27 upstream history boundary, Linux-only testing scope and docs-only `s179` HEAD tip are recorded explicitly. Static source review only; no upstream or companion test-suite simulations were independently executed. [Canonical repository](#source-code) · [Latest meaningful checkpoint](#source-activity) · [Companion tests](#source-tests-repo).

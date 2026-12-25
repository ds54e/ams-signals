---
name: "Glasgow"
aliases:
  - "Glasgow Interface Explorer"
description: "Programmable digital interface for board bring-up and hardware access, with public board designs and FPGA/host applets for driving and capturing supported interfaces. A hardware self-test applet checks I/O paths, voltage readback and USB loopback and reports failures."
scope:
  design:
    ai: false
  control:
    ai: false
  acquisition:
    ai: false
  test:
    ai: false
access: "Public hardware and software; see the project for component-specific terms."
addedAt: '2026-11-24'
reviewedAt: '2026-12-25'
sources:
  - id: website
    title: "Project documentation"
    url: "https://glasgow-embedded.org/"
    purpose: official
  - id: code
    title: "Canonical project source on Codeberg"
    url: "https://codeberg.org/GlasgowEmbedded/glasgow"
    purpose: code
  - id: legacy-github
    title: "Archived legacy GitHub repository redirecting to Codeberg"
    url: "https://github.com/GlasgowEmbedded/glasgow"
  - id: activity
    title: "Earlier reviewed implementation or test change"
    url: "https://github.com/GlasgowEmbedded/glasgow/commit/208f01f21e1d0fa71b52965910592a3ab6363cc7"
  - id: board-designs
    title: "Published hardware designs and revisions"
    url: "https://github.com/GlasgowEmbedded/glasgow/tree/aca0361b770297ab606442bf972c230fd2176711/hardware/boards"
  - id: hardware-selftest
    title: "Executable I/O, voltage and USB hardware diagnostics"
    url: "https://github.com/GlasgowEmbedded/glasgow/blob/aca0361b770297ab606442bf972c230fd2176711/software/glasgow/applet/internal/selftest/__init__.py"
  - id: maintenance-codeberg-20261223
    title: "December Nix firmware deployment update on Codeberg"
    url: "https://codeberg.org/GlasgowEmbedded/glasgow/commit/3da142a99757c4cf800ba78a8f5bee54b2aec72b"
  - id: fx2-uv-race-fix
    title: "December FX2 supply undervoltage detector race-condition fix"
    url: "https://codeberg.org/GlasgowEmbedded/glasgow/commit/b7056fd5d5db812dcb26d409b611742820b80c04"
---

### Scope and limits

Observe the board and applet voltage and timing limits. Protocol bring-up is not a substitute for high-bandwidth analog waveform acquisition, and repository activity does not establish hardware accuracy or an independent system validation. Hardware self-test modes have explicit wiring and board-revision requirements. [Project documentation](#source-website) · [Hardware self-test](#source-hardware-selftest).

### Implementation

Published schematics and board layouts establish Design, while FPGA and host applets drive and capture digital protocols for Control and Acquisition. The hardware self-test applet drives and measures physical I/O paths, checks voltage readback tolerances and USB loopback and raises failed-test results, establishing Test independently of ordinary software unit tests. All reviewed stages are deterministic. [Board designs](#source-board-designs) · [Hardware self-test](#source-hardware-selftest).

### Maintenance evidence

In December 2026 the maintainers archived the [legacy GitHub repository](#source-legacy-github) with a permanent redirect and moved canonical development to [Codeberg](#source-code) with unbroken linear main-branch history and Forgejo Actions CI. Substantive December changes include fixing an FX2 firmware undervoltage-detector race condition when turning off supply rails on December 21, build-cache and toolchain hashing updates on December 22, and switching firmware deployment to Nix on December 23 UTC, which serves as the latest meaningful checkpoint ahead of a later documentation-only head commit. Dates use UTC commit history. [Nix firmware deployment](#source-maintenance-codeberg-20261223) · [FX2 undervoltage fix](#source-fx2-uv-race-fix) · [Earlier checkpoint](#source-activity).

### Development provenance

No qualifying credited AI code contribution was verified in the reviewed maintenance sources. Absence of an AI-ASSISTED label does not assert exclusively human development, and all functional stages remain conventional. [Canonical Codeberg source](#source-code) · [Nix firmware deployment](#source-maintenance-codeberg-20261223).

### Selection boundary

Glasgow remains a single canonical Lab listing following its migration from GitHub to Codeberg; historical GitHub links are retained for provenance without double-counting repository history across hosts. No hardware boards, firmware builds or self-test runs were independently executed for this review. [Canonical Codeberg source](#source-code) · [Legacy GitHub repository](#source-legacy-github).

---
name: "NanoVNA-D"
aliases: []
description: "Firmware for NanoVNA-H and NanoVNA-H4 handheld vector network analyzers, covering sweep control, measured S11/S21 acquisition, calibration correction and time-domain analysis. Its Lab scope is Control, Acquisition and Analysis only, with no Design coverage; operation requires compatible hardware and calibration standards, and the repository does not establish editable PCB or manufacturing designs."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
access: "Principal firmware source is GPL-3.0-or-later, with bundled components retaining their own terms; requires compatible NanoVNA-H/H4 hardware, calibration standards and fixtures; source builds use ARM cross-tools and firmware flashing tools."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: code
    title: "Canonical NanoVNA-D firmware repository"
    url: "https://github.com/DiSlord/NanoVNA-D"
    purpose: code
  - id: readme
    title: "NanoVNA-H/H4 firmware identity, build and flashing instructions"
    url: "https://github.com/DiSlord/NanoVNA-D/blob/794c04b9aabf7113cefd97616056a249b2112138/README.md"
  - id: activity
    title: "Improve Si5351 PLL and multisynth coefficient precision"
    url: "https://github.com/DiSlord/NanoVNA-D/commit/b17b56f3afe849f84f5450a95c29fdc526b586ed"
  - id: maintenance-earlier
    title: "Correct stored-trace display after changing measurement point count"
    url: "https://github.com/DiSlord/NanoVNA-D/commit/5adf6e992e6c3e8001ff88dfe97aafc220a95bb3"
  - id: measurement
    title: "Sweep acquisition, calibration correction and time-domain transform implementation"
    url: "https://github.com/DiSlord/NanoVNA-D/blob/794c04b9aabf7113cefd97616056a249b2112138/main.c"
  - id: tree
    title: "Reviewed firmware repository and published artifact inventory"
    url: "https://github.com/DiSlord/NanoVNA-D/tree/794c04b9aabf7113cefd97616056a249b2112138"
  - id: history
    title: "Canonical history through the reviewed master head"
    url: "https://github.com/DiSlord/NanoVNA-D/commits/794c04b9aabf7113cefd97616056a249b2112138/"
---

### Scope and limits

Control covers frequency sweeps and instrument settings; Acquisition covers measured reflection and transmission; Analysis covers calibration-standard collection, error-term correction and time-domain transformation. No Design stage is assigned: the published schematic PDF does not establish editable board or manufacturing sources. Firmware targets and build definitions do not add hardware Design. [Measurement implementation](#source-measurement) · [Reviewed artifacts](#source-tree).

### Implementation

The embedded sweep loop acquires channel measurements, applies channel-specific calibration error terms and optionally transforms frequency-domain data into time-domain traces. These operations are specific to a physical VNA measurement path, with accuracy dependent on compatible hardware, calibration standards, cables and fixtures. The principal source file declares GPL version 3 or later. [Sweep, calibration, transform and license](#source-measurement) · [Build prerequisites](#source-readme).

### Maintenance evidence

March 2, 2026 repairs stored-trace display when the measurement point count changes. June 8, 2026 revises Si5351 PLL/multisynth coefficient calculation and fraction approximation for greater numerical precision. Both are verified first-parent commits on default branch `master`, with dates taken from UTC committer timestamps. These are distinct display-correctness and synthesizer-maintenance changes. [Stored-trace repair](#source-maintenance-earlier) · [Synthesizer activity checkpoint](#source-activity).

### Development provenance

Inspection of the README, recent canonical commit messages and trailers, and available pull-request descriptions found no qualifying credited AI implementation. The development label is omitted; the public evidence reviewed does not establish exclusively human authorship. [README](#source-readme) · [Canonical history](#source-history).

### Selection boundary

NanoVNA-D provides a maintained on-device workflow for NanoVNA-H/H4 hardware, including acquisition, calibration and transformed measurement displays. This measurement-specific implementation belongs in Lab rather than general RF network modeling, and its hardware platform adds a distinct choice alongside other VNA control stacks. [Firmware identity](#source-readme) · [Measurement operations](#source-measurement). Source inspection only; firmware was not flashed and RF accuracy was not independently measured.

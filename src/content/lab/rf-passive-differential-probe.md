---
name: "RF Passive Differential Probe"
aliases: ["rf_differential_probe"]
description: "Publishes KiCad and mechanical designs for passive differential RF probes that access board signals without dedicated test ports. Measurements require an assembled probe and a VNA, spectrum analyzer or oscilloscope with suitable termination and probe-specific correction; the LTCC variant remains experimental."
scope:
  design: { ai: false }
access: "BSD-4-Clause; requires probe fabrication and assembly, compatible RF measurement equipment and probe-specific calibration or correction. Oscilloscope use requires 50-ohm termination; the LTCC variant is experimental."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: code
    title: "Canonical RF Passive Differential Probe designs"
    url: "https://github.com/CGrassin/rf_differential_probe"
    purpose: code
  - id: construction
    title: "Author's construction, characterization and calibration article"
    url: "https://charleslabs.fr/en/project-RF%2BPassive%2BDifferential%2BProbe"
    purpose: official
  - id: activity
    title: "Revise KiCad boards, schematics, component libraries and mechanical files"
    url: "https://github.com/CGrassin/rf_differential_probe/commit/99fc3739cf9f90bd46e2f03b0bb56db6a05e694c"
  - id: maintenance-earlier
    title: "Correct the RF path and silkscreen"
    url: "https://github.com/CGrassin/rf_differential_probe/commit/a3d3c8f561b31dd2d76db83171dcb719443da8a2"
---

### Scope and limits

Design covers the published schematics, PCB layouts and mechanical artifacts. The connected VNA, spectrum analyzer or oscilloscope performs acquisition. Quantitative measurements need correction for the particular probe, and oscilloscope use needs 50-ohm termination. The author's characterization identifies the LTCC variant as experimental. [Construction and operating limits](#source-construction) · [Design artifacts](#source-activity).

### Implementation

The passive assembly couples spring-loaded probe contacts through a resistive input network and transformer to an RF measurement connection. KiCad component libraries, boards and mechanical files support fabrication and assembly under BSD-4-Clause. [Canonical designs](#source-code) · [Manufacturing revision](#source-activity) · [Circuit and construction](#source-construction).

### Maintenance evidence

The 2023 change corrects the RF path and silkscreen. The May 14, 2026 first-parent change on `main` revises manufacturing designs across boards, schematics, component libraries and mechanical files. These separate technical revisions establish follow-up hardware-design maintenance; dates are UTC committer dates. [Earlier corrections](#source-maintenance-earlier) · [Manufacturing revision](#source-activity).

### Development provenance

Review did not establish credited AI contributions to retained executable project code. No AI-development label is assigned. [Canonical repository](#source-code) · [Reviewed revision](#source-activity).

### Selection boundary

The project adds a buildable probing accessory for RF boards lacking dedicated test ports. The published characterization is the author's reported result; this review did not assemble a probe or independently verify its bandwidth, loading or power limits. [Author's characterization](#source-construction) · [Reusable designs](#source-code).

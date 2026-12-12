---
name: "KASLI-DIOT"
aliases: ["Kasli DIOT", "DI/OT Kasli"]
description: "FPGA controller-board design for DI/OT measurement-system backplanes, with published schematics, PCB and manufacturing assets. This listing covers the hardware design; operating a system requires fabricated hardware, compatible peripheral modules and separate ARTIQ firmware/gateware, whose capabilities are not attributed to this repository."
scope:
  design: { ai: false }
access: "CERN-OHL-W-2.0. Editing design sources requires compatible PCB CAD tools; physical use requires fabrication, assembly and a compatible DI/OT system. Instrument operation additionally depends on separately supplied firmware/gateware and peripheral hardware, including the applicable ARTIQ integration."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical KASLI-DIOT schematic, PCB and manufacturing sources"
    url: "https://github.com/sinara-hw/KASLI-DIOT"
    purpose: code
  - id: activity
    title: "Revise clock circuitry, configuration, USB protection and board layout for revision 1.1"
    url: "https://github.com/sinara-hw/KASLI-DIOT/commit/336d41d88c53902da6aa2700fd925d23c26e7399"
  - id: maintenance-earlier
    title: "Correct schematics and board following design review"
    url: "https://github.com/sinara-hw/KASLI-DIOT/commit/c2fd4428442840f27cbf01331f8110945fa3dd38"
  - id: license
    title: "KASLI-DIOT CERN-OHL-W-2.0 license"
    url: "https://github.com/sinara-hw/KASLI-DIOT/blob/main/LICENSE.md"
  - id: changelog
    title: "Hardware revision changelog"
    url: "https://github.com/sinara-hw/KASLI-DIOT/blob/main/CHANGELOG.MD"
---

### Scope and limits

Design covers the published controller-board schematics, PCB and manufacturing assets for a DI/OT backplane. The board's intended use with ARTIQ does not make separately maintained firmware or gateware an implemented operation of this hardware repository; Control and Acquisition are therefore absent. [Hardware sources and integration purpose](#source-code).

### Implementation

The repository supplies physical design sources for the DI/OT version of Kasli. Hardware revision work includes clock-output circuitry, configuration and pull-up details, USB protection and mechanical/PCB layout. Reuse requires compatible design tools and fabrication/assembly, followed by the firmware and peripheral integration appropriate to the system. The hardware sources are licensed under CERN-OHL-W-2.0. [Revision documentation](#source-changelog) · [Revision 1.1 changes](#source-activity) · [License](#source-license).

### Maintenance evidence

The November 11, 2024 first-parent change on `main` implements schematic and board corrections following design review. The November 16, 2026 revision 1.1 change revises circuitry, protection and layout. This is low-cadence technical maintenance across separate design periods, with the latter providing recent substantive activity; dates are UTC committer dates. [Design-review corrections](#source-maintenance-earlier) · [Revision 1.1](#source-activity).

### Development provenance

The reviewed evidence does not establish a credited AI contribution to retained executable project code. No development label is assigned, and the absence of such evidence is not a claim about all private development practices. [Canonical sources](#source-code) · [Reviewed revision](#source-activity).

### Selection boundary

The distinct contribution is a controller-board design for the DI/OT backplane and its physical integration requirements. That board-level purpose differs from Kasli-SoC and EEM carrier projects without inheriting their capabilities or activity. Review covered published design assets and revision evidence, not fabrication, electrical validation or an operating ARTIQ system. [Board purpose](#source-code) · [Revision history](#source-changelog).

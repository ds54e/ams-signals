---
name: "PSU-EXT Hardware"
aliases: ["psu-ext-hardware"]
description: "KiCad schematics, PCB, manufacturing outputs and FreeCAD enclosure for an inline bench-power-supply measurement and protection extension. This Design-only engineering-validation prototype is rated for 0–25 V and 0–2.5 A; it requires an external PSU and load, with operation implemented in separate companion repositories."
scope:
  design: { ai: false }
access: "Original hardware CERN-OHL-S-2.0 with separately licensed library assets; requires compatible KiCad and FreeCAD tools, fabrication and assembly, an external bench PSU and load. Published range is 0–25 V and 0–2.5 A."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: code
    title: "Canonical PSU-EXT hardware repository"
    url: "https://github.com/PSU-Ext-Org/psu-ext-hardware"
    purpose: code
  - id: readme
    title: "Engineering-validation status, operating bounds and licensing"
    url: "https://github.com/PSU-Ext-Org/psu-ext-hardware/blob/934ff0767fc26d64555d73246bc7801f90389fa3/README.MD"
  - id: electronics
    title: "KiCad schematics, PCB and component libraries"
    url: "https://github.com/PSU-Ext-Org/psu-ext-hardware/tree/934ff0767fc26d64555d73246bc7801f90389fa3/electronics"
  - id: manufacturing
    title: "Gerbers, bill of materials and component placement files"
    url: "https://github.com/PSU-Ext-Org/psu-ext-hardware/tree/934ff0767fc26d64555d73246bc7801f90389fa3/manufacturing"
  - id: enclosure
    title: "Editable FreeCAD enclosure and printable exports"
    url: "https://github.com/PSU-Ext-Org/psu-ext-hardware/tree/934ff0767fc26d64555d73246bc7801f90389fa3/mechanical/enclosure"
  - id: activity
    title: "Replace the USB power switch and regenerate manufacturing outputs"
    url: "https://github.com/PSU-Ext-Org/psu-ext-hardware/commit/934ff0767fc26d64555d73246bc7801f90389fa3"
  - id: maintenance-earlier
    title: "Add current-sense offset circuitry and correct first-boot download mode"
    url: "https://github.com/PSU-Ext-Org/psu-ext-hardware/commit/2affd6caf1d51fbc47d68610deda84adb468b1f8"
  - id: history
    title: "Canonical hardware history through the reviewed main head"
    url: "https://github.com/PSU-Ext-Org/psu-ext-hardware/commits/934ff0767fc26d64555d73246bc7801f90389fa3/"
  - id: authors
    title: "Declared hardware project authors"
    url: "https://github.com/PSU-Ext-Org/psu-ext-hardware/blob/934ff0767fc26d64555d73246bc7801f90389fa3/AUTHORS.MD"
  - id: contributing
    title: "Contribution, design-export and license-metadata requirements"
    url: "https://github.com/PSU-Ext-Org/psu-ext-hardware/blob/934ff0767fc26d64555d73246bc7801f90389fa3/CONTRIBUTING.md"
  - id: pull-requests
    title: "Hardware pull-request discussions"
    url: "https://github.com/PSU-Ext-Org/psu-ext-hardware/pulls?q=is%3Apr"
---

### Scope and limits

This entry is Design only. The repository supplies the board, enclosure and fabrication artifacts for an inline extension between an existing bench PSU and its load; the README places runtime firmware and control software in separate companion repositories. Their Control and Acquisition operations and histories are not attributed to this hardware repository. [Repository boundaries](#source-readme).

The stated range is 0–25 V and 0–2.5 A. PSU-EXT is explicitly an engineering-validation prototype, not a finished or certified consumer product or standalone power supply, and it has no reverse-polarity protection. The original hardware is CERN-OHL-S-2.0 with separately licensed bundled assets. [Status, ratings and license](#source-readme).

### Implementation

The design combines an ESP32-S3 controller, ADS1115 measurement ADC, INA240 current-sense front end, relay output path and isolated measurement domain. KiCad sources accompany Gerbers, BOM and placement files; the FreeCAD enclosure includes printable exports. These concrete editable and manufacturing artifacts establish Design independently of the companion software. [Electrical design](#source-electronics) · [Manufacturing outputs](#source-manufacturing) · [Enclosure](#source-enclosure).

### Maintenance evidence

The August 17, 2026 first-parent change on `main` adds current-sense amplifier offset circuitry and corrects first-boot download-mode behavior. The October 29, 2026 first-parent change replaces the USB power switch with an AP2151DWG-7 and updates PCB and manufacturing outputs. These separate hardware revisions establish engineering follow-through after the initial release; dates are UTC committer dates. [Earlier circuit revision](#source-maintenance-earlier) · [USB switch revision](#source-activity) · [History](#source-history).

### Development provenance

Review of canonical commit messages, pull-request descriptions, declared authors and contribution documentation found no verified AI credit for retained executable code. The AI-development label is omitted; this describes the available attribution evidence and does not assert exclusively human development. Hardware artifacts and generated manufacturing outputs alone do not establish executable AI implementation. [History](#source-history) · [Pull requests](#source-pull-requests) · [Authors](#source-authors) · [Contribution guide](#source-contributing).

### Selection boundary

The reusable contribution is a measurement/protection extension design for an existing PSU, rather than a complete replacement supply. Source and artifact inspection support the listing, while assembly, electrical performance and protection behavior were not independently tested. [Project boundary](#source-readme) · [Manufacturing package](#source-manufacturing).

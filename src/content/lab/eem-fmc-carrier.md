---
name: "EEM FMC Carrier"
aliases: ["EEM_FMC_Carrier"]
description: "Publishes an Artix-7 carrier-board design for connecting FMC mezzanines to EEM and DIOT experimental hardware. The design exposes four MGT links rather than the FMC HPC specification's ten, and LVDS operation requires the documented 2.5 V VADJ setting."
scope:
  design: { ai: false }
access: "CERN-OHL-W-2.0; requires a fabricated or purchased carrier, compatible FMC mezzanine and EEM/DIOT integration with suitable gateware. FMC compatibility is limited to four MGT links; HB signals use VADJ and LVDS requires VADJ set to 2.5 V."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: code
    title: "Canonical EEM FMC Carrier hardware repository"
    url: "https://github.com/sinara-hw/EEM_FMC_Carrier"
    purpose: code
  - id: readme
    title: "Design notes and FMC compatibility limits"
    url: "https://github.com/sinara-hw/EEM_FMC_Carrier/blob/main/README.md"
  - id: activity
    title: "Integrate schematic, layout and DIOT-template revisions"
    url: "https://github.com/sinara-hw/EEM_FMC_Carrier/commit/bd5b703dc0fdd6012bf45831d08e710b79a88aa4"
  - id: maintenance-earlier
    title: "Correct power connectors, I2C circuitry and GPIO configuration"
    url: "https://github.com/sinara-hw/EEM_FMC_Carrier/commit/cd14005336cbbf2be3b3b74653ed7994f6435dc7"
---

### Scope and limits

Design covers the reusable carrier-board schematics and layout. The board supports integration of FMC measurement mezzanines, but the listing does not inherit Control or Acquisition from attached devices or external gateware. Four MGT links are exposed, HB signals use VADJ rather than FMC_VIO_B_M2C, and LVDS needs VADJ set to 2.5 V. [Compatibility limits](#source-readme) · [Hardware implementation](#source-code).

### Implementation

An Artix-7 FPGA connects the FMC interface to the carrier's experimental-hardware connections. The published PCB and schematic artifacts, including DIOT-template revisions, provide a hardware integration platform under CERN-OHL-W-2.0. Mezzanine selection and operating gateware remain system-specific requirements. [Design repository](#source-code) · [Integration revision](#source-activity) · [Interface notes](#source-readme).

### Maintenance evidence

February 2025 maintenance corrects power connectors, I2C circuitry and GPIO configuration. The March 25, 2026 first-parent integration on `main` updates schematics, layout and DIOT-template material, resolving unnecessary AC-coupling components. These separate revisions establish electrical-design follow-through; dates are UTC committer dates. [Earlier corrections](#source-maintenance-earlier) · [Integrated revision](#source-activity).

### Development provenance

Review did not establish credited AI contributions to retained executable project code. No AI-development label is assigned. [Canonical repository](#source-code) · [Reviewed revision](#source-activity).

### Selection boundary

The reusable contribution is a carrier for measurement mezzanine integration, distinct from Kasli-SoC's central-controller role. The connector format alone does not establish compatibility with every FMC module. Review covered public design and maintenance evidence, without assembly or independent electrical validation. [Design and compatibility notes](#source-readme) · [Maintained artifacts](#source-activity).

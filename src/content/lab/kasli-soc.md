---
name: "Kasli-SoC"
aliases: ["Kasli-SOC", "1125 Carrier Kasli-SoC"]
description: "Publishes schematics, PCB layout and assembly information for a Zynq-based Sinara controller board used in synchronized experiments. Operating the hardware requires suitable power, daughtercards and separate ARTIQ-Zynq firmware and gateware; this listing covers the physical board design."
scope:
  design: { ai: false }
access: "CERN-OHL-1.2, as documented by the Sinara project; requires board fabrication or purchase, suitable power and compatible EEM hardware. Experimental operation also requires separately supplied ARTIQ-Zynq firmware, gateware and host software."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: code
    title: "Canonical Kasli-SoC hardware repository"
    url: "https://github.com/sinara-hw/Kasli-SOC"
    purpose: code
  - id: sinara-license
    title: "Sinara project hardware licensing"
    url: "https://github.com/sinara-hw/meta/wiki"
  - id: datasheet
    title: "Kasli-SoC hardware, power and firmware requirements"
    url: "https://m-labs.hk/docs/sinara-datasheets/1125.pdf"
    purpose: official
  - id: power-correction
    title: "Version 1.2.1 P12V0 power-switch correction"
    url: "https://github.com/sinara-hw/Kasli-SOC/pull/96"
  - id: activity
    title: "Integrate version 1.2.1 PCB and power-schematic revision"
    url: "https://github.com/sinara-hw/Kasli-SOC/commit/6a9c5adf05ce6058f390d7213dca6664278fecb2"
  - id: maintenance-earlier
    title: "Revise PCB and I2C circuitry"
    url: "https://github.com/sinara-hw/Kasli-SOC/commit/0e30a771e635da71050aa2db23a752d0c3c3003d"
---

### Scope and limits

Design covers physical controller-board schematics, layout and assembly information. ARTIQ-Zynq provides the separate firmware and gateware used for experimental operation; its runtime Control, Acquisition and Test capabilities are not attributed to this hardware repository. [Hardware and operating requirements](#source-datasheet) · [Design repository](#source-code).

### Implementation

The board combines a Zynq system-on-chip with Ethernet, EEM daughtercard connections and SFP links for distributed systems. Published design artifacts support building the controller, while the datasheet describes power and integration requirements. The Sinara project documents CERN-OHL-1.2 hardware licensing. [Board description](#source-datasheet) · [Design files](#source-code) · [Licensing](#source-sinara-license).

### Maintenance evidence

September 2025 maintenance changes the PCB and I2C circuitry. The March 25, 2026 first-parent integration on `master` incorporates the v1.2.1 PCB and power-schematic revision; its accompanying pull request identifies the P12V0 power-switch correction. These separate hardware revisions establish continued technical maintenance; dates are UTC committer dates. [Earlier circuitry changes](#source-maintenance-earlier) · [Integrated revision](#source-activity) · [Power-switch correction](#source-power-correction).

### Development provenance

Review did not establish credited AI contributions to retained executable project code. No AI-development label is assigned. [Canonical repository](#source-code) · [Reviewed revision](#source-activity).

### Selection boundary

Kasli-SoC adds a reusable central-controller board design for precisely timed experimental systems. Its physical design is distinct from the software that operates it and from carrier boards that connect measurement mezzanines. Source and history review did not independently verify board timing, assembly or system operation. [Hardware role](#source-datasheet) · [Design maintenance](#source-activity).

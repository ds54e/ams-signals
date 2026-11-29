---
name: "Bus Pirate 5 Firmware"
aliases: ["Bus Pirate 5"]
description: "Interactive bench firmware for Bus Pirate v5 and later hardware combining terminal and binary-protocol control of I2C, SPI, UART and flash buses with live pin-voltage and supply-current measurements plus USB conformance stress tests. Hardware board design lives in a separate repository, so coverage excludes board Design."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  test:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited on single-sweep analog-mux status handling in src/binmode/bpio.c, src/pirate/psu.c and src/pirate/psu.h, retained on main."
  sources: [ai-change, development-retained]
  reviewedAt: "2026-11-29"
access: "MIT-licensed C firmware and host test scripts; live bus operation and voltage/current capture require Bus Pirate 5 or newer hardware."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
sources:
  - id: code
    title: "Canonical Bus Pirate 5+ firmware repository"
    url: "https://github.com/DangerousPrototypes/BusPirate5-firmware"
    purpose: code
  - id: website
    title: "Official Bus Pirate documentation"
    url: "https://docs.buspirate.com/"
    purpose: official
  - id: activity
    title: "Fix 3-bit ECC handling for GigaDevice NAND M7 and add GD5F1GM7 support"
    url: "https://github.com/DangerousPrototypes/BusPirate5-firmware/commit/fa70d3b73799f5308bea868f57d2f5d60b65e0e9"
  - id: ai-change
    title: "Claude-credited BPIO analog-mux single-sweep status update"
    url: "https://github.com/DangerousPrototypes/BusPirate5-firmware/commit/e9cb31ed3eca561fe86de3a5dd67b7de632f1a99"
  - id: development-retained
    title: "Retained BPIO binary-mode implementation at reviewed head"
    url: "https://github.com/DangerousPrototypes/BusPirate5-firmware/blob/4c9a2d9f77de775240dac383857c8198342367d5/src/binmode/bpio.c"
  - id: earlier
    title: "Fix flashrom/AVRDUDE compatibility and add USB protocol conformance tests"
    url: "https://github.com/DangerousPrototypes/BusPirate5-firmware/commit/448161080bf367c0b7e6f8a9bd4c9398b5d458cf"
---

### Scope and limits

Bus Pirate 5 Firmware covers conventional Control (programmable power supply and I2C/SPI/UART/NAND bus stimulation), Acquisition (live pin-voltage and supply-current readback over terminal and BPIO) and Test (hardware-attached USB protocol conformance and durability suites). Hardware PCB files live in a separate repository, so board Design is excluded; feature availability varies by board revision. [Documentation](#source-website).

### Maintenance evidence

August 17, 2026 repaired flashrom/AVRDUDE compatibility and added USB protocol conformance/stress tests, and November 20, 2026 fixed GigaDevice NAND 3-bit ECC status handling and added GD5F1GM7 support on `main`. [Conformance tests](#source-earlier) · [NAND ECC fix](#source-activity).

### Development provenance

Commit `e9cb31ed` credits Claude (`Co-Authored-By: Claude Opus 5.5`) for executable firmware updates in `src/binmode/bpio.c`, `src/pirate/psu.c` and `src/pirate/psu.h` sweeping the analog mux once per BPIO status request, retained at head `4c9a2d9f`. [Attributed commit](#source-ai-change) · [Retained BPIO source](#source-development-retained).

### Selection boundary

Alongside programmable digital-interface tools such as Glasgow, Bus Pirate 5 Firmware adds an interactive bring-up console with integrated programmable supply, pin-voltage/current monitoring and display feedback. Source inspection only; no physical board test was independently executed.

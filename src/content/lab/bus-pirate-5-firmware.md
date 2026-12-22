---
name: "Bus Pirate 5 Firmware"
aliases: ["Bus Pirate 5"]
description: "Interactive firmware for Bus Pirate 5 and newer hardware provides bus control, CH32 programming, live pin-voltage and supply-current measurements, and USB conformance stress tests. Terminal and binary interfaces support bench bring-up; board designs remain in a separate repository and feature availability depends on the hardware revision."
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
reviewedAt: '2026-12-22'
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
  - id: locked-binmode-prompt
    title: "Suppress terminal prompts in locked binary modes"
    url: "https://github.com/DangerousPrototypes/BusPirate5-firmware/commit/2deb6a4c33b797372f892e9486844082c49746dc"
  - id: ch32-ardulink
    title: "Enable CH32 Ardulink pull-ups with power"
    url: "https://github.com/DangerousPrototypes/BusPirate5-firmware/commit/ed52fe3d47634688e6a4500eb5c21fc3de2eaedd"
  - id: ch32-fast-programming
    title: "Repair fast CH32 programming and add file dumps"
    url: "https://github.com/DangerousPrototypes/BusPirate5-firmware/commit/0c3f1b62a64783336ac5e9ed127210653554206a"
  - id: ch32-slow-writes
    title: "Repair slow CH32 writes after fast programming"
    url: "https://github.com/DangerousPrototypes/BusPirate5-firmware/commit/1d078f3650147c974e612d86649b1ea51cd3e4fb"
  - id: ch32-gdb-revert
    title: "Revert the PicoRVD GDB CH32 binary mode"
    url: "https://github.com/DangerousPrototypes/BusPirate5-firmware/commit/00945deb2fdf3e67a95c954e0fa515d481b536fb"
---

### Scope and limits

Bus Pirate 5 Firmware covers conventional Control (programmable power supply and I2C/SPI/UART/NAND bus stimulation), Acquisition (live pin-voltage and supply-current readback over terminal and BPIO) and Test (hardware-attached USB protocol conformance and durability suites). Hardware PCB files live in a separate repository, so board Design is excluded; feature availability varies by board revision. [Documentation](#source-website).

### Implementation

The retained CH32 programmer supports Ardulink/ch32fun binary mode, pull-ups enabled with power, file dumps and reusable programming logic. December fixes repair fast programming and slow writes following fast writes. PicoRVD GDB CH32 binary mode was added and then explicitly reverted, so it is excluded from current coverage. [Ardulink integration](#source-ch32-ardulink) · [Fast programming and dumps](#source-ch32-fast-programming) · [Slow-write repair](#source-ch32-slow-writes) · [GDB-mode revert](#source-ch32-gdb-revert).

### Maintenance evidence

August 17, 2026 repaired flashrom/AVRDUDE compatibility and added USB protocol conformance/stress tests, and November 20, 2026 fixed GigaDevice NAND 3-bit ECC status handling and added GD5F1GM7 support on `main`. [Conformance tests](#source-earlier) · [NAND ECC fix](#source-activity).

The December 16, 2026 verified first-parent checkpoint suppresses terminal prompts in locked binary modes. The historical NAND checkpoint remains linked for technical context but is no longer on the reviewed first-parent history; it is not the current meaningful-activity anchor. The new checkpoint does not establish when the older history moved, a new firmware release or a physical test result. [Binary-mode prompt correction](#source-locked-binmode-prompt) · [Historical NAND repair](#source-activity).

### Development provenance

Commit `e9cb31ed` credits Claude (`Co-Authored-By: Claude Opus 5.5`) for executable firmware updates in `src/binmode/bpio.c`, `src/pirate/psu.c` and `src/pirate/psu.h` sweeping the analog mux once per BPIO status request, retained at head `4c9a2d9f`. [Attributed commit](#source-ai-change) · [Retained BPIO source](#source-development-retained).

### Selection boundary

Alongside programmable digital-interface tools such as Glasgow, Bus Pirate 5 Firmware adds an interactive bring-up console with integrated programmable supply, pin-voltage/current monitoring and display feedback. Source inspection only; no physical board test was independently executed.

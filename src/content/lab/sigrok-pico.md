---
name: "sigrok-pico"
aliases: []
description: "Open-source Raspberry Pi Pico firmware turning RP2040 and RP2350 boards into sigrok-compatible multi-channel logic analyzers and low-speed oscilloscopes with programmable sample-rate control and RLE-compressed streaming capture. Requires a compatible host build of mainline sigrok for visualization and protocol decoding."
scope:
  control:
    ai: false
  acquisition:
    ai: false
access: "GPL-3.0 C firmware built with the Pico SDK; requires Raspberry Pi Pico hardware and a sigrok host client supporting the raspberrypi-pico driver."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical sigrok-pico repository"
    url: "https://github.com/pico-coder/sigrok-pico"
    purpose: code
  - id: activity
    title: "Build with RLE encoding fix"
    url: "https://github.com/pico-coder/sigrok-pico/commit/9b7d1442be236d38c87959eb1475ce17a6e2cdd9"
  - id: device
    title: "RP2040/RP2350 sigrok device capture and command handler"
    url: "https://github.com/pico-coder/sigrok-pico/blob/9b7d1442be236d38c87959eb1475ce17a6e2cdd9/pico_sdk_sigrok/sr_device.c"
  - id: pgen
    title: "Companion pattern generator firmware"
    url: "https://github.com/pico-coder/sigrok-pico/blob/9b7d1442be236d38c87959eb1475ce17a6e2cdd9/pico_pgen/pico_sdk_pgen.c"
---

### Scope and limits

Channel, trigger, sample-rate and pattern-generator configuration cover Control, while PIO/ADC streaming capture to sigrok covers Acquisition. Decoding and post-capture visualization belong to the external sigrok/PulseView host rather than this firmware. [Device handler](#source-device) · [Pattern generator](#source-pgen).

### Maintenance evidence

Maintained since 2022 and upstreamed into mainline sigrok, August 7, 2026 updates on `main` integrated documentation revisions and an RLE encoding fix build. [RLE encoding fix](#source-activity).

### Selection boundary

sigrok-pico turns commodity RP2040/RP2350 boards into an open-source bench logic analyzer and oscilloscope front-end distinct from dedicated handheld scopemeters or commercial USB instruments. Source inspection only; no board capture or sigrok host session was executed.

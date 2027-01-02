---
name: VCML
aliases:
  - Virtual Components Modeling Library
description: SystemC TLM-2.0 virtual-platform modeling library providing memory-mapped bus, register, serial, SPI, I2C, CAN, Ethernet, PCIe and VirtIO peripheral models alongside a GDB RSP debug server for hardware/software co-simulation. Full-system virtual platforms pair VCML with an external IEEE 1666 SystemC installation and optional processor instruction-set simulator models.
scope:
  verification:
    ai: false
access: Apache-2.0 C++17 CMake library; requires an external IEEE 1666 SystemC installation and optional processor ISS models for full-system virtual platforms.
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
sources:
  - id: code
    title: Canonical VCML repository
    url: https://github.com/machineware-gmbh/vcml
    purpose: code
  - id: activity
    title: "December 29 PR #239 adding OpenTitan UART peripheral model and unit tests"
    url: https://github.com/machineware-gmbh/vcml/commit/b0a4ac8419a9f2b0eba55fcf2968f5ab9f1468e6
  - id: serial-cycle-fix
    title: "December 29 PR #240 fixing serial cycle calculation"
    url: https://github.com/machineware-gmbh/vcml/commit/885bb4908beba70428cf35d0c83423a9a8eb60bc
  - id: read-pixel-fix
    title: "August 31 PR #196 fixing 3-byte format in read_pixel"
    url: https://github.com/machineware-gmbh/vcml/commit/4f6f5f0313953346d26d0dbc331eca8510a48e1b
  - id: readme
    title: Project README at reviewed HEAD
    url: https://github.com/machineware-gmbh/vcml/blob/b0a4ac8419a9f2b0eba55fcf2968f5ab9f1468e6/README.md
  - id: license
    title: Apache-2.0 license text
    url: https://github.com/machineware-gmbh/vcml/blob/b0a4ac8419a9f2b0eba55fcf2968f5ab9f1468e6/LICENSE
  - id: component
    title: Core VCML component and TLM socket interface
    url: https://github.com/machineware-gmbh/vcml/blob/b0a4ac8419a9f2b0eba55fcf2968f5ab9f1468e6/include/vcml/core/component.h
  - id: bus
    title: Generic memory-mapped TLM bus model implementation
    url: https://github.com/machineware-gmbh/vcml/blob/b0a4ac8419a9f2b0eba55fcf2968f5ab9f1468e6/src/vcml/models/generic/bus.cpp
  - id: opentitan-uart
    title: OpenTitan UART peripheral model implementation
    url: https://github.com/machineware-gmbh/vcml/blob/b0a4ac8419a9f2b0eba55fcf2968f5ab9f1468e6/src/vcml/models/serial/opentitan.cpp
  - id: gdbserver
    title: GDB Remote Serial Protocol debug server implementation
    url: https://github.com/machineware-gmbh/vcml/blob/b0a4ac8419a9f2b0eba55fcf2968f5ab9f1468e6/src/vcml/debugging/gdbserver.cpp
  - id: agents-instructions
    title: Repository AGENTS.md instruction file
    url: https://github.com/machineware-gmbh/vcml/blob/b0a4ac8419a9f2b0eba55fcf2968f5ab9f1468e6/AGENTS.md
---

### Scope and limits

Verification covers conventional SystemC TLM-2.0 virtual-platform simulation, peripheral modeling and interactive software debugging through the integrated GDB RSP server. No runtime AI capability is present. VCML does not bundle an IEEE 1666 SystemC kernel, RTL simulator or processor instruction-set simulator; assembling a full-system virtual platform requires an external SystemC installation and optional processor ISS models. [Canonical repository](#source-code) · [README](#source-readme).

### Implementation

The Apache-2.0 C++17 CMake library defines reusable TLM-2.0 modeling primitives (`include/vcml/core/component.h`), memory-mapped register and bus infrastructure (`src/vcml/models/generic/bus.cpp`), peripheral families spanning serial/UART (including OpenTitan UART in `src/vcml/models/serial/opentitan.cpp`), SPI, I2C, CAN, Ethernet, PCIe and VirtIO, and a built-in GDB Remote Serial Protocol debug server (`src/vcml/debugging/gdbserver.cpp`). [Core component](#source-component) · [Generic bus](#source-bus) · [OpenTitan UART](#source-opentitan-uart) · [GDB server](#source-gdbserver) · [License](#source-license).

### Maintenance evidence

Canonical `main` first-parent history shows active maintenance through late December 2026. On August 31, 2026 UTC, PR #196 (`4f6f5f0313953346d26d0dbc331eca8510a48e1b`) added missing 3-byte pixel format handling in `read_pixel`. On December 29, 2026 UTC, PR #240 (`885bb4908beba70428cf35d0c83423a9a8eb60bc`) corrected serial cycle calculation, followed the same day by PR #239 (`b0a4ac8419a9f2b0eba55fcf2968f5ab9f1468e6`) adding the OpenTitan UART peripheral model and unit tests, establishing the reviewed meaningful checkpoint. [3-byte read_pixel fix](#source-read-pixel-fix) · [Serial cycle fix](#source-serial-cycle-fix) · [OpenTitan UART model](#source-activity).

### Development provenance

Root `AGENTS.md` is a repository instruction file, which does not establish AI-assisted software development under the shared policy, and no AI-credited executable code commits were found in the reviewed history; no AI-ASSISTED provenance label is applied. [Instruction file](#source-agents-instructions) · [Canonical repository](#source-code).

### Selection boundary

VCML provides a dedicated SystemC TLM-2.0 peripheral-modeling and virtual-platform co-simulation library distinct from RTL-level simulators and synthesis flows, enabling early hardware/software verification and firmware debugging over GDB RSP. Static inspection verified the C++17 source and 2026 commits without locally building against an external SystemC installation. [Canonical repository](#source-code) · [OpenTitan UART model](#source-activity).

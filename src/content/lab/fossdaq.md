---
name: "FOSSDAQ"
aliases: ["Free and Open Source Data Acquisition"]
description: "Modular laboratory data-acquisition platform combining KiCad board designs, Arduino firmware and Raspberry Pi/Node-RED operation. Analog-input modules capture measurements and analog-output firmware drives DAC channels; the hardware targets supervised teaching and laboratory use with limited industrial EMC and fault protection."
scope:
  design: { ai: false }
  control: { ai: false }
  acquisition: { ai: false }
access: "Hardware: CERN-OHL-W-2.0; software/firmware: GPL-3.0-or-later; documentation: CC-BY-SA-4.0. Requires assembled modules, their Arduino firmware and the Raspberry Pi/Node-RED environment for the documented system workflow; KiCad is needed to edit board sources. Intended for supervised laboratories, with additional EMC and protection engineering needed for harsher environments."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical FOSSDAQ modular hardware and firmware repository"
    url: "https://github.com/prfpeste/FOSSDAQ"
    purpose: code
  - id: activity
    title: "Integrate module firmware, I2C multiplexer support and Node-RED operation"
    url: "https://github.com/prfpeste/FOSSDAQ/commit/8ceda57174fe69e353566f802cf8633b6a717bec"
  - id: maintenance-earlier
    title: "Add eight-channel analog-input KiCad design"
    url: "https://github.com/prfpeste/FOSSDAQ/commit/930dc4ace3b440c716d59b00def47da775702647"
  - id: license
    title: "Explicit hardware, software and documentation licensing policy"
    url: "https://github.com/prfpeste/FOSSDAQ/blob/main/README.md#license"
  - id: input-module
    title: "Eight-channel analog-input module documentation"
    url: "https://github.com/prfpeste/FOSSDAQ/blob/main/modules/ai-8x-0to3v3/README.md"
  - id: output-firmware
    title: "Analog-output firmware driving three DAC channels"
    url: "https://github.com/prfpeste/FOSSDAQ/blob/main/modules/ao-3x-0to10V/firmware/ao-3x-0to10V.ino"
---

### Scope and limits

Design covers reusable module schematics, layouts and manufacturing assets. Acquisition covers analog-input measurements, while the implemented analog-output firmware establishes Control through DAC outputs. The platform is intended for supervised teaching and laboratory work; its published EMC and fault-protection limits do not support a claim of industrial robustness. [Platform boundaries](#source-code) · [Input module](#source-input-module) · [Output implementation](#source-output-firmware).

### Implementation

Module-specific Arduino firmware connects the physical measurement and output modules to the Raspberry Pi/Node-RED workflow, including I2C multiplexer support. The eight-channel input module provides a concrete board-design and capture entry point; the output module exposes a separate stimulus operation. Hardware, software/firmware and documentation use CERN-OHL-W-2.0, GPL-3.0-or-later and CC-BY-SA-4.0 respectively. [Integrated firmware and host workflow](#source-activity) · [Module documentation](#source-input-module) · [Licensing policy](#source-license).

### Maintenance evidence

The August 6, 2026 first-parent change on `main` extends the platform with the eight-channel analog-input KiCad design. The October 14, 2026 change integrates substantial module firmware, multiplexer support and Node-RED operation. These separate periods show continued hardware and executable integration work; dates are UTC committer dates. [Input-board addition](#source-maintenance-earlier) · [Firmware integration](#source-activity).

### Development provenance

The reviewed sources do not establish credited AI contributions to retained executable project code. No development label is assigned, without inferring that all development was human-only. [Canonical repository](#source-code) · [Reviewed integration](#source-activity).

### Selection boundary

The listing adds an adaptable teaching and laboratory measurement platform with independently inspectable input and output modules. The selection rests on reusable physical designs and executable device operations, not the Node-RED interface alone. Review did not independently reproduce electrical performance or environmental robustness. [Module design](#source-input-module) · [DAC operation](#source-output-firmware) · [Intended environment](#source-code).

---
name: "Multi-Ferro-DAQ"
aliases: ["Multi Ferro DAQ"]
description: "Eight-channel charge-amplifier and acquisition hardware for piezoelectric and electret sensors, with editable KiCad designs, ESP32 firmware and a continuous acquisition client. Gain and sample-rate configuration accompany streamed measurements; the documented practical sampling range is 1–2 kSa/s, with sample loss above 2 kSa/s."
scope:
  design: { ai: false }
  control: { ai: false }
  acquisition: { ai: false }
access: "Hardware: CERN-OHL-W-2.0; software/firmware: MIT; documentation: CC-BY-4.0. The bundled ADS131E08 driver retains BSD-2-Clause and third-party CAD assets retain provider terms. Requires assembled hardware, compatible charge sensors, power and a Wi-Fi client; editing the board requires KiCad. Recommended acquisition is 1–2 kSa/s; the ADC's 64 kSa/s capability is not demonstrated system throughput."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical Multi-Ferro-DAQ hardware, firmware and acquisition client"
    url: "https://github.com/TUDA-MUST/Multi-Ferro-DAQ"
    purpose: code
  - id: activity
    title: "Repair acquisition queues, timestamps, dropped-sample accounting and fault flags"
    url: "https://github.com/TUDA-MUST/Multi-Ferro-DAQ/commit/ec46a90cb6b9329cb00735454051e0562d6855c0"
  - id: maintenance-earlier
    title: "Add continuous acquisition client and channel configuration"
    url: "https://github.com/TUDA-MUST/Multi-Ferro-DAQ/commit/a8b6150e11d2059450eaedf3f368b10d995a616a"
  - id: license
    title: "Hardware, software, documentation and third-party license breakdown"
    url: "https://github.com/TUDA-MUST/Multi-Ferro-DAQ/blob/main/LICENSE"
  - id: certification
    title: "OSHWA certification DE000179"
    url: "https://certification.oshwa.org/de000179.html"
---

### Scope and limits

Design covers the editable KiCad schematics, PCB layout, fabrication files and bill of materials. Control covers gain, sample-rate and channel configuration; Acquisition covers streamed charge-sensor measurements. The published recommendation is 1–2 kSa/s, with samples lost above 2 kSa/s, so the ADC's higher nominal capability does not establish system throughput. [Hardware and operating limits](#source-code) · [Channel configuration](#source-maintenance-earlier).

### Implementation

An eight-channel charge-amplifier board connects piezoelectric or electret sensors to an ADS131E08 converter and ESP32 firmware. The continuous acquisition client receives measurements while firmware handles queues, timestamps and fault reporting. Hardware, software and documentation have separate licenses, with retained third-party terms for the ADC driver and CAD assets. [Implementation](#source-code) · [Acquisition handling](#source-activity) · [License breakdown](#source-license).

### Maintenance evidence

The March 30, 2026 first-parent change on `main` adds the continuous acquisition client and channel configuration. The December 1, 2026 change revises queue handling, timestamps, dropped-sample accounting and fault flags. These separate changes establish follow-through on usable acquisition and its correctness; dates are UTC committer dates. [Client integration](#source-maintenance-earlier) · [Firmware corrections](#source-activity).

### Development provenance

The reviewed evidence does not establish a credited AI contribution to retained executable project code. No development label is assigned; this does not assert exclusively human development. [Canonical implementation](#source-code) · [Reviewed firmware change](#source-activity).

### Selection boundary

The reusable contribution combines charge-measurement board designs with configuration and continuous capture for piezoelectric and electret sensors. OSHWA certification provides a separate hardware-publication reference, not an independent accuracy or throughput measurement. Review covered published source and maintenance evidence without reproducing hardware performance. [Project implementation](#source-code) · [Certification record](#source-certification).

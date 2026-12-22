---
name: "ngscopeclient"
aliases: ["scopehal scopehal-apps"]
description: "Oscilloscope and instrument frontend for configuring supported hardware, acquiring traces and analyzing waveforms. It provides instrument timebase and trigger controls alongside analysis tools such as eye diagrams and timing measurements; available settings depend on the connected instrument and driver."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
access: "BSD-3-Clause application; drivers and supported instruments determine access."
addedAt: "2026-11-24"
reviewedAt: '2026-12-22'
sources:
  - id: website
    title: "Project documentation"
    url: "https://www.ngscopeclient.org/"
    purpose: official
  - id: code
    title: "Canonical project source"
    url: "https://github.com/ngscopeclient/scopehal-apps"
    purpose: code
  - id: activity
    title: "Reviewed implementation or test change"
    url: "https://github.com/ngscopeclient/scopehal-apps/commit/40673ea2beef99ff2844845f804ed753cdb321cd"
  - id: scopehal
    title: "scopehal instrument and analysis library"
    url: "https://github.com/ngscopeclient/scopehal"
  - id: trigger-controls
    title: "Implemented oscilloscope trigger controls"
    url: "https://github.com/ngscopeclient/scopehal-apps/blob/4841cc8f19f1fcd6dceba146fd0c306bcb5b543f/src/ngscopeclient/TriggerPropertiesDialog.cpp"
  - id: oos
    title: "Related instrument-side oscilloscope software"
    url: "https://github.com/dekajoule/oos/blob/fdf8833594292d121eba3ff032c13aaec203e6ca/README.md"
  - id: hil-connection-failure
    title: "Fail ThunderScope hardware tests on TCP connection failure"
    url: "https://github.com/ngscopeclient/scopehal-apps/commit/08389ca315d6addf172f80674850eb02994777b9"
  - id: attenuation-guard
    title: "Reject zero attenuation in channel controls"
    url: "https://github.com/ngscopeclient/scopehal-apps/commit/dabc3ac09aa1fd23535911b47e05513d249be2ab"
  - id: timebase-warning
    title: "Warn about inconsistent timebases in waveform math"
    url: "https://github.com/ngscopeclient/scopehal-apps/commit/91b2efbf0a25b0bc04a48d57ebfe6e250f956bf8"
---

### Scope and limits

Reference selection and instrument bandwidth govern timing measurements. [scopehal](#source-scopehal) is shared implementation, not independent validation.

The [implementation checkpoint](#source-activity) records a substantive upstream change. Repository activity does not establish hardware accuracy or an independent system validation.

### Implementation

The trigger dialog controls instrument settings, rather than merely viewing previously captured waveforms. [Implemented controls](#source-trigger-controls).

### Maintenance evidence

December 20, 2026 source changes reject near-zero attenuation to avoid division by zero and warn about vector-vector math with inconsistent timebases. The latest meaningful first-parent checkpoint makes hardware-in-loop tests fail immediately when the ThunderScope TCP connection fails; it is executable verification maintenance rather than a new product capability. No newer release than v0.3 was verified, and source review does not demonstrate a successful hardware test. [Attenuation guard](#source-attenuation-guard) · [Timebase warning](#source-timebase-warning) · [Connection failure test](#source-hil-connection-failure).

### Development provenance

The reviewed sources do not establish qualifying AI implementation credit. Instrument control, acquisition and waveform analysis retain conventional runtime flags. [Trigger implementation](#source-trigger-controls) · [Test maintenance](#source-hil-connection-failure).

### Selection boundary

The related [OOS project](#source-oos) replaces the instrument-side application on specific Rigol hardware. ngscopeclient is a host-side frontend for supported instruments. OOS's experimental hardware status and measurement limitations do not establish the behavior of stock instruments connected to this frontend.

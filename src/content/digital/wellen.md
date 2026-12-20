---
name: Wellen
aliases: []
description: Rust and Python waveform-loading APIs for programmatic HDL trace analysis, including VCD, FST and GHW metadata, signal access and streaming. Callers build their own analysis or viewer around the library; Wellen does not execute an HDL simulator.
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude is credited for correcting the Python streaming signal map capacity and adding regression coverage. The retained implementation allocates through the highest signal index plus one.
  sources:
  - development-credit
  - development-retained
  reviewedAt: '2026-12-20'
access: BSD-3-Clause public source with Rust and Python APIs; callers supply waveform files and their own analysis or viewer integration.
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
relations: []
sources:
- id: code
  title: Canonical Wellen implementation
  url: https://github.com/ekiwi/wellen
  purpose: code
- id: activity
  title: Latest reviewed meaningful first-parent implementation
  url: https://github.com/ekiwi/wellen/commit/bf7ac6c9c1d61980719d48355b98f72eeac3964b
- id: license
  title: BSD-3-Clause license
  url: https://github.com/ekiwi/wellen/blob/bf7ac6c9c1d61980719d48355b98f72eeac3964b/LICENSE
- id: earlier-maintenance
  title: Earlier substantive implementation and maintenance
  url: https://github.com/ekiwi/wellen/commit/2ce18a4e73bdfbd0f65c87b76512e7cd92291a39
- id: waveform-api
  title: Simple waveform loading API
  url: https://github.com/ekiwi/wellen/blob/bf7ac6c9c1d61980719d48355b98f72eeac3964b/wellen/src/simple.rs
- id: viewer-api
  title: Metadata and signal loading interfaces
  url: https://github.com/ekiwi/wellen/blob/bf7ac6c9c1d61980719d48355b98f72eeac3964b/wellen/src/viewers.rs
- id: vcd-reader
  title: VCD parsing and malformed-input handling
  url: https://github.com/ekiwi/wellen/blob/bf7ac6c9c1d61980719d48355b98f72eeac3964b/wellen/src/vcd.rs
- id: development-retained
  title: Python waveform access and streaming signal map
  url: https://github.com/ekiwi/wellen/blob/bf7ac6c9c1d61980719d48355b98f72eeac3964b/pywellen/src/lib.rs
- id: release
  title: Published v0.11.1 release
  url: https://github.com/ekiwi/wellen/releases/tag/v0.11.1
- id: development-credit
  title: Claude-credited executable contribution
  url: https://github.com/ekiwi/wellen/commit/44274b0cb6fcc988ff25d770984f4abdbccc4b7d
---

### Scope and limits

Wellen is a reusable trace library, so callers supply analysis logic or a graphical viewer. Its implemented VCD and FST workflows support digital verification despite also accepting GHW. Loading saved traces does not execute simulation or create DUT designs. [Loading API](#source-waveform-api) · [Viewer API](#source-viewer-api).

### Implementation

Rust interfaces load waveform metadata and signals, while Python exposes variable lookup, indexed access and streaming. These conventional Verification operations support batch analysis independently of a viewer. [Rust API](#source-waveform-api) · [Python API](#source-development-retained).

### Maintenance evidence

On October 25, 2026 UTC, Python variable access gained declared bit ranges and tests for both index directions. On November 30, 2026 UTC, malformed VCD changes referring to undeclared identifiers began returning a typed error instead of panicking, with regression fixtures. GitHub release v0.11.1 dates to September 24, 2024 UTC; current branch maintenance is separate from that older distribution. [Bit-range support](#source-earlier-maintenance) · [VCD repair](#source-activity) · [Release](#source-release).

### Development provenance

Claude is explicitly coauthor-credited on the June 8, 2026 UTC streaming-map repair and regression coverage. The canonical Python binding retains allocation through the highest signal index plus one, supporting AI-assisted development for this bounded fix. [Credited repair](#source-development-credit) · [Retained map](#source-development-retained).

### Selection boundary

The independently usable parser and streaming API enables programmatic trace analysis. That operation differs from the interactive inspection supplied by graphical consumers such as Vaporview. [Python waveform API](#source-development-retained).

---
name: "KiTFG"
aliases: ["KiCad Test Fixture Generator"]
description: "Generates bed-of-nails fixture plates as STEP models and DUT symbols and footprints from KiCad boards. The outputs support fixture fabrication and board integration; physical testing requires an assembled fixture, contacts and a separate measurement system."
scope:
  design: { ai: false }
access: "MIT; generation requires KiCad with its Python API and the project's Python environment and footprint library. Using the outputs requires fixture fabrication, test contacts and a separate test system."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: code
    title: "Canonical KiTFG implementation"
    url: "https://github.com/hatlabs/kitfg"
    purpose: code
  - id: readme
    title: "Installation and fixture-generation workflow"
    url: "https://github.com/hatlabs/kitfg/blob/main/README.md"
  - id: activity
    title: "Integrate pad selection, symbol and footprint corrections and regression tests"
    url: "https://github.com/hatlabs/kitfg/commit/51007621ece82bd36e568343459c62e59bfc979d"
  - id: maintenance-earlier
    title: "Add automatic test-point detection"
    url: "https://github.com/hatlabs/kitfg/commit/c3edd1908acedace126128a30b0e1a1e94234e30"
---

### Scope and limits

Design covers fixture geometry and DUT symbol and footprint generation from KiCad board data. These are fabrication and integration artifacts; the generator does not configure instruments, acquire measurements or execute test procedures. The documented workflow requires KiCad's Python API and the fixture footprint library. [Generation workflow](#source-readme) · [Symbol and footprint implementation](#source-activity).

### Implementation

The Python tool extracts the board outline and test-pin positions, then generates solid STEP models for printing or machining. Pad-selection options and automatic test-point detection connect board features to the fixture outputs. The repository supplies the software under MIT; manufacturing and test electronics remain separate requirements. [Repository](#source-code) · [Fixture workflow](#source-readme) · [Test-point detection](#source-maintenance-earlier) · [Pad selection](#source-activity).

### Maintenance evidence

March 2025 adds automatic test-point detection. The December 7, 2026 first-parent integration on `main` combines pad-selection options, symbol and footprint corrections, and regression tests. These separate changes extend and correct the usable fixture-generation workflow; dates are UTC committer dates. [Earlier detection](#source-maintenance-earlier) · [Reviewed integration](#source-activity).

### Development provenance

Review did not establish credited AI contributions to retained executable project code. No AI-development label is assigned. [Canonical implementation](#source-code) · [Reviewed change](#source-activity).

### Selection boundary

The reusable contribution is automated fixture design from an existing board, adding fabrication outputs alongside general board-design tools. Review covered public implementation and maintenance evidence, without fabricating a fixture or validating contact alignment and electrical performance. [Project workflow](#source-readme) · [Implementation checkpoint](#source-activity).

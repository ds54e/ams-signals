---
name: Kactus2
description: Graphical and command-line IEEE 1685-2014 and IEEE 1685-2022 IP-XACT EDA toolset for System-on-Chip IP packaging, bus and memory-map modeling and RTL generation. It imports and generates Verilog and VHDL modules, hierarchy wrappers, C memory-map headers and scripted KactusAPI transformations; simulation, synthesis and physical implementation require external tools.
scope:
  design:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 is credited on the SystemVerilog expression parser and value formatter fix for unsigned integer constants >= 2^60 and its unit regressions; the code remains retained on main.
  sources:
    - claude-unsigned-fix
    - sv-expression-parser
    - value-formatter-retained
  reviewedAt: '2026-12-28'
access: GPL-2.0 public C++ and Qt source with prebuilt release packages; building from source requires Qt and a C++ compiler.
addedAt: '2026-12-28'
reviewedAt: '2026-12-28'
sources:
  - id: official
    title: Official Tampere University Kactus2 tools page
    url: https://research.tuni.fi/system-on-chip/tools/
    purpose: official
  - id: code
    title: Canonical Kactus2 repository
    url: https://github.com/kactus2/kactus2dev
    purpose: code
  - id: activity
    title: December 7 design configuration instantiation crash fix and validation update
    url: https://github.com/kactus2/kactus2dev/commit/30814bb72c56c5867b4167fce8507911cf70b352
  - id: generator-fileset-fix
    title: June 25 HDL generator duplicate file-set reference fix
    url: https://github.com/kactus2/kactus2dev/commit/6b463742b59718b163b0de3568a263883c96cd33
  - id: verilog-generator
    title: Verilog component and hierarchy RTL generator plugin
    url: https://github.com/kactus2/kactus2dev/blob/b30cc9613138e4dd26a0679764f4457d715dc3e5/Plugins/VerilogGenerator/VerilogGeneratorPlugin.cpp
  - id: verilog-importer
    title: Verilog RTL port and parameter importer
    url: https://github.com/kactus2/kactus2dev/blob/b30cc9613138e4dd26a0679764f4457d715dc3e5/Plugins/VerilogImport/VerilogImporter.cpp
  - id: memory-map-header
    title: C memory-map header generator plugin
    url: https://github.com/kactus2/kactus2dev/blob/b30cc9613138e4dd26a0679764f4457d715dc3e5/Plugins/MemoryMapHeaderGenerator/GlobalMemoryMapHeaderWriter.cpp
  - id: cli-parser
    title: Kactus2 command-line invocation parser
    url: https://github.com/kactus2/kactus2dev/blob/b30cc9613138e4dd26a0679764f4457d715dc3e5/mainwindow/CommandLineParser.cpp
  - id: claude-unsigned-fix
    title: Claude-credited SystemVerilog unsigned integer constant parsing and formatting fix
    url: https://github.com/kactus2/kactus2dev/commit/1c2d83f977a03c2616a397b3040f100953c88abf
  - id: sv-expression-parser
    title: Retained SystemVerilog expression parser with 64-bit unsigned handling
    url: https://github.com/kactus2/kactus2dev/blob/b30cc9613138e4dd26a0679764f4457d715dc3e5/KactusAPI/expressions/SystemVerilogExpressionParser.cpp
  - id: value-formatter-retained
    title: Retained IP-XACT integer value formatter
    url: https://github.com/kactus2/kactus2dev/blob/b30cc9613138e4dd26a0679764f4457d715dc3e5/IPXACTmodels/common/validators/ValueFormatter.cpp
---

### Scope and limits

Design covers conventional IEEE 1685-2014 and IEEE 1685-2022 IP-XACT SoC packaging, SystemVerilog expression evaluation, Verilog RTL import and Verilog/VHDL hierarchy and memory-map code generation. The maintained Verilog import and generation plugins satisfy Digital's mixed-language eligibility rule. Kactus2 focuses on structural IP-XACT modeling and code generation rather than behavioral simulation, logic synthesis or physical implementation. [Canonical repository](#source-code) · [Project page](#source-official).

### Implementation

The Qt/C++ toolset exposes GUI editors, a command-line runner and Python/KactusAPI scripting over IEEE 1685 IP-XACT component, bus and memory-map models. Dedicated plugins parse Verilog ports and parameters into IP-XACT components, evaluate SystemVerilog parameter expressions, emit Verilog module and hierarchy files, and write C memory-map headers. [Verilog generator](#source-verilog-generator) · [Verilog importer](#source-verilog-importer) · [Memory-map header writer](#source-memory-map-header) · [CLI parser](#source-cli-parser) · [SystemVerilog expression parser](#source-sv-expression-parser).

### Maintenance evidence

First-parent `main` history shows continuous monthly technical maintenance throughout 2026. On June 25, 2026, a corrective commit stopped HDL generators from creating duplicate file-set references and fixed related crash handling. On December 7, 2026, commit `30814bb72c56c5867b4167fce8507911cf70b352` repaired a crash when design-configuration instantiations reference a missing design and strengthened instantiation validation. [HDL generator fix](#source-generator-fileset-fix) · [Instantiation validation fix](#source-activity).

### Development provenance

First-parent commit `1c2d83f977a03c2616a397b3040f100953c88abf` on November 20, 2026 carries an explicit `Assisted by: Claude Opus 5.5` credit. Its executable diff repairs unsigned integer constant parsing and formatting for values `>= 2^60` in `SystemVerilogExpressionParser.cpp` and `ValueFormatter.cpp` and adds matching unit regressions; the code remains retained at reviewed HEAD, supporting AI-ASSISTED provenance without setting a runtime AI flag. [Credited fix](#source-claude-unsigned-fix) · [Retained parser](#source-sv-expression-parser) · [Retained formatter](#source-value-formatter-retained).

### Selection boundary

Kactus2 fills a distinct IEEE 1685 IP-XACT SoC packaging and Verilog RTL/memory-map generation workflow alongside SystemRDL register tools (`systemrdl-compiler`, `peakrdl-regblock`) and structural interconnect tools (`topwrap`, `topstitch`). Static inspection verified the Verilog plugins, expression parser and maintenance commits without locally building the Qt desktop application. [Canonical repository](#source-code) · [Validation checkpoint](#source-activity).

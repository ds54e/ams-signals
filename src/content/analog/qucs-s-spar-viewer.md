---
name: "Qucs-S S-Parameter Viewer & RF Synthesis Tools"
aliases: ["qucs-s-spar-viewer"]
description: "Standalone RF tool for S-parameter viewing and synthesis of filters, impedance-matching networks, attenuators and power combiners. Evaluates circuits with an internal solver and exports schematics to Qucs-S, providing design and electrical analysis beyond Touchstone viewing."
scope:
  design:
    ai: false
  simulation:
    ai: false
access: "GPL-3.0-or-later desktop application; building from source requires a C++ build toolchain, Qt 5 or Qt 6 and CMake. Internal circuit evaluation is provided by the application; using exported Qucs-S schematics requires a separate Qucs-S installation."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical Qucs-S S-Parameter Viewer and RF Synthesis Tools repository"
    url: "https://github.com/andresmmera/qucs-s-spar-viewer"
    purpose: code
  - id: official
    title: "S-parameter viewer and RF synthesis documentation"
    url: "https://andresmmera.github.io/qucs-s-spar-viewer/help/build/html/index.html"
    purpose: official
  - id: license
    title: "GPL-3.0-or-later license statement"
    url: "https://github.com/andresmmera/qucs-s-spar-viewer/blob/9550d03b54e11da200d48090b14afb9b6fe0f882/README.md#license"
  - id: activity
    title: "Parser-state initialization and schematic-export scaling repairs"
    url: "https://github.com/andresmmera/qucs-s-spar-viewer/commit/72d9c0fef30f8ba0947abfbfaf467fef4928465e"
  - id: maintenance-earlier
    title: "Schematic export repairs for complex loads and matching networks"
    url: "https://github.com/andresmmera/qucs-s-spar-viewer/commit/58166d0cc75dc81f493e43cc0c8d0f0b86be6d41"
---

### Scope and limits

Design covers RF network synthesis, including filters, impedance matching, attenuators and power combiners. Simulation covers internal circuit evaluation and S-parameter analysis. These conventional operations support Analog coverage beyond viewing saved network data; schematic export does not establish physical Layout coverage. [Functional documentation](#source-official).

### Implementation

The standalone application combines RF synthesis routines, an internal circuit solver and Qucs-S schematic export. Its Qt interface and CMake build are maintained in a separate repository from the Qucs-S simulator. Source distribution uses GPL-3.0-or-later terms; downstream use of exported schematics needs the corresponding Qucs-S environment. [Implementation and build requirements](#source-code) · [License](#source-license).

### Maintenance evidence

The June 3, 2026 checkpoint repairs schematic export, including complex-load and matching-network cases. The July 3, 2026 checkpoint includes substantive repairs within warning cleanup: initializing parser-state flags and correcting schematic-export scaling types. Both are verified first-parent checkpoints on `main`; the dates are UTC committer dates, not independently verified landing times. [Earlier export repairs](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The reviewed evidence does not verify an AI-attributed executable contribution retained in the project. Development provenance remains unclassified, without implying exclusively human authorship. No company relation is established by the reviewed project sources. [Canonical implementation](#source-code).

### Selection boundary

The independently usable synthesis and internal evaluation functions justify a separate entry within the Qucs-S ecosystem. This project is distinct from the Qucs-S simulator and contributes more than a Touchstone viewer. RF synthesis accuracy, solver results and exported schematics were not independently exercised for this article. [Documented workflow](#source-official).

---
name: "CORNERSTONE PDK"
aliases: ["CSPDK", "cspdk"]
description: "Photonic PDK family implementing process-specific silicon and silicon-nitride parametric cells, routing geometry and executable compact models with GDSFactory. Geometry-linked model paths and parameter guards support layout and circuit evaluation; compact-model coverage is incomplete, and some foundry reference and DRC material remains outside the public implementation."
scope:
  simulation: { ai: false }
  layout: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-coauthored commit implements parametric SiN heaters, revised gratings and circular bends with model links and parameter guards. The canonical revision retains the attributed SiN300 generation and guard logic in cells.py."
  sources: ["activity", "sin300-cells"]
  reviewedAt: '2026-12-12'
access: "MIT public implementation with GDSFactory and compact-model dependencies. Some foundry reference and DRC material is proprietary and requires separate access; model availability varies by component and platform."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical CORNERSTONE PDK implementation"
    url: "https://github.com/gdsfactory/cspdk"
    purpose: code
  - id: official
    title: "CSPDK installation, component and model documentation"
    url: "https://gdsfactory.github.io/cspdk/"
    purpose: official
  - id: sin300-cells
    title: "Retained SiN300 heater, grating and circular-bend implementation"
    url: "https://github.com/gdsfactory/cspdk/blob/79ae614d17469fc8ee81ef5e39672a44edd08ffa/cspdk/sin300/cells.py"
  - id: activity
    title: "December 6 Claude-coauthored parametric SiN cell and model integration"
    url: "https://github.com/gdsfactory/cspdk/commit/7c08716ebdb37112af155144afd08ac09a4629a6"
  - id: maintenance-earlier
    title: "November 11 bend-model path lengths derived from geometry"
    url: "https://github.com/gdsfactory/cspdk/commit/88429a9a1881a1b91ae6290e3b8b94ed87ed4427"
relations: []
---

### Scope and limits

Simulation covers executable photonic compact models and their supported circuit-evaluation integration. Layout covers process-specific parametric cells and routing geometry across silicon and silicon-nitride platforms. Compact models do not cover every component or operating condition; some foundry reference and DRC material remains proprietary and outside the public implementation. [Canonical kit](#source-code) · [Platform documentation](#source-official).

### Implementation

The kit adds process-specific building blocks and model connections to the generic GDSFactory framework. Retained SiN300 code implements parametric heaters, rectangular gratings and circular bends, including minimum-width and spacing guards. Circular-bend model integration uses arc length, and the reviewed maintenance also derives bend-model path lengths from actual geometry. Executable model and geometry operations establish the two conventional functional stages; generating layout does not independently establish circuit topology synthesis. [Cell implementation](#source-sin300-cells) · [Geometry/model correction](#source-maintenance-earlier) · [Model integration](#source-activity).

### Maintenance evidence

The November 11, 2026 main first-parent commit at 05:22:00 UTC corrects bend-model path lengths using actual geometry. The December 6 checkpoint at 21:13:34 UTC implements parametric SiN heaters, revised grating generation and circular bends with model integration and guards. These separate periods demonstrate executable model-correctness and component work; the checkpoint does not certify all model predictions or foundry rules. Dates are UTC committer dates. [Earlier correction](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The December 6 integration credits Claude Opus 5.5 as a coauthor on the parametric-cell implementation, including executable geometry, parameter guards and model links. The pinned canonical SiN300 file retains the heater and grating generation and guard logic. Assisted development rests on that code-and-retention pair, not solely on copied reference assets, regenerated snapshots or the credit trailer. Simulation and Layout remain conventional runtime operations. [Credited executable changes](#source-activity) · [Retained implementation](#source-sin300-cells).

### Selection boundary

The distinct contribution is a maintained process-specific photonic PDK family with executable cells and models, complementing the generic GDSFactory framework. Public access does not include every foundry asset or establish universal compact-model coverage. Source review supports the entry; geometry regressions, circuit-model accuracy and fabrication qualification were not independently reproduced. [Kit implementation](#source-code) · [Use and coverage](#source-official).

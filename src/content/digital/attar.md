---
name: "Attar"
aliases: []
description: "Physical-design environment with floorplanning, placement, legalization, clock-tree synthesis, global routing and timing/power analysis. PyTorch supports numerical engines on CPU or GPU; the reference workflows support implementation research, while detailed routing, design-rule checking and signoff extraction require external tools."
scope:
  layout:
    ai: false
access: "MIT Python source requiring Python 3.8+, PyTorch 2.0+ and the documented numerical dependencies. CUDA is optional; native helpers use a C++ compiler. Timing and routing require suitable design and technology inputs, including LEF/DEF and Liberty/SDC where applicable; downstream implementation tools and technology data have separate requirements."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: "code"
    title: "Canonical Attar repository"
    url: "https://github.com/RayChang987/Attar"
    purpose: code
  - id: "overview"
    title: "Attar architecture, workflow coverage and limitations"
    url: "https://github.com/RayChang987/Attar/blob/main/docs/overview.md"
    purpose: official
  - id: "license"
    title: "Attar MIT license"
    url: "https://github.com/RayChang987/Attar/blob/main/LICENSE"
  - id: "activity"
    title: "Bound global-router maze-window growth and add regression coverage"
    url: "https://github.com/RayChang987/Attar/commit/ccdc82f0786b5dd5326b42edb2033197858a0b53"
  - id: "maintenance-earlier"
    title: "Correct timing resistance units and add integration coverage"
    url: "https://github.com/RayChang987/Attar/commit/f03c065be552bb86b2547ac7f7b0cce1e3587ef3"
---

### Scope and limits

Layout covers floorplanning, placement and legalization, clock-tree synthesis, global routing, and physical timing/power analysis. Supported operations depend on the available design and technology inputs. Detailed routing, design-rule checking and signoff extraction remain outside this environment; the documented timing and placement limitations also constrain its use. [Coverage and limits](#source-overview).

### Implementation

The Python environment represents physical designs as tensors and provides executable reference engines and evaluators. PyTorch supplies numerical computation on CPU or GPU; this does not establish learned-model inference or model-directed physical-design decisions, so Layout remains conventional. [Implementation](#source-code) · [Architecture](#source-overview).

### Maintenance evidence

The December 2, 2026 change corrects resistance-unit handling in timing calculations and adds integration coverage. The December 9, 2026 change caps global-router maze-window growth to avoid excessive searches and includes a regression test. These separate correctness and routing repairs provide concrete follow-through on the reviewed first-parent default-branch history; dates use UTC committer dates. [Timing repair](#source-maintenance-earlier) · [Router repair](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution retained in the current implementation, so no development badge is assigned. Numerical use of PyTorch does not establish code authorship, and omission of a badge does not assert exclusively human development. [Project source](#source-code) · [Reviewed change](#source-activity).

### Selection boundary

The reusable contribution is an executable physical-design exploration environment with engines and evaluators, beyond its benchmark inputs. Repository code is MIT-licensed. Selection rests on source review; benchmark agreement, runtime, timing accuracy and physical results were not independently reproduced. [Project implementation](#source-code) · [License](#source-license) · [Evaluation boundaries](#source-overview).

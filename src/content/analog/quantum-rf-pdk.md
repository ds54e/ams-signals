---
name: "Quantum RF PDK"
aliases: ["quantum-rf-pdk", "qpdk"]
description: "Superconducting/RF sample PDK with resonator, Josephson-device and qubit-related layout generators, analytical models and circuit-simulation integration. It includes a graphene JoFET compact model and schematic/layout consistency checks. The implementation supports research workflows; no foundry-signoff qualification is established."
scope:
  simulation: { ai: false }
  layout: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-coauthored commit adds executable regression tests for sample Livewire placements. The canonical revision retains coordinate transforms and connected-port coincidence assertions in test_sample_livewire_placement.py."
  sources: ["dev-placement", "placement-tests"]
  reviewedAt: '2026-12-12'
access: "MIT public sample/research PDK with GDSFactory and model-specific simulation dependencies. JAX and Verilog-A/VACASK paths have their own environment requirements; no foundry-signoff claim is established."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical Quantum RF PDK implementation"
    url: "https://github.com/gdsfactory/quantum-rf-pdk"
    purpose: code
  - id: official
    title: "Quantum RF PDK component and simulation documentation"
    url: "https://gdsfactory.github.io/quantum-rf-pdk/"
    purpose: official
  - id: dev-placement
    title: "Claude-coauthored executable Livewire placement-regression tests"
    url: "https://github.com/gdsfactory/quantum-rf-pdk/commit/cb24f2c816493d56421f6055273f09f9cd9e46ac"
  - id: placement-tests
    title: "Retained coordinate transforms and connected-port assertions"
    url: "https://github.com/gdsfactory/quantum-rf-pdk/blob/b1433823a4f111a7d76998ac9cab45918b3c9bed/tests/test_sample_livewire_placement.py"
  - id: activity
    title: "December 7 schematic port-order and integration corrections"
    url: "https://github.com/gdsfactory/quantum-rf-pdk/commit/b1433823a4f111a7d76998ac9cab45918b3c9bed"
  - id: maintenance-earlier
    title: "December 3 graphene JoFET compact model and executable tests"
    url: "https://github.com/gdsfactory/quantum-rf-pdk/commit/436b8324defb9b40e09fabfdf82694e6289579ad"
relations: []
---

### Scope and limits

Simulation covers analytical models and executable circuit-simulation integration; Layout covers resonator, Josephson-device and qubit-related geometry generation. This is a superconducting/RF sample and research PDK, with no established foundry-signoff qualification. Schematic integration and layout consistency checks do not by themselves establish a separate general circuit Design operation. [Canonical implementation](#source-code) · [Documented workflow](#source-official).

### Implementation

The kit supplies reusable RF/superconducting component generators and model integration above GDSFactory. The graphene JoFET implementation provides JAX and Verilog-A/VACASK compact-model paths with tests. Sample-placement regression code reconstructs Livewire world coordinates using bounding-box centers, flips and rotations, then checks that connected ports coincide within tolerance. That test establishes a geometric consistency condition, not electrical model accuracy or fabricated-device performance. [Model implementation](#source-maintenance-earlier) · [Placement checks](#source-placement-tests) · [Components and simulation](#source-official).

### Maintenance evidence

The December 3, 2026 main first-parent commit at 13:28:57 UTC introduces the graphene JoFET compact model and its executable tests. The December 7 checkpoint at 11:15:16 UTC corrects schematic port ordering and integration behavior. This sequence records model development followed by concrete integration repairs; it is not evidence of fabrication or signoff. The dates are UTC committer dates. [Earlier model work](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The placement-regression commit credits Claude Opus 5.5 and adds executable tests, including coordinate transformation and connected-port assertions. The reviewed canonical revision retains that test file and its logic. This qualifies for assisted development even though the attributed contribution is test code; it does not attribute every component or model to AI. Both functional stages remain conventional at runtime. [Credited tests](#source-dev-placement) · [Retained implementation](#source-placement-tests).

### Selection boundary

The distinct contribution is a reusable superconducting/RF component and compact-model kit with maintained schematic/layout integration, alongside generic layout frameworks and circuit simulators. Its sample/research status remains material when selecting it for an engineering flow. Source and reported-test review supports this entry; model accuracy, simulation results and physical qualification were not independently reproduced. [Public implementation](#source-code) · [Workflow boundary](#source-official).

---
name: "VAJAX"
aliases: []
description: "JAX-based analog circuit simulator that compiles Verilog-A models through OpenVAF into executable device functions for DC, transient, AC and noise analyses. Its Python API and command-line workflow combine batched device evaluation with CPU or GPU solving, with performance dependent on circuit size and backend."
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude Code-credited commit repairs constant-propagation initialization and seeds model compilation with shared initialization-cache values. Both executable changes remain in the canonical main branch."
  sources: ["activity", "eval-builder", "model-preparation"]
  reviewedAt: "2026-12-05"
access: "Apache-2.0 Python source; requires Python 3.11+, JAX and OpenVAF integration. GPU execution needs a compatible backend; device models and compiler dependencies have separate requirements and terms."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: "code"
    title: "Canonical VAJAX repository"
    url: "https://github.com/ChipFlow/vajax"
    purpose: "code"
  - id: "official"
    title: "Official VAJAX documentation"
    url: "https://docs.chipflow.io/vajax/"
    purpose: "official"
  - id: "overview"
    title: "VAJAX installation, analyses and workload-dependent performance"
    url: "https://github.com/ChipFlow/vajax/blob/2dfc4072cc8a00bef4e5773619dbda3e9a413220/README.md"
  - id: "engine"
    title: "Retained circuit parsing and electrical analysis API"
    url: "https://github.com/ChipFlow/vajax/blob/2dfc4072cc8a00bef4e5773619dbda3e9a413220/vajax/analysis/engine.py"
  - id: "activity"
    title: "March 30 constant-propagation repair with explicit Claude Code credit"
    url: "https://github.com/ChipFlow/vajax/commit/5ae5deefa600e037ba8891d2e033b425cdddcd3b"
  - id: "eval-builder"
    title: "Retained constant-propagation initialization in the evaluation builder"
    url: "https://github.com/ChipFlow/vajax/blob/2dfc4072cc8a00bef4e5773619dbda3e9a413220/openvaf_jax/codegen/function_builder.py"
  - id: "model-preparation"
    title: "Retained shared-cache seeding of compiled device evaluation"
    url: "https://github.com/ChipFlow/vajax/blob/2dfc4072cc8a00bef4e5773619dbda3e9a413220/vajax/analysis/openvaf_models.py"
  - id: "convergence-fix"
    title: "February 7 diode-limiting initialization and current-source stamping repairs"
    url: "https://github.com/ChipFlow/vajax/commit/9cb4a70e1a83f3e0bc23a62f10628d8d235d401b"
  - id: "history"
    title: "Default-branch history at the reviewed April 7 head"
    url: "https://github.com/ChipFlow/vajax/commits/2dfc4072cc8a00bef4e5773619dbda3e9a413220"
---

### Scope and limits

Verilog-A compilation and numerical electrical analysis establish Simulation. JAX compilation, vectorization and constant propagation are conventional numerical/compiler operations; the inspected execution path does not establish runtime AI. GPU benefits depend on workload and backend, and model compatibility requires the supported OpenVAF path. [Analysis API](#source-engine) · [Setup and performance limits](#source-overview).

### Implementation

CircuitEngine parses circuit inputs, prepares compiled device models and exposes DC sweeps, transient, AC and noise results. The OpenVAF translation path builds JAX evaluation functions and specializes them using shared parameters and initialization-cache values. [Circuit engine](#source-engine) · [Evaluation builder](#source-eval-builder) · [Model preparation](#source-model-preparation).

### Maintenance evidence

February 7, 2026 repairs the first Newton iteration's limiting initialization and current-source vector stamping. March 30 repairs constant-propagation initialization order and adds shared-cache seeding, demonstrating later technical work on a different part of the simulator. [Convergence repair](#source-convergence-fix) · [Compiler repair](#source-activity).

The activity checkpoint is 5ae5deefa600e037ba8891d2e033b425cdddcd3b, committed March 30, 2026 at 06:29:42 UTC. Following parent zero from the reviewed main head 2dfc4072cc8a00bef4e5773619dbda3e9a413220 reaches it after ten steps; it is an actual first-parent implementation commit. Later logging, formatting and dependency changes are not the basis of this checkpoint. The latest reviewed head is April 7, so this review does not imply continued changes after April. [Checkpoint](#source-activity) · [Pinned history](#source-history).

### Development provenance

The checkpoint explicitly credits Claude Code v2.1.81 and identifies its model in a Co-developed-by trailer. Its diff moves constant-propagation setup after the base initializer and seeds known values from shared device caches. Both changes remain at the reviewed main head, supporting AI-assisted development for these contributions without attributing unrelated code or dependencies. [Credited diff](#source-activity) · [Retained initialization](#source-eval-builder) · [Retained cache logic](#source-model-preparation).

### Selection boundary

The distinct contribution is an executable Verilog-A-to-JAX compilation and simulation path with batched device evaluation. Selection rests on inspected implementation and separate maintenance periods; published convergence and speed comparisons were not independently rerun. [Implementation](#source-model-preparation) · [Project overview](#source-overview).

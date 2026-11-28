---
name: "EVAS"
description: "Event-driven behavioral Verilog-A simulator that accepts Spectre-style testbenches and produces transient waveforms and machine-readable lint diagnostics. Its Rust engine evaluates voltage-mode behavioral models; it does not solve transistor-level SPICE networks through KCL/MNA."
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited on merged voltage-contribution classification code and a repair to the executable parser tests. The corrected implementation and tests remain in the canonical project."
  sources: ["development-fix", "development-test-fix", "development-retained"]
  reviewedAt: '2026-10-18'
access: "The evas-sim Python package with its Rust core; compatible wheels or a Rust build environment."
addedAt: "2026-09-05"
reviewedAt: "2026-10-18"
sources:
  - id: "website"
    title: "Official EVAS documentation"
    url: "https://evas.tokenzhang.com/"
    purpose: "official"
  - id: "code"
    title: "Public project implementation"
    url: "https://github.com/Arcadia-1/EVAS"
    purpose: "code"
  - id: "package"
    title: "Independently published evas-sim package"
    url: "https://pypi.org/project/evas-sim/"
  - id: "evas-cli-py"
    title: "Simulation and lint CLI"
    url: "https://github.com/Arcadia-1/EVAS/blob/6cb6fa7a7dac70fc0d4120126d8cf74258e6637b/evas/cli.py"
  - id: "pyproject-toml"
    title: "Package identity and build"
    url: "https://github.com/Arcadia-1/EVAS/blob/6cb6fa7a7dac70fc0d4120126d8cf74258e6637b/pyproject.toml"
  - id: "readme-md"
    title: "Voltage-mode behavioral scope"
    url: "https://github.com/Arcadia-1/EVAS/blob/6cb6fa7a7dac70fc0d4120126d8cf74258e6637b/README.md"
  - id: "meaningful-implementation"
    title: "Reviewed substantive implementation or technical maintenance"
    url: "https://github.com/Arcadia-1/EVAS/commit/5a3925103bb6d8cc7c0a60541b98d0160c4d607d"
  - id: "development-fix"
    title: "Claude-credited driven-node classification repair"
    url: "https://github.com/Arcadia-1/EVAS/commit/0ef7004f833106f387e5f5cc3cbeee7f2daf7f10"
  - id: "development-test-fix"
    title: "Claude-credited executable parser-test repair"
    url: "https://github.com/Arcadia-1/EVAS/commit/7fe8e4d0e3e16f71b9d4814a6933ae26215b0099"
  - id: "development-retained"
    title: "Retained driven-node classification implementation"
    url: "https://github.com/Arcadia-1/EVAS/blob/6cb6fa7a7dac70fc0d4120126d8cf74258e6637b/evas/simulator/rust_program.py"
---

### Independent tool

EVAS has its own repository, versioned `evas-sim` package, documentation and release lifecycle. The CLI accepts behavioral Verilog-A plus Spectre-style stimuli and writes transient CSVs, logs and plots. Static lint can emit machine-readable diagnostics. vaBench consumes this tool; it is not just a benchmark-internal alias. [Documentation](#source-website) · [Package](#source-package) · [CLI](#source-evas-cli-py)

### Simulation scope

The implemented engine is event-driven and voltage-mode, with a required Rust backend. It is not a KCL/MNA circuit solver or general SPICE replacement. Behavioral AC/noise helpers do not establish transistor-level small-signal/noise equivalence. Simulation is the user-facing purpose; the tool itself does not reason, generate models or autonomously optimize circuits. [Scope](#source-readme-md) · [Build contract](#source-pyproject-toml)

### Scope classification

Running behavioral Verilog-A transient models and producing waveform data is the central user-facing operation. The internal compiler serves simulation, not circuit design. [Reviewed source](#source-readme-md).

Event-driven behavioral Verilog-A execution is conventional Simulation. Being available to an agent does not introduce AI into the simulator. [AI/stage evidence](#source-readme-md).

### Development provenance

Claude is credited on merged voltage-contribution classification code and a repair to the executable parser tests. The corrected implementation and tests remain in the canonical project. The reviewed implementation checkpoint is 5a39251, the merge of pull request #122 (Spectre event-timer residual fix); cosmetic and automated commits do not establish freshness. [Reviewed checkpoint](#source-meaningful-implementation) [Claude-credited driven-node classification repair](#source-development-fix) · [Claude-credited executable parser-test repair](#source-development-test-fix) · [Retained driven-node classification implementation](#source-development-retained).

---
name: "LabEquipmentController"
aliases: ["Lab Equipment Controller"]
description: "Instrument-control application and library with an AI assistant that connects model decisions to bench commands, measurements, screenshots and test-script generation. Compatible instruments and model-provider setup are required; repeated sweeps are proposed as scripts that the user explicitly runs."
scope:
  control: { ai: true }
  acquisition: { ai: true }
  analysis: { ai: true }
  test: { ai: true }
access: "MIT; requires the supported application or .NET environment, compatible instruments and their network or serial connections. The AI path requires configured model-provider access and credentials where applicable. Repeated measurement sweeps are generated as scripts for the user to run explicitly; hardware availability and supported instrument commands constrain execution."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical LabEquipmentController application and library"
    url: "https://github.com/EECSB/LabEquipmentController"
    purpose: code
  - id: activity
    title: "Implement AI assistant, providers, tool execution, MCP integration and tests"
    url: "https://github.com/EECSB/LabEquipmentController/commit/73df58e482b59984fdaf354a117902521b804b8a"
  - id: maintenance-earlier
    title: "Repair VXI-11 synchronization after late replies with fake-instrument regression coverage"
    url: "https://github.com/EECSB/LabEquipmentController/commit/849a0dc84eb4f0547c15b2b3d619e404d8f0b2f4"
  - id: license
    title: "LabEquipmentController MIT license"
    url: "https://github.com/EECSB/LabEquipmentController/blob/master/LICENSE"
  - id: architecture
    title: "Application, library and assistant architecture"
    url: "https://github.com/EECSB/LabEquipmentController/blob/master/docs/ARCHITECTURE.md"
  - id: bench-runner
    title: "Implemented assistant bench tool runner"
    url: "https://github.com/EECSB/LabEquipmentController/blob/master/Core/Ai/Assistant/BenchToolRunner.cs"
---

### Scope and limits

The implemented assistant connects model decisions to instrument commands and measurement requests, supporting runtime AI in Control and Acquisition. Interpretation of returned bench information and generated test scripts support Analysis and Test. These optional paths require model-provider configuration and compatible instruments; repeated sweeps are proposed as scripts that the user explicitly runs. [Assistant implementation](#source-activity) · [Bench operations](#source-bench-runner).

### Implementation

The application and library expose instrument discovery, command execution and measurement workflows. The assistant's bench tool runner connects provider responses to commands, measurements, screenshots and generated scripts, rather than merely exposing an MCP endpoint. Supported network or serial connections and instrument commands bound the usable hardware path. The project uses the MIT license. [Architecture](#source-architecture) · [Tool runner](#source-bench-runner) · [Supported application interfaces](#source-code) · [License](#source-license).

### Maintenance evidence

The September 20, 2026 first-parent change on `master` repairs VXI-11 synchronization after late replies and adds fake-instrument regression coverage. The November 8, 2026 change adds substantial assistant implementation, model providers, tool execution, MCP integration and tests. These separate changes show transport correctness work followed by an executable assistant path; dates are UTC committer dates. [Transport repair](#source-maintenance-earlier) · [Assistant integration](#source-activity).

### Development provenance

The reviewed evidence does not establish a credited AI contribution to retained executable project code. An implemented AI assistant and MCP integration describe runtime functionality, not software-development provenance; no development label is assigned. [Canonical implementation](#source-code) · [Reviewed assistant change](#source-activity).

### Selection boundary

The reusable contribution combines instrument operations with a model-directed bench workflow and explicit script execution for repeated procedures. Selection is grounded in the implemented tool runner and transport maintenance. Review did not independently operate instruments or evaluate model-generated commands, interpretations or scripts. [Bench integration](#source-bench-runner) · [Instrument regression evidence](#source-maintenance-earlier).

---
name: "VCD Analyzer"
aliases: ["VcdAnalyzer", "vcd-analyzer"]
description: "Single-file Python command-line tool with an optional Rust-compiled native index engine for querying Verilog VCD waveforms, searching signal transitions and slicing time windows. Built for fast scriptable RTL debugging and external agent workflows rather than interactive GUI browsing."
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "AI-attributed commit implemented the --output file redirection option, 1 MiB terminal output cap and wide-vector decimal formatting across the CLI and bundled single-file release, with matching verification tests retained in HEAD."
  sources: ["dev-output-commit", "dev-retained-cli", "dev-retained-output"]
  reviewedAt: "2026-12-05"
access: "MIT-licensed Python implementation with optional Rust native indexer; reads VCD traces produced by external RTL simulators."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical VCD Analyzer repository"
    url: "https://github.com/neveltyc/VcdAnalyzer"
    purpose: code
  - id: activity
    title: "Remove redundant tuning and test-hook environment variables"
    url: "https://github.com/neveltyc/VcdAnalyzer/commit/530de00a035019abc707ce0987a60c7dc9139345"
  - id: index
    title: "VCD indexing engine implementation"
    url: "https://github.com/neveltyc/VcdAnalyzer/blob/530de00a035019abc707ce0987a60c7dc9139345/src/index.py"
  - id: dev-output-commit
    title: "AI-attributed commit adding --output file redirection and terminal cap"
    url: "https://github.com/neveltyc/VcdAnalyzer/commit/3e2b04fdf5697927a23b70cae7006da9d64cc314"
  - id: dev-retained-cli
    title: "Retained CLI argument handling"
    url: "https://github.com/neveltyc/VcdAnalyzer/blob/530de00a035019abc707ce0987a60c7dc9139345/src/cli.py"
  - id: dev-retained-output
    title: "Retained output destination formatting module"
    url: "https://github.com/neveltyc/VcdAnalyzer/blob/530de00a035019abc707ce0987a60c7dc9139345/src/output.py"
---

### Scope and limits

VCD indexing, conditional signal search, summary extraction and time-window slicing serve conventional Verification debugging. Although designed to pair well with external coding agents, VCD Analyzer executes deterministic parsing and query commands without embedding a runtime AI model. [Index engine](#source-index).

### Maintenance evidence

Maintained since May 2026 across multiple releases through v1.6.2, November 10, 2026 commits on `main` improved candidate-block indexing and simplified runtime configuration by dropping five tuning and test-hook environment variables. [Refactor commit](#source-activity).

### Development provenance

Commit `3e2b04fdf5697927a23b70cae7006da9d64cc314` carries an explicit AI co-author trailer and added `--output FILE`, a 1 MiB terminal cap and unified wide-vector decimal formatting across `src/cli.py`, `src/output.py` and the single-file bundle, retained in `main`. [Attributed commit](#source-dev-output-commit) · [Retained CLI](#source-dev-retained-cli) · [Retained output module](#source-dev-retained-output).

### Selection boundary

VCD Analyzer offers a zero-dependency single-file VCD query CLI with optional Rust native indexing tailored to non-interactive RTL debug loops, distinct from full scripting languages like WAL or GUI viewers. Source inspection only; no VCD traces were parsed locally.

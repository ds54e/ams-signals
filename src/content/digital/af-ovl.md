---
name: "af_ovl"
aliases: []
description: "OVL-derived assertion-checker compatibility work for digital verification, with executable population-count and unknown-value checks plus Icarus pass/fail tests. This is not an official Accellera release; implemented checker paths and tested coverage are partial."
scope:
  verification:
    ai: false
access: "Apache-2.0 public source; supported HDL simulators are required, with Icarus pass/fail tests and incomplete simulator coverage."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: [{"company": "asfigo", "kind": "organization-named-in-source", "source": "impl-header"}]
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/AsFigo/af_ovl"
    purpose: code
  - id: "activity"
    title: "Latest reviewed meaningful first-parent implementation"
    url: "https://github.com/AsFigo/af_ovl/commit/4998fa97a8c4a9e8a080cd81bfa83397e7f93f19"
  - id: "license"
    title: "Apache-2.0 license"
    url: "https://github.com/AsFigo/af_ovl/blob/4998fa97a8c4a9e8a080cd81bfa83397e7f93f19/LICENSE"
  - id: "impl-header"
    title: "Checker implementation and AsFigo attribution header"
    url: "https://github.com/AsFigo/af_ovl/blob/4998fa97a8c4a9e8a080cd81bfa83397e7f93f19/af_ovl/sv2012/af_ovl_bits_logic.v"
  - id: "tests"
    title: "Icarus pass/fail simulation targets"
    url: "https://github.com/AsFigo/af_ovl/blob/4998fa97a8c4a9e8a080cd81bfa83397e7f93f19/af_tests/ovl_bits/Makefile"
  - id: "readme"
    title: "Project lineage and checker coverage"
    url: "https://github.com/AsFigo/af_ovl/blob/4998fa97a8c4a9e8a080cd81bfa83397e7f93f19/README.md"
---

### Implementation

The SystemVerilog checker implements population-count and unknown-value checks, with Icarus pass/fail simulation targets. This is conventional Verification. The pinned implementation header names AsFigo and the authors, supporting the limited organization-named-in-source relation. [Implementation header](#source-impl-header) · [Tests](#source-tests).

### Scope and limits

This is not an official Accellera release. The reviewed README reports 55 checkers elaborating but only seven with pass/fail tests; several plain-Verilog paths remain unimplemented, and Verilator is not yet tested. Elaboration alone is not functional coverage, and these results do not establish complete OVL support. No qualifying AI-development attribution was established in the supplied review. [Status and lineage](#source-readme) · [License](#source-license).

### Maintenance evidence

The November 8, 2026 first-parent checkpoint fixes simulator compatibility and adds explicit warnings for unimplemented checker paths. No published GitHub release was established in the supplied review. [Checkpoint](#source-activity).

---
name: "RustSys"
aliases: []
description: "SystemVerilog synthesis and verification tools implemented in Rust, with standard-cell mapping, lint and formal equivalence checking. Elaborated interface inspection supports integration, while supported language semantics and technology libraries constrain synthesis and proof results."
scope:
  synthesis:
    ai: false
  verification:
    ai: false
access: "Apache-2.0 public source; the Rust build and suitable technology libraries are required for the corresponding synthesis flows."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/lab-emi/RustSys"
    purpose: code
  - id: "activity"
    title: "Latest reviewed meaningful first-parent implementation"
    url: "https://github.com/lab-emi/RustSys/commit/b8694ba3698def78d56691313f6fedc2e73f2464"
  - id: "license"
    title: "Apache-2.0 license"
    url: "https://github.com/lab-emi/RustSys/blob/b8694ba3698def78d56691313f6fedc2e73f2464/LICENSE"
  - id: "synthesis"
    title: "Synthesis and standard-cell mapping implementation"
    url: "https://github.com/lab-emi/RustSys/blob/b8694ba3698def78d56691313f6fedc2e73f2464/crates/engines/rustsys/src/lib.rs"
  - id: "verification"
    title: "Lint, equivalence and interface inspection"
    url: "https://github.com/lab-emi/RustSys/blob/b8694ba3698def78d56691313f6fedc2e73f2464/crates/apps/rustsys-cli/src/verify.rs"
---

### Implementation

The engine implements synthesis and standard-cell mapping. CLI verification exposes lint and formal equivalence checks alongside read-only interface inspection. These are conventional Synthesis and Verification operations; frontend parsing and inspection do not establish a separate Design workflow. [Synthesis engine](#source-synthesis) · [Verification CLI](#source-verification).

### Scope and limits

Technology libraries and supported SystemVerilog semantics constrain results. Synthesis timing does not establish placement, routing or Layout. Performance comparisons remain project-reported and were not independently reproduced. No qualifying AI-development attribution or published GitHub release was established in the supplied review. [Implementation](#source-synthesis) · [License](#source-license).

### Maintenance evidence

The December 12, 2026 first-parent checkpoint implements elaborated RTL-interface extraction. This is an executable inspection improvement, separate from the earlier mapping, repacking and timing-quality optimization work. [Checkpoint](#source-activity).

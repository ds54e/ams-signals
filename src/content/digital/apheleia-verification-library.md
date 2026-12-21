---
name: "Apheleia Verification Library"
aliases: []
description: "Python and cocotb verification library providing constrained variables, coverage and scoreboards for digital testbenches. Its SystemVerilog UVM bridge coordinates phases and test completion across both environments, while floating-point variables support numerical stimulus without providing an analog circuit solver."
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is coauthor-credited on the executable AVL/UVM phase bridge; the Python bridge and SystemVerilog conduit remain in the reviewed main branch."
  sources:
    - uvm-bridge-credit
    - retained-uvm-bridge
  reviewedAt: '2026-12-21'
access: "MIT-licensed source requiring cocotb and a compatible HDL simulator; mixed AVL/UVM testbenches also require a UVM source tree."
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
relations:
  - company: cadence
    kind: organization-named-in-source
    source: industry-support
sources:
  - id: code
    title: "Canonical Apheleia Verification Library repository"
    url: "https://github.com/projectapheleia/avl"
    purpose: code
  - id: activity
    title: "Add reduced-precision floating-point variables and repair solution decoding"
    url: "https://github.com/projectapheleia/avl/commit/ea191eb5ee1b77c97aad5941e6c46028a3daac4e"
  - id: memory-factory-override
    title: "Enable factory overrides for verification memory objects"
    url: "https://github.com/projectapheleia/avl/commit/91fee00413412a8679e1c88683c441afb54dcaab"
  - id: uvm-bridge-credit
    title: "Claude-credited integration of AVL and UVM testbench phases"
    url: "https://github.com/projectapheleia/avl/commit/a832d7cacc50d8971c0925d7229c4b054299bba9"
  - id: retained-uvm-bridge
    title: "Retained Python UVM phase coordination"
    url: "https://github.com/projectapheleia/avl/blob/af1ea2a9a962f5a7b6b6c0b7c1aa54ac5ccd076c/avl/_core/uvm.py"
  - id: uvm-conduit
    title: "SystemVerilog UVM phase and error conduit"
    url: "https://github.com/projectapheleia/avl/blob/af1ea2a9a962f5a7b6b6c0b7c1aa54ac5ccd076c/avl/rtl/avl_uvm.sv"
  - id: floating-point-variables
    title: "Constrained floating-point verification variables"
    url: "https://github.com/projectapheleia/avl/blob/af1ea2a9a962f5a7b6b6c0b7c1aa54ac5ccd076c/avl/_core/float.py"
  - id: industry-support
    title: "Project overview and Cadence industry support statement"
    url: "https://github.com/projectapheleia/avl/blob/af1ea2a9a962f5a7b6b6c0b7c1aa54ac5ccd076c/README.md#-industry-support"
  - id: project-license
    title: "MIT license for AVL"
    url: "https://github.com/projectapheleia/avl/blob/af1ea2a9a962f5a7b6b6c0b7c1aa54ac5ccd076c/LICENSE"
---

### Scope and limits

AVL supports conventional Verification through cocotb testbenches, constraints, coverage and scoreboards. The mixed testbench route requires a compatible simulator and UVM; reduced-precision floating-point formats do not establish runtime machine learning, continuous-time simulation or general analog accuracy. [Project overview](#source-industry-support) · [Floating-point variables](#source-floating-point-variables).

### Implementation

The Python UVM bridge aligns component phases with the packaged SystemVerilog conduit, coordinates objections and completion, and fails the cocotb test when UVM reports errors. These operations exercise the DUT rather than authoring it. [Python bridge](#source-retained-uvm-bridge) · [SystemVerilog conduit](#source-uvm-conduit).

### Maintenance evidence

The November 30, 2026 memory change enables factory overrides and adds a working example. The December 15 meaningful checkpoint adds ml_dtypes-backed floating-point formats and corrects solution decoding, demonstrating technical follow-through across separate periods. [Memory overrides](#source-memory-factory-override) · [Floating-point maintenance](#source-activity).

### Development provenance

The December 13 UVM bridge commit explicitly credits Claude with an Anthropic coauthor address. Its executable Python bridge and SystemVerilog conduit are integrated and retained at the reviewed main-branch revision; this supports AI-assisted development independently of conventional Verification execution. [Credited contribution](#source-uvm-bridge-credit) · [Retained bridge](#source-retained-uvm-bridge) · [Retained conduit](#source-uvm-conduit).

### Selection boundary

Reusable numerical verification variables and mixed Python/SystemVerilog phase coordination provide a distinct testbench workflow. The pinned README explicitly names Cadence supporting customers who use AVL, establishing only organization-named-in-source, not development or maintenance ownership. Source inspection did not execute a simulator or reproduce verification results. [Industry support](#source-industry-support) · [License](#source-project-license).

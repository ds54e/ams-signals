---
name: pyuvm
aliases:
- Python UVM
description: Implements widely used UVM concepts in Python on top of cocotb, including components, factory, phasing, TLM, sequences and a developing register layer. The project deliberately does not claim complete IEEE 1800.2 coverage; its documentation identifies remaining register-model gaps and unimplemented UVM memory functionality.
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude is credited for implementing the executable SimpleMem UVM-agent example and simulator build integration. The canonical project retains the example and build targets.
  sources:
  - development-implementation-20261018
  - development-retained-20261018
  reviewedAt: '2026-10-18'
access: Open-source Python package installable with pip; cocotb supplies simulator interaction and scheduling.
addedAt: '2026-09-14'
reviewedAt: '2026-12-20'
relations:
- company: siemens-eda
  kind: organization-named-in-source
  source: readme
sources:
- id: code
  title: Canonical pyuvm repository
  url: https://github.com/pyuvm/pyuvm
  purpose: code
- id: readme
  title: README at the reviewed revision
  url: https://github.com/pyuvm/pyuvm/blob/fb7b268d0a16ab964805f86d8715f8d862e9518c/README.md
- id: activity
  title: Adopt src package layout
  url: https://github.com/pyuvm/pyuvm/commit/f8355f3590142c26309eedc141fd7856552feaf7
- id: development-implementation-20261018
  title: AI-credited executable implementation
  url: https://github.com/pyuvm/pyuvm/commit/bba9478c7284499f329f0eac4a863ea341996533
- id: development-retained-20261018
  title: Retained executable code at the reviewed canonical head
  url: https://github.com/pyuvm/pyuvm/blob/f875bd3d2cee0cc66ae2c004f0da607eb5afcd1d/Makefile
- id: website
  title: Official project website and documentation
  url: https://pyuvm.readthedocs.io/en/latest/
  purpose: official
- id: queue-wakeup-repair
  title: Forward peek wakeups to waiting queue consumers
  url: https://github.com/pyuvm/pyuvm/commit/90177fff90bcb6432d522a8f51171c7c8b727107
---

### Scope and limits

The current IEEE 1800.2 coverage table still marks UVM Memory unimplemented and describes backdoor, byte-access and field-access gaps in register support. The project is a practical Python UVM implementation, not a claim of complete standards parity. [Coverage table](#source-readme).

### Implementation

pyuvm implements common UVM objects/components, factory, phasing, TLM, sequences and register-model functionality in Python, using cocotb for simulator interaction and event scheduling. These are conventional Verification operations. [Current implementation overview](#source-readme).

### Maintenance evidence

The August 31, 2026 packaging change moved the implementation into a src layout and adjusted build, documentation and tooling paths. [Packaging update](#source-activity).

On December 18, 2026 UTC, a queue repair corrected wakeup starvation: a blocked UVMQueue.peek() could consume the put_nowait() wakeup without notifying a waiting get(), leaving a nonempty queue stalled. The implementation now forwards that wakeup, with a cocotb regression. This December branch repair is separate from the August 5.0.0 release; no December release is established. [Queue correction and regression](#source-queue-wakeup-repair).

### Development provenance

Claude is credited for implementing the executable SimpleMem UVM-agent example and simulator build integration. The canonical project retains the example and build targets. This supports AI-assisted development. [AI-credited executable implementation](#source-development-implementation-20261018) · [Retained executable code at the reviewed canonical head](#source-development-retained-20261018).

### Selection boundary

The [reviewed README](#source-readme) names Siemens EDA in its copyright statement and acknowledges the company's support.

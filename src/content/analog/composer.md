---
name: "COmPOSER"
aliases: []
description: "RF and mm-wave IC synthesizer that links LNA and PA specifications to initial sizing, learned passive-element dimension selection, placement, routing and connected power-delivery GDS generation. Public workflows run on a mock PDK and require Gurobi for placement; foundry-qualified data, trained models and electrical sign-off remain separate."
scope:
  design:
    ai: true
  layout:
    ai: false
access: "BSD-3-Clause Python implementation; placement requires Gurobi, and production flows require user-supplied PDK data and trained models."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
sources:
  - id: code
    title: "Canonical COmPOSER repository"
    url: "https://github.com/UMN-EDA/COmPOSER"
    purpose: code
  - id: website
    title: "Official COmPOSER project site"
    url: "https://umn-eda.github.io/COmPOSER/"
    purpose: official
  - id: paper
    title: "COmPOSER preprint on arXiv"
    url: "https://arxiv.org/abs/2603.20486"
    purpose: paper
  - id: activity
    title: "Enable connected PDN routing across examples"
    url: "https://github.com/UMN-EDA/COmPOSER/commit/5f74f94bf8c92e07fe895bbfb2939defc3984169"
  - id: earlier
    title: "Fix relative model save path"
    url: "https://github.com/UMN-EDA/COmPOSER/commit/fb38c17fc79922a520801d6c53a101b6b30386b5"
---

### Scope and limits

Design carries runtime AI because learned models guide passive-element dimension selection during RF circuit synthesis; physical placement, routing and power-delivery GDS generation are conventional and recorded under Layout. Public examples rely on a mock PDK and do not substitute for foundry sign-off or electromagnetic verification. [Project site](#source-website) · [Preprint](#source-paper).

### Maintenance evidence

May 11, 2026 fixed relative model output paths after the initial release, and September 4, 2026 enabled connected power-delivery network routing across all examples on `main`. [Earlier fix](#source-earlier) · [Connected PDN routing](#source-activity).

### Selection boundary

Alongside circuit-level optimizers such as COBRA, COmPOSER adds an end-to-end RF LNA and PA path connecting learned passive sizing through physical placement and connected PDN GDS export. Source inspection only; no Gurobi placement or RF verification flow was independently rerun. Development provenance was not assigned without credited retained-code attribution.

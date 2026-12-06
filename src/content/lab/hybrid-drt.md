---
name: "hybrid-drt"
aliases: ["hybdrt"]
description: "Python toolkit for probabilistic relaxation-time and phasance-distribution analysis of measured electrochemical impedance and chronopotentiometry records, including uncertainty-aware peak interpretation. Its experimental research methods combine time- and frequency-domain data through numerical fitting; the reviewed workflow analyzes exported measurements without configuring instruments or acquiring live samples."
scope:
  analysis:
    ai: false
access: "BSD-3-Clause Python package requiring Python 3.11 or newer and scientific dependencies; installation includes mittag-leffler, with optional galvani for EC-Lab binary records; exported measurements suffice."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: code
    title: "Canonical hybrid-drt repository"
    url: "https://github.com/jdhuang-csm/hybrid-drt"
    purpose: code
  - id: readme
    title: "Probabilistic DRT, DOP and joint-domain methods and limitations"
    url: "https://github.com/jdhuang-csm/hybrid-drt/blob/e01dba1bf5f02fa6b63c82169c0652a5a695344d/README.md"
  - id: activity
    title: "Integrate step-aware chronological filtering and EC-Lab reader fixes"
    url: "https://github.com/jdhuang-csm/hybrid-drt/commit/79c8cdc61de18c93c78590263358af728a8063f1"
  - id: maintenance-earlier
    title: "Replace removed NumPy integration calls with trapezoid"
    url: "https://github.com/jdhuang-csm/hybrid-drt/commit/d9395151d71b0cb4ba21e844aa3dcbda1c7c4f45"
  - id: fitting
    title: "Implemented chrono, EIS and hybrid fitting entry points"
    url: "https://github.com/jdhuang-csm/hybrid-drt/blob/e01dba1bf5f02fa6b63c82169c0652a5a695344d/hybdrt/models/drt1d.py"
  - id: package
    title: "Python version, license and package dependencies"
    url: "https://github.com/jdhuang-csm/hybrid-drt/blob/e01dba1bf5f02fa6b63c82169c0652a5a695344d/setup.py"
  - id: agent-guidance
    title: "Repository instructions for coding agents"
    url: "https://github.com/jdhuang-csm/hybrid-drt/blob/e01dba1bf5f02fa6b63c82169c0652a5a695344d/.github/copilot-instructions.md"
  - id: history
    title: "Canonical history through the reviewed main head"
    url: "https://github.com/jdhuang-csm/hybrid-drt/commits/e01dba1bf5f02fa6b63c82169c0652a5a695344d/"
---

### Scope and limits

Analysis covers measured EIS and chronopotentiometry records, joint-domain fitting, distributions of relaxation times (DRT) and phasances (DOP), and probabilistic interpretation of peaks. These are numerical electrochemical inference methods; the reviewed workflow does not establish a runtime AI agent, live acquisition or instrument control. The maintainer explicitly describes the implementation as experimental and subject to change. [Methods and limitations](#source-readme) · [Implemented fitting](#source-fitting).

### Implementation

The `fit_chrono`, `fit_eis` and `fit_hybrid` entry points accept time/current/voltage arrays or frequency/complex-impedance arrays and feed a hierarchical Bayesian fitting core. The hybrid path combines the two measurement domains with separate error structures and weighting. Its reusable contribution is analysis of supplied measurements, not the physical measurement protocol described in associated research. [Fitting entry points](#source-fitting) · [Package requirements](#source-package).

### Maintenance evidence

January 8, 2026 replaced removed NumPy integration calls across numerical routines. The May 14, 2026 integration fixes chronological filtering at step boundaries, improves EC-Lab reader handling and includes preprocessing regressions. Both are verified first-parent commits on default branch `main`, with dates taken from UTC committer timestamps. [NumPy compatibility repair](#source-maintenance-earlier) · [Filtering and reader integration](#source-activity).

### Development provenance

The repository contains Copilot instructions, but instructions for an agent do not credit retained executable code. The reviewed README, recent canonical commit messages and trailers, and available pull-request descriptions did not establish a qualifying AI contribution; the development label is therefore omitted without asserting exclusively human authorship. [Agent instructions](#source-agent-guidance) · [Project description](#source-readme) · [History](#source-history).

### Selection boundary

Joint time/frequency-domain estimation, DOP handling and uncertainty-aware peak interpretation distinguish this package from DearEIS's integrated GUI and EISAP's batch campaign interface. Its independently usable array-based fitting entry points justify an Analysis listing without adding Control or Acquisition from the associated experimental methods. [Methods](#source-readme) · [Fitting API](#source-fitting). Source inspection only; upstream numerical experiments were not reproduced.

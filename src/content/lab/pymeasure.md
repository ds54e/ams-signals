---
name: "PyMeasure"
aliases: []
description: "Python tools for instrument control, acquisition and repeatable laboratory procedures. Drivers and adapters support measurements while the experiment framework queues procedures and records results; its GUI also reopens saved experiment files and plots their recorded data."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for the HP856Xx amplitude-unit conversion repair and protocol tests in PR #1539. The side-branch contribution was integrated by first-parent merge 860d6e1faeeaf5b0aca96263ee893011d8a28b12 and remains in hp856Xx.py."
  sources: [development-credit, development-retained, development-integration]
  reviewedAt: '2026-12-14'
access: "MIT; usable interfaces depend on installed adapters and instruments."
addedAt: "2026-11-24"
reviewedAt: '2026-12-14'
sources:
  - id: website
    title: "Project documentation"
    url: "https://pymeasure.readthedocs.io/en/latest/"
    purpose: official
  - id: code
    title: "Canonical project source"
    url: "https://github.com/pymeasure/pymeasure"
    purpose: code
  - id: activity
    title: "December 9 sequencer allowlisted expression evaluator"
    url: "https://github.com/pymeasure/pymeasure/commit/0c532c5e40c5ed132cbf83a13567a8f0ff968db7"
  - id: prior-activity
    title: "Reviewed implementation or test change"
    url: "https://github.com/pymeasure/pymeasure/commit/02dba75b377b76dbdabb154b86423e61f8f3cfbe"
  - id: saved-experiments
    title: "Loading saved experiment results into the plotting GUI"
    url: "https://github.com/pymeasure/pymeasure/blob/02da8edb7d7a22d3662911f842dfe4c433631b4c/pymeasure/display/windows/managed_window.py"
  - id: instro-publisher
    title: "Optional Instro integration for publishing PyMeasure instrument traffic"
    url: "https://github.com/nominal-io/instro/blob/6fa91f45f5d178ab0013d9146143603e9df0a505/packages/instro-pymeasure/instro/pymeasure/wrapper.py"
  - id: related-qcodes-dond
    title: "QCoDeS parameter sweep and dataset orchestration"
    url: "https://github.com/microsoft/Qcodes/blob/a8443cda5f1df38fd4c8d5403104e89de7ace42a/src/qcodes/dataset/dond/do_nd.py"
  - id: sequencer-evaluator
    title: "PR 1612 sequencer expression evaluator and tests"
    url: "https://github.com/pymeasure/pymeasure/pull/1612"
  - id: hp-conversion
    title: "PR 1539 HP856Xx amplitude-unit conversion correction"
    url: "https://github.com/pymeasure/pymeasure/pull/1539"
  - id: development-credit
    title: "Claude-credited executable correction"
    url: "https://github.com/pymeasure/pymeasure/commit/8a49332c66db37e28ffb29818788f15769eb4bb7"
  - id: development-retained
    title: "Retained credited implementation"
    url: "https://github.com/pymeasure/pymeasure/blob/0c532c5e40c5ed132cbf83a13567a8f0ff968db7/pymeasure/instruments/hp/hp856Xx.py"
  - id: development-integration
    title: "First-parent integration of credited correction"
    url: "https://github.com/pymeasure/pymeasure/commit/860d6e1faeeaf5b0aca96263ee893011d8a28b12"
---

### Scope and limits

Host-side scheduling does not replace hardware trigger alignment, settling checks or an instrument-defined aperture.

The [implementation checkpoint](#source-prior-activity) records a substantive upstream change. Repository activity does not establish hardware accuracy or an independent system validation.

Analysis follows `open_experiment`: it reads saved Results, recreates experiment curves and updates their data inside the application. It is separate from live plotting and from launching an external file viewer. [Saved experiment workflow](#source-saved-experiments).

### Selection boundary

Instro can wrap PyMeasure instruments and publish property reads and writes through its own publishers. The wrapper provides a distinct measurement/command publishing operation, but the wrapped driver remains the PyMeasure implementation. Instro's provenance, activity and driver coverage are separate from this entry. [Publishing integration](#source-instro-publisher).

The managed window operates on Procedure, Experiment and Results objects and reloads saved result files for plot reconstruction. QCoDeS doNd instead composes parameter sweeps with its measurement dataset contract. Keep the independent procedure-centered and parameter-centered workflows rather than consolidating them solely because both automate measurements. [Managed window](#source-saved-experiments) · [QCoDeS doNd](#source-related-qcodes-dond).

### Development provenance

Claude is credited for the HP856Xx amplitude-unit conversion repair and protocol tests in PR #1539. The side-branch contribution was integrated by first-parent merge 860d6e1faeeaf5b0aca96263ee893011d8a28b12 and remains in hp856Xx.py. [Credited implementation](#source-development-credit) · [Retained code](#source-development-retained). [First-parent integration](#source-development-integration).

### Maintenance evidence

The December 9, 2026 first-parent checkpoint integrates the sequencer allowlisted expression evaluator and tests through PR #1612. Compatibility is bounded by the supported expression forms; this does not establish unrestricted expression evaluation. [Current checkpoint](#source-activity) · [Sequencer PR](#source-sequencer-evaluator).

The October 27 HP856Xx correction repairs amplitude-unit comparisons and voltage conversion, with protocol tests. The credited side-branch commit is distinguished from its first-parent integration in PR #1539; the side-branch timestamp is not the default-branch activity checkpoint. Instrument support does not establish an HP Company relation. [Driver PR](#source-hp-conversion) · [First-parent integration](#source-development-integration) · [Retained correction](#source-development-retained).

Reviewed December 14, 2026 from source; no instrument measurements or upstream regressions were independently reproduced.

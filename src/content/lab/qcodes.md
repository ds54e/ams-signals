---
name: "QCoDeS"
aliases: ["Qcodes"]
description: "Python framework for instrument control, acquisition and repeatable measurement sweeps. Drivers and parameter abstractions feed doNd scan procedures and datasets containing run metadata and instrument settings; saved runs can be reopened for plotting and complex-data inspection."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "GitHub Copilot is co-credited for rejecting mismatched parameter scale or offset lengths instead of silently dropping values. The current parameter implementation retains strict elementwise pairing."
  sources: [development-code, development-retained]
  reviewedAt: "2026-11-24"
access: "MIT; some drivers require vendor libraries or instruments."
addedAt: "2026-11-24"
reviewedAt: "2026-12-18"
relations:
  - company: microsoft
    kind: organization-named-in-source
    source: code
sources:
  - id: website
    title: "Project documentation"
    url: "https://microsoft.github.io/Qcodes/"
    purpose: official
  - id: code
    title: "Canonical project source"
    url: "https://github.com/microsoft/Qcodes"
    purpose: code
  - id: activity
    title: "Reviewed implementation or test change"
    url: "https://github.com/microsoft/Qcodes/commit/1583027138ef8d1b45370c56c2aba65fa2d119fd"
  - id: license
    title: "Reviewed MIT license"
    url: "https://github.com/microsoft/Qcodes/blob/1583027138ef8d1b45370c56c2aba65fa2d119fd/LICENSE"
  - id: measurement-state
    title: "Measurement context and exception metadata"
    url: "https://github.com/microsoft/Qcodes/blob/1583027138ef8d1b45370c56c2aba65fa2d119fd/src/qcodes/dataset/measurements.py"
  - id: development-code
    title: "Credited scale and offset length validation"
    url: "https://github.com/microsoft/Qcodes/commit/50b073a12415ab3b2603d6877d6c394d067316a9"
  - id: development-retained
    title: "Retained strict elementwise conversion"
    url: "https://github.com/microsoft/Qcodes/blob/1583027138ef8d1b45370c56c2aba65fa2d119fd/src/qcodes/parameters/parameter_base.py"
  - id: sweep-procedure
    title: "Reusable doNd measurement sweep orchestration"
    url: "https://github.com/microsoft/Qcodes/blob/a8443cda5f1df38fd4c8d5403104e89de7ace42a/src/qcodes/dataset/dond/do_nd.py"
  - id: saved-run-analysis
    title: "Saved-run loading and complex-data plotting"
    url: "https://github.com/microsoft/Qcodes/blob/a8443cda5f1df38fd4c8d5403104e89de7ace42a/src/qcodes/dataset/plotting.py"
  - id: review-20261128-activity
    title: "VISA connection-error diagnostics and regression tests"
    url: "https://github.com/microsoft/Qcodes/commit/073585beeb2b4031a75491cee0bad79f8fcdd8d1"
  - id: review-20261128-visa
    title: "Retained VISA instrument implementation"
    url: "https://github.com/microsoft/Qcodes/blob/073585beeb2b4031a75491cee0bad79f8fcdd8d1/src/qcodes/instrument/visa.py"
  - id: review-20261128-visa-tests
    title: "Mocked connection-error regression cases"
    url: "https://github.com/microsoft/Qcodes/blob/073585beeb2b4031a75491cee0bad79f8fcdd8d1/tests/test_visa.py"
  - id: related-pymeasure-window
    title: "PyMeasure managed procedure and saved experiment interface"
    url: "https://github.com/pymeasure/pymeasure/blob/02da8edb7d7a22d3662911f842dfe4c433631b4c/pymeasure/display/windows/managed_window.py"
  - id: nested-sweep-fix
    title: "December 18 outer-sweep readback and typing correction"
    url: "https://github.com/microsoft/Qcodes/commit/1ae1c848ce53a035dfdee2362490e21733dab195"
  - id: release-0-63
    title: "Version 0.63.0 release preceding the sweep correction"
    url: "https://github.com/microsoft/Qcodes/releases/tag/v0.63.0"
  - id: nested-sweep-pr
    title: "PR 8885 outer-sweep readback preservation"
    url: "https://github.com/microsoft/Qcodes/pull/8885"
  - id: nested-sweep-implementation
    title: "Retained doNd nested-sweep implementation"
    url: "https://github.com/microsoft/Qcodes/blob/1ae1c848ce53a035dfdee2362490e21733dab195/src/qcodes/dataset/dond/do_nd.py"
---

### Scope and limits

Instrument configuration, cached state and measured readback are different. A driver does not establish the actual aperture, settling or calibration of an instrument.

The [implementation checkpoint](#source-activity) records a substantive upstream change. Repository activity does not establish hardware accuracy or an independent system validation.

The measurement context can record an exception and still mark a dataset completed. Completion describes closure, not successful acquisition of every planned point or a DUT verdict. Snapshots can also use cached values. [Measurement context](#source-measurement-state). The reviewed repository license is MIT. [License](#source-license).

Test follows the reusable doNd procedure: it coordinates multiple parameter sweeps, settling delays, measurements, dataset writes, entry/exit actions and interruption handling. Analysis follows `plot_by_id`, which reloads a saved run and supports real/imaginary or magnitude/phase inspection. These are distinct implemented operations, beyond a scriptable driver or an internal read loop. [Sweep procedure](#source-sweep-procedure) · [Saved-run analysis](#source-saved-run-analysis).

### Maintenance evidence

On December 18, 2026, PR #8885 corrects `get_after_set=True` on outer sweeps: all inner points retain the actual readback value, where previously only the first did and subsequent points recorded nominal setpoints. The change also improves public sweep and result typing. This correction follows v0.63.0 and is not part of that release. [Readback correction](#source-nested-sweep-fix) · [Version 0.63.0](#source-release-0-63) · [Integration PR](#source-nested-sweep-pr) · [Retained sweep implementation](#source-nested-sweep-implementation).

Reviewed November 28, 2026. The November 27 integration adds specific diagnostic notes for a VISA interface number not configured on the host and an instrument resource not found, preserving the underlying error code. Mocked tests check both notes. This is Control reliability/diagnostics, not an additional acquisition or measurement capability, and does not imply real instrument validation. The upstream tests were inspected, not executed; functional Scope and development attribution remain unchanged. [Integration](#source-review-20261128-activity) · [Implementation](#source-review-20261128-visa) · [Tests](#source-review-20261128-visa-tests).

### Selection boundary

QCoDeS doNd builds sweeps from Parameter objects and records their setpoints and results in its dataset model. PyMeasure's managed experiment interface instead works with Procedure and Results objects, an experiment manager and saved-experiment plots. Retain the distinct parameter/dataset and procedure/experiment entry points; neither framework's instrument coverage is inherited by the other. [Sweep procedure](#source-sweep-procedure) · [PyMeasure interface](#source-related-pymeasure-window).

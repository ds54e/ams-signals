---
name: "PixelMux"
aliases: []
description: "Semiconductor characterization application for multiplexed solar-cell pixels using a Keithley 2460 and optional Numato relay. It coordinates JV sweeps, stabilized power and dark-injection transients, records measurements and extracts photovoltaic parameters with conventional numerical methods."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  test: { ai: false }
access: "BSD-3-Clause; requires compatible Keithley 2460 hardware, wiring and optional Numato relay equipment."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical project source"
    url: "https://github.com/rolston-lab-asu/PixelMux"
    purpose: code
  - id: activity
    title: "Reviewed meaningful first-parent implementation checkpoint"
    url: "https://github.com/rolston-lab-asu/PixelMux/commit/45b3cb41d122a0b2f2b5d01a3728adf2f31645f5"
  - id: maintenance-earlier
    title: "Earlier technical maintenance checkpoint"
    url: "https://github.com/rolston-lab-asu/PixelMux/commit/fb1d711a802ecb422bd1552cea6257b5a6f369eb"
  - id: file-1
    title: "Pinned LICENSE"
    url: "https://github.com/rolston-lab-asu/PixelMux/blob/45b3cb41d122a0b2f2b5d01a3728adf2f31645f5/LICENSE"
  - id: file-2
    title: "Pinned .app_internal/instruments/keithley2460.py"
    url: "https://github.com/rolston-lab-asu/PixelMux/blob/45b3cb41d122a0b2f2b5d01a3728adf2f31645f5/.app_internal/instruments/keithley2460.py"
  - id: file-3
    title: "Pinned .app_internal/instruments/numato_relay.py"
    url: "https://github.com/rolston-lab-asu/PixelMux/blob/45b3cb41d122a0b2f2b5d01a3728adf2f31645f5/.app_internal/instruments/numato_relay.py"
  - id: file-4
    title: "Pinned .app_internal/core/pv_math.py"
    url: "https://github.com/rolston-lab-asu/PixelMux/blob/45b3cb41d122a0b2f2b5d01a3728adf2f31645f5/.app_internal/core/pv_math.py"
  - id: file-5
    title: "Pinned .app_internal/controllers/jv_worker.py"
    url: "https://github.com/rolston-lab-asu/PixelMux/blob/45b3cb41d122a0b2f2b5d01a3728adf2f31645f5/.app_internal/controllers/jv_worker.py"
  - id: file-6
    title: "Pinned .app_internal/controllers/spo_worker.py"
    url: "https://github.com/rolston-lab-asu/PixelMux/blob/45b3cb41d122a0b2f2b5d01a3728adf2f31645f5/.app_internal/controllers/spo_worker.py"
  - id: file-7
    title: "Pinned README.md"
    url: "https://github.com/rolston-lab-asu/PixelMux/blob/45b3cb41d122a0b2f2b5d01a3728adf2f31645f5/README.md"
---

### Selection boundary

PixelMux supplies a complete SMU and relay characterization procedure. Instrument code configures voltage, current compliance and output state, selects pixel paths and retrieves live readings and timed traces. The JV worker sequences loops, pixels and voltage points, checks faults and collects results. [keithley2460.py](#source-file-2) · [numato_relay.py](#source-file-3) · [jv_worker.py](#source-file-5).

Photovoltaic analysis extracts open-circuit voltage, short-circuit current density, maximum power, fill factor and efficiency, with resistance estimation and diode fits. Stabilized-power and dark-injection procedures extend the measurement workflow beyond a generic driver. [pv_math.py](#source-file-4) · [spo_worker.py](#source-file-6).

### Scope and limits

Mock mode does not validate the physical fixture. Efficiency depends on supplied area and irradiance; software stop and cleanup paths are not certified safety mechanisms. Perturb-and-observe maximum-power tracking is conventional control, and a fitted diode model does not make this a general circuit simulator. [pv_math.py](#source-file-4) · [LICENSE](#source-file-1).

### Maintenance evidence

October 30, 2026 integrates reconnect and close repairs, make_safe cleanup, prior-connection teardown and run/export changes. The separate August 21 integration introduces the three-mode PySide6 suite. [Current checkpoint](#source-activity) · [Earlier maintenance](#source-maintenance-earlier).

Reviewed December 14, 2026 from source and the supplied repository-history review. No hardware measurements or upstream regression runs were independently reproduced.

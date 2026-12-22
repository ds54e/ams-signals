---
name: RSpice
description: Rust SPICE and mixed-signal simulator with schematic editing, Verilog-AMS/wreal, circuit assertions, autonomous PSS phase-noise and eye/jitter analysis. Hardened deck and XSPICE handling remain bounded by supported models and real-net semantics, while RSpice License 2.0 imposes distinct terms for standard and advanced features.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: A commit coauthored with Claude Opus 5 connected solver controls to netlist parsing and executable engine configuration. The current source retains the continuation, damping, solver-backend and timestep handling.
  sources:
  - development-solver-implementation
  - development-solver-retained
  reviewedAt: '2026-10-18'
access: Public source under RSpice License 2.0. Standard features permit commercial use; advanced features have personal, small-organization, educational and 60-day large-organization evaluation provisions. Free sharing of unmodified copies with terms is allowed; modified redistribution, embedding and external hosted access require a separate agreement. Rust builds and model support remain platform-specific.
addedAt: '2026-10-18'
reviewedAt: '2026-12-22'
sources:
- id: license-v2
  title: RSpice License 2.0 at the December checkpoint
  url: https://github.com/JaimeHW/RSpice/blob/ed90e9dca171d3a3c9cda3033141fdfd88932244/LICENSE
- id: license-change
  title: December 13 license revision
  url: https://github.com/JaimeHW/RSpice/commit/55eff1d0948648189df018de6c5e2a9883d38308
- id: notice
  title: Pinned third-party model notices
  url: https://github.com/JaimeHW/RSpice/blob/ed90e9dca171d3a3c9cda3033141fdfd88932244/NOTICE
- id: activity-20261214
  title: December 14 model and parts-table interaction maintenance
  url: https://github.com/JaimeHW/RSpice/commit/ed90e9dca171d3a3c9cda3033141fdfd88932244
- id: official
  title: Official project website
  url: https://rspice.app/
  purpose: official
- id: code
  title: Canonical public implementation
  url: https://github.com/JaimeHW/RSpice
  purpose: code
- id: readme
  title: Project workflow and operating boundaries at the captured revision
  url: https://github.com/JaimeHW/RSpice/blob/b2a4ae3e3d3631c6a1856108d804131fe49a900d/README.md
- id: activity
  title: Internal HDL variable tracing through .ESAVE
  url: https://github.com/JaimeHW/RSpice/commit/b7a089985ebd82199950ff35ee1b4086fabfdc9a
- id: implementation-1
  title: 'Reviewed implementation: crates/rspice-core/src/lib.rs'
  url: https://github.com/JaimeHW/RSpice/blob/b2a4ae3e3d3631c6a1856108d804131fe49a900d/crates/rspice-core/src/lib.rs
- id: implementation-2
  title: 'Reviewed implementation: LICENSE'
  url: https://github.com/JaimeHW/RSpice/blob/b2a4ae3e3d3631c6a1856108d804131fe49a900d/LICENSE
- id: development-solver-implementation
  title: Claude-coauthored solver-control implementation
  url: https://github.com/JaimeHW/RSpice/commit/ffc2332b4e6a76e01261a5887e7da62b5d79bcbb
- id: development-solver-retained
  title: Retained solver-option configuration handling
  url: https://github.com/JaimeHW/RSpice/blob/d22a98635a59592cd184bf713f800bc92929c0af/crates/rspice-core/src/engine/config_resolver.rs
- id: review-20261024-assertions
  title: CLI assertion reports and failing ERROR exit status
  url: https://github.com/JaimeHW/RSpice/commit/52134f205f07a32d31779ca43641b9e567433c14
- id: review-20261024-hdl-traces
  title: Internal HDL variable traces and transient checkpoint handling
  url: https://github.com/JaimeHW/RSpice/commit/b7a089985ebd82199950ff35ee1b4086fabfdc9a
- id: review-20261024-cli
  title: Assertion and HDL diagnostic CLI contract at the reviewed revision
  url: https://github.com/JaimeHW/RSpice/blob/b7a089985ebd82199950ff35ee1b4086fabfdc9a/crates/rspice-cli/README.md
- id: review-20261024-license
  title: RSpice Personal Use License v1.1
  url: https://github.com/JaimeHW/RSpice/blob/b7a089985ebd82199950ff35ee1b4086fabfdc9a/LICENSE
- id: review-20261031-packages
  title: Implemented package imports and real nettypes
  url: https://github.com/JaimeHW/RSpice/commit/a512951cc6b865d7b37fde7b0976d1cfcb4da59f
- id: review-20261031-runtime
  title: Real-nettype execution plan integration
  url: https://github.com/JaimeHW/RSpice/commit/10186eb7a7d47b5e15e0ed2df28bf6775f4904f9
- id: review-20261031-regression
  title: Mixed-signal real-nettype versus wreal regression
  url: https://github.com/JaimeHW/RSpice/blob/e0c2b7e47980e5889b78f19938776eeadc33519a/crates/rspice-core/tests/veriloga_mixed_signal_hardening.rs
- id: review-20261031-boundaries
  title: Current mixed-language and connect-module boundaries
  url: https://github.com/JaimeHW/RSpice/blob/e0c2b7e47980e5889b78f19938776eeadc33519a/README.md
- id: review-20261103-timing
  title: Coupled XSPICE event rounding correction and regressions
  url: https://github.com/JaimeHW/RSpice/commit/feab81ca22ad61d2de5d23c08cfb7753a300ce38
- id: review-20261107-implementation
  title: LTspice special-function device implementation and transient regression probes
  url: https://github.com/JaimeHW/RSpice/commit/eea15a3ef0aa70ab043fa078c5e4807d8b526283
- id: review-20261107-retained
  title: Retained analog behavioral hosts and device boundaries
  url: https://github.com/JaimeHW/RSpice/blob/d76b884bb5bde2db76831d9ff919689064ebd4fa/crates/rspice-core-devices/src/device/special_function/mixed.rs
- id: review-20261112-activity
  title: Preserve mixed-signal converter crossing times across rollback
  url: https://github.com/JaimeHW/RSpice/commit/37014c3fd64b676750e2db5e782acfa53dd42d60
- id: review-20261112-implementation
  title: Coupled mixed-signal crossing and event ledger
  url: https://github.com/JaimeHW/RSpice/blob/37014c3fd64b676750e2db5e782acfa53dd42d60/crates/rspice-core/src/xspice/verilog/mixed.rs
- id: review-20261112-tests
  title: Converter edge, delayed transition and unknown-band regressions
  url: https://github.com/JaimeHW/RSpice/blob/37014c3fd64b676750e2db5e782acfa53dd42d60/crates/rspice-core/tests/tri_family_events.rs
- id: review-20261115-event-orbit
  title: PSTB consumes a retained event-shooting orbit
  url: https://github.com/JaimeHW/RSpice/commit/5c083739910060cd16d6add540fc2921b4aa35ea
- id: review-20261115-activity
  title: Refuse unsupported state-controlled switch crossings in PSTB
  url: https://github.com/JaimeHW/RSpice/commit/1aeee91db676d6f34dc2315f19ab9068a3edd7c3
- id: review-20261115-implementation
  title: Retained periodic-stability analysis and carrier restrictions
  url: https://github.com/JaimeHW/RSpice/blob/1aeee91db676d6f34dc2315f19ab9068a3edd7c3/crates/rspice-core/src/engine/pstb.rs
- id: review-20261115-tests
  title: Switched-RL stability and unsupported-crossing regressions
  url: https://github.com/JaimeHW/RSpice/blob/1aeee91db676d6f34dc2315f19ab9068a3edd7c3/crates/rspice-core/tests/periodic/pss_shooting.rs
- id: review-20261123
  title: SPICE deck editor parameter completion
  url: https://github.com/JaimeHW/RSpice/commit/e2dd8f1102f2f87bd4056d8b80baf731000c685c
- id: review-20261125-oscillator-api
  title: Driven versus autonomous periodic noise analysis contract
  url: https://github.com/JaimeHW/RSpice/blob/86be28d360cae4d5df30dd7542f5f30984e7f218/crates/rspice-core/src/analysis/pnoise.rs
- id: review-20261125-oscillator-tests
  title: Autonomous PSS oscillator phase-noise and timing regressions
  url: https://github.com/JaimeHW/RSpice/blob/86be28d360cae4d5df30dd7542f5f30984e7f218/crates/rspice-core/tests/periodic/pnoise_oscillator.rs
- id: review-20261125-license
  title: Personal Use License v1.1 at the reviewed revision
  url: https://github.com/JaimeHW/RSpice/blob/86be28d360cae4d5df30dd7542f5f30984e7f218/LICENSE
- id: review-20261128-eye
  title: November 24 dual-Dirac jitter and multi-level eye implementation
  url: https://github.com/JaimeHW/RSpice/commit/75780f9b49d994386e2965454f649ab9a7648cdb
- id: review-20261128-jitter
  title: Retained dual-Dirac tail fit and seeded jitter regressions
  url: https://github.com/JaimeHW/RSpice/blob/e6af33b1312b44df70ff7807509a5b509497aba3/crates/rspice-core/src/analysis/signal_integrity/jitter_fit.rs
- id: review-20261128-eye-measurements
  title: Retained eye measurement and BER applicability logic
  url: https://github.com/JaimeHW/RSpice/blob/e6af33b1312b44df70ff7807509a5b509497aba3/crates/rspice-core/src/analysis/signal_integrity/eye_measurements.rs
- id: review-20261128-activity
  title: November 28 integration of retained noise spectra and absent-result handling
  url: https://github.com/JaimeHW/RSpice/commit/937adda8c1df82364d0c8b88221c4a4ffedd742e
- id: review-20261128-hbnoise
  title: November 28 HBNOISE viewer routing correction
  url: https://github.com/JaimeHW/RSpice/commit/27098b296419addadd59112ef0f022607632b0f4
- id: review-20261128-model-hub
  title: November 28 deletion of unused Model Hub client
  url: https://github.com/JaimeHW/RSpice/commit/906e64c5cdebdc4f6c821a11f4c81afe0e88f8f9
- id: review-20261128-license
  title: Retained Personal Use License v1.1
  url: https://github.com/JaimeHW/RSpice/blob/e6af33b1312b44df70ff7807509a5b509497aba3/LICENSE
- id: maintenance-december
  title: XSPICE bridge loading across prepared and manual deck routes
  url: https://github.com/JaimeHW/RSpice/commit/dd6a8fe2912261d0a6cca9174ea6da3a2f6b359e
- id: december-analysis-timing
  title: 'Correction (control): honour set digital_delay_type and set xtrtol at each analysis'
  url: https://github.com/JaimeHW/RSpice/commit/71609e4e3a7ca482d95ca77b992f6644ca39151e
- id: december-model-parameters
  title: 'Correction (netlist): take model parameters after the parenthesized list'
  url: https://github.com/JaimeHW/RSpice/commit/3e93ea2a07f663694365f4ef4eb974251a10e468
- id: december-continued-controls
  title: 'Correction (netlist): read a continued control command as one command'
  url: https://github.com/JaimeHW/RSpice/commit/2a29296708efa5d7ac23bfd2ed317478e0195416
- id: december-event-net-publishing
  title: 'Performance (transient): publish only the event nets that changed since the last point'
  url: https://github.com/JaimeHW/RSpice/commit/147864f5ab5804defeea4edaf3fe76e58226a25b
- id: december-bridge-selection
  title: 'Correction (netlist): let pre_set choose a circuit''s bridges on every route'
  url: https://github.com/JaimeHW/RSpice/commit/b053ce6a5fad911db86a465012ceac951fe6d45c
- id: december-pss-charge-history
  title: 'Correction (pss): start a Verilog-A charge''s history with its period'
  url: https://github.com/JaimeHW/RSpice/commit/f773aefad9842fbaf1733a50f16812442be65d24
relations:
- company: analog-devices
  kind: organization-named-in-source
  source: notice
---

### Scope and limits

The December 13 change introduces RSpice License 2.0. Standard features permit commercial use at any organization size. Advanced features include periodic and quasi-periodic steady-state analyses and analyses about those states; free use covers personal purposes, organizations with fewer than 250 employees and less than US$10 million annual revenue, and eligible educational teaching and academic research. Large-organization evaluation lasts 60 days per person from first advanced-feature use; continued use requires a commercial license. Organization and contracted-research definitions also apply. [License change](#source-license-change) · [Current terms](#source-license-v2).

Unmodified copies may be shared without charge with the terms included. Modified redistribution, product embedding and functionality offered to outsiders through hosted services, APIs or automated agents require a separate written agreement. These are source-available terms, not an unrestricted open-source grant. The pinned NOTICE names Analog Devices only in the terms for redistributed BSIM-SOI model packages; the relation does not attribute RSpice development or maintenance to Analog Devices. [License](#source-license-v2) · [Model notices](#source-notice).

The December 14 first-parent checkpoint updates model/parts-table sizing and interaction, including regression changes in `crates/rspice-app/src/feature_tests/models/parts_lists.rs`. It establishes workbench maintenance, not a solver-accuracy improvement or a numbered release. [Latest meaningful checkpoint](#source-activity-20261214).

### Implementation

The public core exposes circuit storage, sparse/Newton solvers and analysis engines; the application adds schematic authoring. These are conventional Design and Simulation. GPU, Rust or automation terminology does not establish runtime AI. No simulator accuracy, RF performance or signoff result was reproduced. [Project workflow](#source-readme) · [Implementation](#source-implementation-1).

The CLI reports `.ASSERT` checks for operating-point, DC and transient runs. An ERROR-level violation, or an assertion that cannot be evaluated, fails the run with exit code 3 while retaining simulation results; NOTICE/WARNING violations are reported without that failure policy. JSON summary schema 2 includes assertions and HDL diagnostics. These circuit assertions do not establish general SystemVerilog Assertion support. [CLI implementation](#source-review-20261024-assertions) · [Documented report/exit contract](#source-review-20261024-cli).

`.ESAVE` can select internal HDL registers, real variables and vectors by instance path, rejects unknown names, and integrates trace state with transient rollback/checkpoint handling. This extends observable mixed-signal waveforms rather than adding an AI runtime. [Tracing implementation and regression cases](#source-review-20261024-hdl-traces).

These are reviewed default-branch development commits, not independently reproduced simulator results or verified tagged-release coverage. Design, Simulation and the existing AI-assisted development classification remain unchanged.

Package/import binding and real-nettype handling extend beyond syntax parsing into the digital execution plan. A retained mixed-signal regression runs the SystemVerilog real-nettype biquad and compares accepted times, node/branch traces, event traces and prints with its wreal counterpart. This is upstream executable evidence, not a test independently run for the catalog. [Package implementation](#source-review-20261031-packages) · [Execution integration](#source-review-20261031-runtime) · [Regression](#source-review-20261031-regression).

Real-nettype nets accept one driver; custom resolution functions and `interconnect` are rejected. Automatic connect modules apply at deck-node boundaries, while discrete-to-analog boundaries wholly inside HDL hierarchy require exposure at a deck node or an ordinary converter instance. Direct instantiation of a `connectmodule` is refused. These restrictions do not establish full SystemVerilog or Verilog-AMS conformance. [Current language boundaries](#source-review-20261031-boundaries).

Current main extends `.PSTB` Floquet stability analysis to retained driven orbits solved by event shooting, using an inductor loop probe and reducing algebraic or dependent coordinates before reading the multipliers. The switched-RL regression checks one multiplier against `exp(-0.75)` and full probe participation. This is upstream executable evidence, not an independently reproduced stability result. [Event-orbit implementation](#source-review-20261115-event-orbit) · [Retained analysis](#source-review-20261115-implementation) · [Regressions](#source-review-20261115-tests).

PSTB explicitly refuses an event orbit crossing an ideal switch controlled by circuit state when the discrete map lacks the required switching-time sensitivity correction (saltation), and names the switch. PSS can still report that orbit. Harmonic-balance carriers remain unsupported by this PSTB entry point. These are default-branch development changes, with no tagged-release inclusion or general accuracy/conformance result established. The existing Design/Simulation scope, separately sourced AI-development provenance remain unchanged. [Integrated refusal and test](#source-review-20261115-activity) · [Carrier boundary](#source-review-20261115-implementation).

### Maintenance evidence

The December 22 changes load XSPICE bridge files on every prepared/manual deck route, honor per-analysis `digital_delay_type` and `xtrtol`, parse continued control commands and accept model parameters after parenthesized lists. Earlier same-day repairs initialize Verilog-A PSS charge history and publish only changed event nets. These are compatibility and execution corrections, not universal SPICE conformance or independently validated electrical results. [Latest technical checkpoint](#source-maintenance-december) · [Related correction](#source-december-analysis-timing) · [Related correction](#source-december-model-parameters) · [Related correction](#source-december-continued-controls) · [Related correction](#source-december-event-net-publishing) · [Related correction](#source-december-bridge-selection) · [Related correction](#source-december-pss-charge-history).

The reviewed meaningful first-parent commit is `dd6a8fe2912261d0a6cca9174ea6da3a2f6b359e`, with UTC committer timestamp 2026-12-22T09:38:28Z.

The earlier reviewed checkpoint was `b7a089985ebd82199950ff35ee1b4086fabfdc9a` (October 24, 2026 UTC), verified on the captured canonical default branch's first-parent history. It implements internal HDL signal tracing; the preceding October 22 assertion-reporting change is also retained on that history. Latest raw activity and twelve UTC monthly buckets remain separate from the manually reviewed implementation checkpoint. [Meaningful tracing change](#source-activity) · [Assertion implementation](#source-review-20261024-assertions).

Reviewed in November. The new LTspice special-function path implements PHASEDET, SAMPLEHOLD, MODULATOR and VARISTOR through analog behavioral hosts, with parameter checks and transient regression probes. Tests include upstream-recorded LTspice reference values, which were not independently reproduced. The implementation explicitly accepts Td without applying a delay for these four devices, and requires exactly one SAMPLEHOLD control mode. This does not establish complete LTspice compatibility. The later corpus-status update marks a PSpice deck accepted/ready without establishing electrical equivalence. [Implementation and regressions](#source-review-20261107-implementation) · [Retained device code](#source-review-20261107-retained).

The November 12 correction preserves located converter crossings across rollback and schedules converter events at the crossing plus delay instead of a rounded landing sample. XSPICE bridges, the event ledger and participating coupled HDL paths are covered by regressions for repeated converter edges, delayed register transitions and unknown-band crossings on long timesteps. These are source-inspected tests, not independently reproduced measurements or general SystemVerilog conformance. Existing functional scope and development provenance remain unchanged. [Integrated activity](#source-review-20261112-activity). [Coupled mixed-signal crossing and event ledger](#source-review-20261112-implementation) · [Converter edge, delayed transition and unknown-band regressions](#source-review-20261112-tests).

Reviewed November 23. The deck editor now pulls supported model and instance parameter completions from the simulator tables. Completion is limited by those tables; the update is not evidence of wider SPICE or Verilog-A compatibility. [Reviewed implementation](#source-review-20261123).

Reviewed November 25. The current source distinguishes driven conversion noise from phase noise computed on an autonomous shooting PSS orbit. The oscillator regression invokes the autonomous PSS and noise engine, compares the negative-resistance LC tank with the analytical Demir phase-diffusion result, checks the phase-noise result variant from an authored autonomous deck, and includes sampled-noise cases. This is materially different from a driven periodic-noise analysis or a waveform FFT. These upstream regression sources were inspected, not executed; they do not establish general transistor-model coverage, silicon correlation or tagged-release availability. This is a capability review, not an activity recapture or a license recommendation. [Analysis contract](#source-review-20261125-oscillator-api) · [Oscillator regressions](#source-review-20261125-oscillator-tests).

The November 24 signal-integrity implementation separates random and deterministic jitter by fitting the crossing histogram's tails on a Q scale, with a shared Gaussian tail weight. It derives total jitter at a chosen BER and separates counted bathtub points from extrapolated curves; fewer than 400 crossings do not establish a tail fit. The retained seeded regressions cover Gaussian, sinusoidal and mixed jitter, including insufficient samples. Clock-triggered acquisitions and two- to four-level eye measurements extend the simulated-waveform workflow. The eye logic declines to report a noise-derived BER when level spread does not support the random-noise assumption. These are modeled-waveform statistics and extrapolations, not measured BER or independently established compliance. [Eye implementation](#source-review-20261128-eye) · [Fit and regressions](#source-review-20261128-jitter) · [Measurement logic](#source-review-20261128-eye-measurements).

November 28 corrects the results path to integrate retained output and input-referred spectral densities over the analysis band when run summaries lack those figures, distinguish absent data from numeric zero, and admit HBNOISE to the existing spectrum viewer. These changes are result handling, not evidence of a newly implemented noise solver. The same day's source removes the now-unused Model Hub client and associated storage/transport code; this is not evidence that separately configured local device models have been removed. Existing conventional Design/Simulation and separately evidenced AI-ASSISTED development classifications remain unchanged. Upstream code and regression cases were inspected but not executed. [Noise integration](#source-review-20261128-activity) · [HBNOISE routing](#source-review-20261128-hbnoise) · [Client removal](#source-review-20261128-model-hub).

### Development provenance

The solver-control implementation explicitly credits Claude Opus 5 as coauthor; its actual parser and engine-configuration changes are integrated in canonical history and retained in the current source. This supports AI-ASSISTED for the retained code contribution. Runtime Design and Simulation remain conventional. [Credited implementation](#source-development-solver-implementation) · [Retained configuration](#source-development-solver-retained).

### Selection boundary

Continued implementation includes harmonic-balance numerical changes, control-language compatibility work and a coupled XSPICE/HDL event-lattice correction. The reviewed correction prevents rounding a zero-delay code-model output across the instant that scheduled it and updates executable boundary regressions. This supports retention and a new meaningful checkpoint without changing the already adequate description or relaxing its single-driver real-nettype, connect-module and license limits. No RF accuracy, simulator comparison or standards-conformance campaign was independently reproduced. [Timing correction and tests](#source-review-20261103-timing).

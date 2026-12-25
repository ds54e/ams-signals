---
name: KPEX
aliases:
- KLayout-PEX
description: Layout parasitic extraction (PEX) infrastructure combining KLayout connectivity and process stacks with Magic, FasterCap and an internal 2.5D engine. Releases through v0.17.0 add PEX25D exchange, saved-result replay, LVS-matched port ordering and calibration patterns; collecting raw capacitance matrices does not establish coefficient fitting or foundry-qualified accuracy.
scope:
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude-credited development reworked device-terminal attachment to extracted resistor networks and implemented RC/LVS identity consistency checking. The netlist-checking module remains in the current extraction flow.
  sources:
  - development-audit-implementation
  - development-audit-extension
  - development-audit-retained
  reviewedAt: '2026-10-12'
access: Public Python implementation under GPL-3.0-or-later, classified Beta by the project since version 0.9.0. Extraction backends, KLayout and process-specific technology/LVS data are required; the internal 2.5D engine remains under development.
addedAt: '2026-09-07'
reviewedAt: '2026-12-25'
sources:
- id: site
  title: Official KPEX overview and backend status
  url: https://iic-jku.github.io/kpex-website/
  purpose: official
- id: code
  title: Canonical iic-jku repository
  url: https://github.com/iic-jku/kpex
  purpose: code
- id: readme
  title: README at the reviewed main revision
  url: https://github.com/iic-jku/kpex/blob/93d50dd2265b8d954cab1e8e60b2348848cee7d7/README.md
- id: extraction-cli
  title: Extraction dispatch and layout-to-PEX25D generation
  url: https://github.com/iic-jku/kpex/blob/93d50dd2265b8d954cab1e8e60b2348848cee7d7/klayout_pex/kpex_cli.py
- id: layout-builder
  title: PEX25D builder from layout connectivity and process-stack information
  url: https://github.com/iic-jku/kpex/blob/93d50dd2265b8d954cab1e8e60b2348848cee7d7/klayout_pex/klayout/pex25d_builder.py
- id: exchange-cli
  title: Standalone PEX25D validation, conversion, resolution and export
  url: https://github.com/iic-jku/kpex/blob/93d50dd2265b8d954cab1e8e60b2348848cee7d7/klayout_pex/pex25d/pex25d_cli.py
- id: release
  title: KPEX v0.5.3, September 30, 2026
  url: https://github.com/iic-jku/kpex/releases/tag/v0.5.3
- id: activity
  title: PEX25D API/CLI implementation merged August 28, 2026
  url: https://github.com/iic-jku/kpex/commit/0b6cf1ff25fcf7eb794c52999b2c850448144457
- id: activity-refresh
  title: Previously reviewed meaningful implementation update
  url: https://github.com/iic-jku/kpex/commit/2633399296cb80b935598d6dbc93abdcad658a74
- id: current-readme
  title: Current engine and installation overview
  url: https://github.com/iic-jku/kpex/blob/a575c97c332fed89aa42cc376315e404f75876da/README.md
- id: activity-current
  title: Substrate and well capacitance extraction with regression coverage
  url: https://github.com/iic-jku/kpex/commit/dbfebf4a47582801df912f6288f240b3ac65d623
- id: release-current
  title: KPEX v0.6.1 stable release, October 2, 2026 UTC
  url: https://github.com/iic-jku/kpex/releases/tag/v0.6.1
- id: review-20261011-1
  title: Distributed-capacitance integration
  url: https://github.com/iic-jku/kpex/commit/0938f4a3e29c4eaeb8fd7f8ac1c45b0fc051dfb4
- id: review-20261011-2
  title: Distributor implementation
  url: https://github.com/iic-jku/kpex/blob/b858237bdcdfcc002f69b8b6c244e541546d8127/klayout_pex/rcx25/capacitance_distributor.py
- id: review-20261011-3
  title: MIM terminal regression
  url: https://github.com/iic-jku/kpex/blob/b858237bdcdfcc002f69b8b6c244e541546d8127/tests/pex25d/pex25d_mim_cap_terminals_test.py
- id: review-20261011-4
  title: MIM dielectric checkpoint
  url: https://github.com/iic-jku/kpex/commit/78570a9e6cf38f938685194f4ebb6db91a1521c7
- id: review-20261011-5
  title: Release v0.6.5
  url: https://github.com/iic-jku/kpex/releases/tag/v0.6.5
- id: development-audit-implementation
  title: Reviewed AI-attributed implementation
  url: https://github.com/iic-jku/kpex/commit/fa847742905944dfc18a481efdad77055bc543fd
- id: development-audit-extension
  title: Reviewed coordinated implementation extension
  url: https://github.com/iic-jku/kpex/commit/175f7d2a1d06e77c4bf61774ab11242139a18aa5
- id: development-audit-retained
  title: Retained implementation at the reviewed repository head
  url: https://github.com/iic-jku/kpex/blob/b858237bdcdfcc002f69b8b6c244e541546d8127/klayout_pex/rcx25/netlist_checks.py
- id: review-20261022-generator
  title: Current IHP technology generator
  url: https://github.com/iic-jku/kpex/blob/d3582837761b045ef330ce84737984114fe240e3/scripts/gen_tech_pb/ihp_sg13.py
- id: review-20261022-cmos5l
  title: Version-specific SG13CMOS5L extraction bench
  url: https://github.com/iic-jku/open-pdks-regression-tests/blob/3a97ca55bfbf482400f6b8d35f341b465303fe13/ihp-sg13cmos5l/pex_bench/README.md
- id: review-20261022-gf180
  title: Version-specific GF180 extraction bench
  url: https://github.com/iic-jku/open-pdks-regression-tests/blob/3a97ca55bfbf482400f6b8d35f341b465303fe13/gf180mcuD/pex_bench/README.md
- id: review-20261022-sky130
  title: SKY130 extraction bench coverage
  url: https://github.com/iic-jku/open-pdks-regression-tests/blob/3a97ca55bfbf482400f6b8d35f341b465303fe13/sky130A/pex_bench/README.md
- id: review-20261022-ihp
  title: IHP extraction comparison method
  url: https://github.com/iic-jku/open-pdks-regression-tests/blob/3a97ca55bfbf482400f6b8d35f341b465303fe13/ihp-sg13g2/pex_bench/README.md
- id: review-20261024-device-contacts
  title: Device contacts as vias and source/drain terminal placement
  url: https://github.com/iic-jku/kpex/commit/5532a30100075a7925a6bd338ec035f3f83d8d28
- id: review-20261024-diffusion-resistance
  title: SKY130 diffusion-resistor terminals and contact resistance
  url: https://github.com/iic-jku/kpex/commit/b9e160bfa8dea19f406ed8e9ff9d4884667c5c31
- id: review-20261024-isolated-wells
  title: GF180 isolated p-well and deep-nwell coupling
  url: https://github.com/iic-jku/kpex/commit/4799f2e31c13e7435d88e07a57edaac357f77a69
- id: review-20261024-integration
  title: First-parent integration including diffusion-resistor contact corrections
  url: https://github.com/iic-jku/kpex/commit/43f6bb0989fd6e392a150f90a93f8bead01eb53e
- id: review-20261024-status
  title: GPL-3.0-or-later license and Pre-Alpha project metadata
  url: https://github.com/iic-jku/kpex/blob/9f26477da2df4f9c10a16853bbfde52be60701d9/pyproject.toml
- id: review-20261107-exclusion
  title: Capacitance exclusion markers and extraction paths
  url: https://github.com/iic-jku/kpex/commit/376f0cc9ff98fcf61e6045cf83e613fdc885144d
- id: review-20261107-cutouts
  title: Model-cell cutout implementation
  url: https://github.com/iic-jku/kpex/commit/753c5951171ac81c9eaaef8701e0c03b488acc7f
- id: review-20261107-coupling
  title: Preserve external coupling for excluded nets
  url: https://github.com/iic-jku/kpex/commit/ea9f61baa7fe360d769be86b7eac98cae7a00743
- id: review-20261107-implementation
  title: Diagnose missing side-overlap data with regression coverage
  url: https://github.com/iic-jku/kpex/commit/ac3ff0c445d74e1fa8147236bd56bad49c12e43f
- id: review-20261107-integration
  title: First-parent integration of missing side-overlap diagnostics and regressions
  url: https://github.com/iic-jku/kpex/commit/14777b2c46410dc837b53e15c1565e5c68e83ce5
- id: review-20261112-activity
  title: Sidewall accounting correction and Magic backend version enforcement
  url: https://github.com/iic-jku/kpex/commit/4f31c972a1140035bdd9603261d45b571ca120af
- id: review-20261112-status
  title: Project-declared Beta status in version 0.9.0
  url: https://github.com/iic-jku/kpex/commit/8010a414112d636f09badeea9b9cb6f879093408
- id: review-20261112-geometry-tests
  title: Analytical sidewall, rotation and clamp-boundary regressions
  url: https://github.com/iic-jku/kpex/blob/4f31c972a1140035bdd9603261d45b571ca120af/tests/rcx25/sidewall_and_fringe_extractor_test.py
- id: calibration-prepare
  title: November 18 first-parent integration of finite calibration patterns
  url: https://github.com/iic-jku/kpex/commit/28b7bf65c766ad6bf56adce049566ef6f5e90f4e
- id: calibration-execution
  title: November 19 first-parent integration of bounded solve and raw matrix collection
  url: https://github.com/iic-jku/kpex/commit/2a7c8ed75d0c7c2a0a51212cb0300dbe805a62f8
- id: calibration-cli
  title: Retained calibration solve and collect commands and numerical limits
  url: https://github.com/iic-jku/kpex/blob/dac8e1b9cd5a6f2f082de006e0f1d7e11dc936a6/klayout_pex/calibration/solve_cli.py
- id: calibration-tests
  title: Retained field-solve and circuit-comparison tests
  url: https://github.com/iic-jku/kpex/blob/dac8e1b9cd5a6f2f082de006e0f1d7e11dc936a6/tests/calibration/solve_simulation_test.py
- id: rename
  title: November 24 canonical project and Python distribution rename
  url: https://github.com/iic-jku/kpex/commit/7e61ea020ca67a5281db3a0a7cac55f1a65f2edf
- id: renamed-readme
  title: Renamed package installation, import compatibility and calibration solver requirements
  url: https://github.com/iic-jku/kpex/blob/d48653b8cf465a2e33a40bd6f4e1da316bcae05b/README.md
- id: pex-input-integration
  title: December 18 self-contained extraction-input preparation and replay
  url: https://github.com/iic-jku/kpex/commit/6ced8dc5ac041216cc2d1196c4151a8821187ce3
- id: release-0150
  title: KPEX v0.15.0 release
  url: https://github.com/iic-jku/kpex/releases/tag/v0.15.0
- id: pex-input-format
  title: Self-contained PEXInput representation
  url: https://github.com/iic-jku/kpex/blob/6ced8dc5ac041216cc2d1196c4151a8821187ce3/kpex/common/pex_input.py
- id: maintenance-december
  title: Square-counting terminal attachment corrections
  url: https://github.com/iic-jku/kpex/commit/60e10933b6a5c10775e0f0b31e7505a149d2e16e
- id: december-end-contacts
  title: 'Merge pull request #1045 from iic-jku/square-counting-contacts-in-end-rectangles'
  url: https://github.com/iic-jku/kpex/commit/c826984855530819d4d7e86fc30d187d5e6c3e27
- id: december-gerber-evidence
  title: 'Merge pull request #1042 from iic-jku/gerber-omitted-endpoint-net-evidence'
  url: https://github.com/iic-jku/kpex/commit/027d2f05ad86d5f3b33b170966cdef3be9c06e82
- id: december-replay-pin-bounds
  title: 'Merge pull request #1043 from iic-jku/bound-replayed-pins'
  url: https://github.com/iic-jku/kpex/commit/ab8391316cfdde61bc1eae6771c853096299a950
- id: december-removed-devices
  title: 'Merge pull request #1041 from iic-jku/check-saved-result-removed-devices'
  url: https://github.com/iic-jku/kpex/commit/b1905f88f52f3c15c3f7ecb1a240342638ec6e28
- id: december-checked-reports
  title: 'Merge pull request #1037 from iic-jku/release-checked-report-before-netlists'
  url: https://github.com/iic-jku/kpex/commit/728a90429e799f43127babf6b50529dcc8ed4c85
- id: december-capacitance-merging
  title: 'Merge pull request #1033 from iic-jku/faster-merging-of-small-capacitances'
  url: https://github.com/iic-jku/kpex/commit/0cfa7986d048b621c032480ba155f5878f362315
- id: december-triangulation-fallback
  title: 'Merge pull request #1028 from iic-jku/resistance-triangulation-fallback'
  url: https://github.com/iic-jku/kpex/commit/85feccafa743e813770b0b895d3be5d3cb794017
- id: december-capacitance-order
  title: 'Merge pull request #1030 from iic-jku/order-independent-capacitance-results'
  url: https://github.com/iic-jku/kpex/commit/fe1c6955d91322d51c757b0c7dd5ad5705de7c59
- id: release-0163
  title: KPEX version 0.16.3 release
  url: https://github.com/iic-jku/kpex/releases/tag/v0.16.3
- id: release-0170
  title: KPEX version 0.17.0 release
  url: https://github.com/iic-jku/kpex/releases/tag/v0.17.0
- id: maintenance-20261224
  title: VACASK netlist writer real-number formatting fix
  url: https://github.com/iic-jku/kpex/commit/5180f83e48cf36fec330e1067001fbc0ccbb32e6
---

### Scope and limits

Dedicated parasitic PEX belongs to Layout. Backend availability and calibration evidence do not establish process-independent accuracy. [Scope](#source-readme).

### Implementation

KPEX combines layout/LVS connectivity and technology-stack information with Magic, FasterCap and internal extraction paths. It produces backend-specific parasitic results and interconnect artifacts, adding dedicated extraction orchestration beyond KLayout's general editor, PCells and DRC/LVS. [Overview and status](#source-site); [reviewed README](#source-readme).

`kpex pex25d` builds an interconnect description from layout connectivity and the process stack, then stops before invoking an extraction engine. The independent `pex25d` CLI validates, re-encodes and resolves artifacts and exports FasterCap input files. Artifact generation, standalone conversion and engine execution are distinct implemented paths; an exchange format is not itself a completed solver. [Extraction dispatch](#source-extraction-cli); [layout builder](#source-layout-builder); [standalone CLI](#source-exchange-cli).

The reviewed development changes model device contacts as vias and place source/drain terminals on their contacts, with IHP, SKY130 and GF180 device-terminal regressions. Diffusion provides an empty geometric anchor at the contact end, not a complete semiconductor geometry or device-physics model. The SKY130 diffusion-resistor change attaches terminals to their licons and applies process-specific contact resistance. [Device contacts](#source-review-20261024-device-contacts) · [Diffusion-resistor correction](#source-review-20261024-diffusion-resistance).

GF180 now distinguishes an isolated LVPWELL within DNWELL from an LVPWELL outside DNWELL that belongs to the substrate. The corresponding technology data and metal-over-well regressions connect coupling to the appropriate well nets. This is process-specific electrical connectivity and extraction work, not universal well accuracy validation. [Isolated-well implementation and cases](#source-review-20261024-isolated-wells).

The individual changes are side-branch commits integrated on October 23 UTC. The meaningful activity checkpoint is first-parent merge `43f6bb0989fd6e392a150f90a93f8bead01eb53e`, which includes the diffusion-resistor correction; later version and dependency maintenance are not substituted for this implementation evidence. These are default-branch development updates, with tagged-release inclusion and external extraction tests unverified. At that review the project was GPL-3.0-or-later and Pre-Alpha; Layout and its existing runtime-AI/development-provenance classification are unchanged. [Integration](#source-review-20261024-integration) · [Project status and license](#source-review-20261024-status).

The November 18 and 19 first-parent integrations add `kpex calibrate prepare`, `solve` and `collect`. The workflow constructs finite substrate, parallel-plate, parallel-wire and directional-fringe geometries from the process stack, runs bounded FasterCap field solves and collects typed raw capacitance matrices with explicit incomplete or failed cases. The saved-capture checkpoint is `2a7c8ed75d0c7c2a0a51212cb0300dbe805a62f8` (2026-11-19T21:36:25Z); the following parallel-regression synchronization remains in that capture. These operations prepare physical extraction models and do not independently establish circuit Simulation, numerical qualification, coefficient fitting or updates to installed technology tables. No solver or regression was rerun here. [Pattern integration](#source-calibration-prepare) · [Solve/collect integration](#source-calibration-execution) · [Command boundaries](#source-calibration-cli) · [Retained tests](#source-calibration-tests).

The November 24 project rename is separate from the saved activity capture. The canonical repository remains `iic-jku/kpex` with the same repository identity; the README identifies version 0.12.0 as the transition to the `kpex` distribution and Python imports, replacing `klayout-pex`, and requires FasterCap 6.4.0 or later for new calibration runs. Preserve the existing catalog ID and legacy name as an alias. Tagged-release installation and subsequent activity recapture are not claimed by this source review. [Rename integration](#source-rename) · [Migration and solver requirements](#source-renamed-readme).

### Maintenance evidence

Versions 0.16.3 (December 22, 2026) and 0.17.0 (December 24, 2026) were published on GitHub. Release v0.16.3 ships saved extraction result replay (`kpex_result.json` format version 2), replaces `--gds` with `--layout` (including Gerber support in `kpex pex25d --layout`) and moves field-solver plugins to the `kpex.field_solvers.v1` entry point. Release v0.17.0 adds large-layout extraction speedups, resistance modeling between adjacent contacts, `.SUBCKT` port ordering matched to `--schematic` LVS pins, separate ports per pin label across 2.5D modes, embedded schematics in `--from-pex-input` bundles, IHP `digisub` p-well capacitances, GF180 isolated substrate and LVPWELL label ports, and explicit `--report-resistances`/`--report-caps` flags. Post-v0.17.0 first-parent merge `5180f83e48cf36fec330e1067001fbc0ccbb32e6` (2026-12-24T23:26:37Z, PR 1172) updates the VACASK netlist writer to emit large whole numbers and integer scales as reals, forming the latest reviewed meaningful checkpoint. [Version 0.16.3](#source-release-0163) · [Version 0.17.0](#source-release-0170) · [Latest checkpoint](#source-maintenance-20261224).

Earlier December 21–22 corrections (`60e10933b6a5c10775e0f0b31e7505a149d2e16e`, 2026-12-22T04:05:38Z) joined terminals beyond either rectangle end symmetrically, handled contacts in end rectangles, bounded replayed pins and checked removed devices in saved results. Checked reports preceded netlist output; resistance triangulation fallback, order-independent capacitance extraction and faster small-capacitance merging extended the December 18 PEXInput work prior to the v0.16.3 and v0.17.0 releases. Regression coverage does not establish foundry-qualified accuracy. [Earlier December checkpoint](#source-maintenance-december) · [Related correction](#source-december-end-contacts) · [Related correction](#source-december-gerber-evidence) · [Related correction](#source-december-replay-pin-bounds) · [Related correction](#source-december-removed-devices) · [Related correction](#source-december-checked-reports) · [Related correction](#source-december-capacitance-merging) · [Related correction](#source-december-triangulation-fallback) · [Related correction](#source-december-capacitance-order).

The December 18, 2026 first-parent integration of PR #850 added self-contained `PEXInput` preparation and replay through `--out-pex-input`, `--prepare-only` and `--from-pex-input`, alongside result-based re-emission with input-byte verification, now released in v0.16.3 and updated in v0.17.0. [Input preparation and replay](#source-pex-input-integration) · [PEXInput implementation](#source-pex-input-format).

Version 0.15.0, published on December 10, 2026, separately added DSPF network reduction, ring and diagonal-via resistance fixes, and revised field-solver calibration boundaries (predating the later `PEXInput` replay functionality shipped in v0.16.3 and v0.17.0). KPEX retains its KLayout-PEX alias and dedicated parasitic PEX scope. [Version 0.15.0](#source-release-0150).

Stable v0.5.3 was published September 30, 2026, including SKY130 fixes, device-to-SPICE mapping and RC-netlist correctness work. The substantive implementation reconnects device terminals to extracted resistor-network nodes, preserves multi-label ports and checks the emitted netlist against LVS connectivity. Its following version bump remains release metadata rather than that implementation checkpoint. [Earlier release](#source-release) · [RC corrections](#source-activity-refresh).

Stable v0.6.1 was published October 2 UTC. It includes substrate/well-capacitance corrections, white-box/black-box capacitor handling and expanded netlist/device checks. The snapshot retains the reviewed substrate-capacitance implementation rather than promoting the later version bump to meaningful activity. [Current release](#source-release-current); [implementation](#source-activity-current).

The website status still labels combined internal RC/RCC extraction planned, while current code and regression tests already exercise emitted RC netlists. Prefer that concrete implementation evidence for current operations without treating it as completed backend qualification; the README continues to call the internal 2.5D engine under development. No process-independent accuracy or signoff readiness is claimed. [Backend status](#source-site) · [RC corrections](#source-activity-refresh) · [Current README](#source-current-readme).

RCX25 preserves capacitance geometry and distributes capacitance to nodes along resistor networks, using area/edge intersections and nearest-node regions. Very small capacitances merge without changing the total between the same nets. Follow-up fixes connect label-only nodes, distinguish via identifiers, use the correct shapes when stack layers share GDS pairs and repair IHP/GF180 MIM terminal/dielectric handling. [Distributed-capacitance integration](#source-review-20261011-1) · [Distributor implementation](#source-review-20261011-2) · [MIM terminal regression](#source-review-20261011-3) · [MIM dielectric checkpoint](#source-review-20261011-4) · [Release v0.6.5](#source-review-20261011-5)

The reviewed tests were not run, and source coverage is not independent process/signoff accuracy validation. RC netlist output is a Layout artifact; it does not alone add Simulation. Process and backend boundaries remain explicit.

Process availability and accuracy are separate questions. The SG13CMOS5L bench records missing included LVS decks through 0.4.4, an executable path from 0.4.5, and pinned results at 0.6.3. The GF180 bench records a top-metal technology-file failure through 0.5.1 and its correction in 0.5.2. The October 22 review examined upstream 0.6.10; those historical results do not qualify later development commits. The current IHP generator and the bench still require coefficient-by-coefficient review for the CMOS5L variant; no old defect count is promoted to a current universal claim. [Technology generator](#source-review-20261022-generator); [CMOS5L](#source-review-20261022-cmos5l); [GF180](#source-review-20261022-gf180); [SKY130](#source-review-20261022-sky130).

KPEX driving Magic and Magic run directly are not independent numerical references. Deck arithmetic, internal 2.5D models and FasterCap results use different assumptions and boundary/mesh choices; agreement with a PDK deck is distinct from agreement with measured silicon. A disagreement need not mean that exactly one engine is wrong. [Comparison setup](#source-review-20261022-ihp).

This was a static source and documentation review. External EDA, numerical-accuracy and model/API experiments were not rerun. Development-provenance labels are preserved.

Reviewed in November. Recent extraction work adds exclusion markers, model-cell cutouts and external-coupling preservation while partitioning extracted RC networks. CLI, extractor, netlist and regression changes were inspected. A later diagnostic reports missing side-overlap data rather than implying complete coverage. These implemented mechanisms retain conventional Layout coverage; they do not establish backend-independent extraction accuracy, and no extraction or EDA campaign was reproduced. [Exclusions](#source-review-20261107-exclusion) · [Model cutouts](#source-review-20261107-cutouts) · [External coupling](#source-review-20261107-coupling) · [Diagnostics and regressions](#source-review-20261107-implementation).

Reviewed November 12, 2026. The November 11 first-parent integration corrects duplicate halving in directed-edge sidewall capacitance accounting and enforces a minimum Magic backend version, with explicit overrides. Analytical geometry and process fixtures cover the correction, but do not establish calibrated accuracy or signoff readiness. The subsequent 0.9.0 metadata declares Beta rather than Pre-Alpha; that status change is not substituted for implementation freshness. Layout and existing AI-development provenance remain unchanged. [Integrated activity](#source-review-20261112-activity). [Project-declared Beta status in version 0.9.0](#source-review-20261112-status) · [Analytical sidewall, rotation and clamp-boundary regressions](#source-review-20261112-geometry-tests).

### Development provenance

Layout covers parasitic extraction and layout-to-solver/model preparation. A field solver does not establish circuit Simulation. The reviewed extraction operations are conventional; their runtime stage classification is separate from the AI-assisted implementation evidence below. [Reviewed implementation](#source-readme).

The contribution changes terminal/node identity propagation through extraction summaries and netlist expansion, then checks device connectivity, net isolation, ports and capacitance accounting against the LVS reference. This is a coherent electrical-correctness implementation campaign, not a label inferred from extraction being useful to agents. [Implementation](#source-development-audit-implementation) · [Implementation](#source-development-audit-extension) · [Retained code](#source-development-audit-retained)

### Selection boundary

The project provides a reusable domain workflow with continued technical maintenance. Reviewed source and regression evidence do not constitute independent electrical or process qualification. [Implementation](#source-code) · [Latest checkpoint](#source-maintenance-20261224).

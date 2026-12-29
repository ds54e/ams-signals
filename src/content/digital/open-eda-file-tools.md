---
name: "open-eda-file-tools"
description: "Inspects and compares generated ASIC design files with Rust-backed readers and Python and CLI interfaces across Liberty, LEF/DEF, SDC, SPEF/DSPF and SPICE/Spectre netlists. Capabilities include timing-arc and layout inspection, direct file-reference extraction, ngspice/HSPICE/Spectre simulator command parsing and recursive input fingerprinting."
scope:
  verification:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Sonnet is co-credited for correcting DEF cache input handling, including rejection of a second COMPONENTS section after NETS."
  sources: [development-code, development-retained]
  reviewedAt: "2026-11-23"
access: "Public source with prebuilt manylinux_2_28 wheels for CPython 3.14 and 3.15 alongside local Rust extension builds; Python 3.14 or newer is required, and the Tcl-based SDC tool needs Tcl 8.6 or newer."
addedAt: "2026-11-23"
reviewedAt: "2026-12-29"
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/smprather/open-eda-file-tools"
    purpose: "code"
  - id: "activity"
    title: "Reviewed substantive implementation on the default branch"
    url: "https://github.com/smprather/open-eda-file-tools/commit/c93723815679e0ff4c83614645a0ac13d020e456"
  - id: "evidence"
    title: "Reviewed reference or implementation example"
    url: "https://github.com/smprather/open-eda-file-tools/blob/1289d2298752e55638dd17b65fe84a93ba9897cb/tests/test_compare.py"
  - id: "development-code"
    title: "Attributed executable implementation"
    url: "https://github.com/smprather/open-eda-file-tools/commit/517372258adbc38edbe9e3d7d9ab6b4a57305b3e"
  - id: "development-retained"
    title: "Retained implementation at the reviewed revision"
    url: "https://github.com/smprather/open-eda-file-tools/blob/1289d2298752e55638dd17b65fe84a93ba9897cb/core/src/def.rs"
  - id: "release-2026-12-29"
    title: "Release v2026.12.29 with SPICE/Spectre netlist, reference, command and fingerprinting support"
    url: "https://github.com/smprather/open-eda-file-tools/releases/tag/v2026.12.29"
  - id: "maintenance-20261228"
    title: "December 28 spice_tools symlink lookup, ngspice pre_osdi/endc and path_aliases commit"
    url: "https://github.com/smprather/open-eda-file-tools/commit/40feda63571e82932f46fc9b37cbfb1d6e94c2e9"
---

### Implementation

The comparison API and tests support cell- and arc-level review rather than library characterization or a replacement STA engine. The physical-data tooling also exposes layout inspection and clock-tree tracing. Initial May parsing work, October comparison repairs and November physical-data support establish sustained use cases. [Implementation](#source-activity) · [Reviewed evidence](#source-evidence).

### Maintenance evidence

Reviewed December 29, 2026. Release `v2026.12.29` expanded `spice_tools` with native Spectre netlist parsing, line-ordered direct file-reference extraction, ngspice/HSPICE/Spectre simulator command parsing and recursive BLAKE3 input fingerprinting, alongside prebuilt `manylinux_2_28` wheels for CPython 3.14 and 3.15. The December 28, 2026 UTC commit `40feda63571e82932f46fc9b37cbfb1d6e94c2e9` preserves symlink parent-directory resolution for relative includes, detects ngspice `pre_osdi` loads and bare `endc` block terminators, and adds `path_aliases` prefix rewriting for portable cache keys, establishing the updated meaningful checkpoint. [Release v2026.12.29](#source-release-2026-12-29) · [December 28 spice_tools update](#source-maintenance-20261228).

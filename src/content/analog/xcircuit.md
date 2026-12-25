---
name: XCircuit
aliases:
  - xcircuit
description: C, Tcl/Tk and X11/Cairo schematic capture editor producing PostScript schematics and hierarchical SPICE, sim and PCB netlists with open-PDK symbol libraries. It includes an optional compile-time SPICE-to-schematic generator with multi-page splitting, while its legacy ngspice pipe code does not provide a modern simulation harness.
scope:
  design:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Maintainer commits in December 2026 credit Claude Opus 5.6 for replacing the automatic schematic generation placer/router and implementing multi-page schematic splitting and netlist fixes. The credited asg/split.c module remains retained at the reviewed master head.
  sources:
    - activity
    - development-asg-rewrite
    - asg-splitter
  reviewedAt: '2026-12-25'
access: Public GPL-2.0-or-later C/Tcl/Tk/X11/Cairo source with Apache-2.0 rewritten automatic schematic generation modules under asg/. Requires a Unix autotools build environment with X11, Cairo and Tcl/Tk dependencies.
addedAt: '2026-12-25'
reviewedAt: '2026-12-25'
sources:
  - id: site
    title: Official Open Circuit Design XCircuit overview and manuals
    url: http://opencircuitdesign.com/xcircuit/
    purpose: official
  - id: code
    title: Canonical XCircuit repository
    url: https://github.com/RTimothyEdwards/XCircuit
    purpose: code
  - id: activity
    title: December 2026 multi-page schematic splitting and netlisting update
    url: https://github.com/RTimothyEdwards/XCircuit/commit/08bba1c4ce2324f0e1be050a93f783d448feb4a1
  - id: earlier-maintenance
    title: April 2026 UTF-8 input-method null-check fix in release 3.10.44
    url: https://github.com/RTimothyEdwards/XCircuit/commit/30032514f600e5c2901479cf455fcb2952f0278f
  - id: july-flate-fix
    title: July 2026 PostScript Flate buffer checksum bug fix
    url: https://github.com/RTimothyEdwards/XCircuit/commit/9051f4804fe8f6386272085f604c9238e5ac0b05
  - id: development-asg-rewrite
    title: December 2026 Claude-credited ASG placer and router replacement
    url: https://github.com/RTimothyEdwards/XCircuit/commit/c4d63e00b6e19f55a98877f967f0f7fb736dbe36
  - id: core-entry
    title: Core X11, Cairo and Tcl/Tk application entry point
    url: https://github.com/RTimothyEdwards/XCircuit/blob/08bba1c4ce2324f0e1be050a93f783d448feb4a1/xcircuit.c
  - id: schematic-core
    title: Schematic capture, hierarchy and symbol library management
    url: https://github.com/RTimothyEdwards/XCircuit/blob/08bba1c4ce2324f0e1be050a93f783d448feb4a1/schema.c
  - id: netlist-extractor
    title: Hierarchical SPICE, sim and PCB netlist extractor
    url: https://github.com/RTimothyEdwards/XCircuit/blob/08bba1c4ce2324f0e1be050a93f783d448feb4a1/netlist.c
  - id: spice-parser
    title: SPICE netlist parser feeding automatic schematic generation
    url: https://github.com/RTimothyEdwards/XCircuit/blob/08bba1c4ce2324f0e1be050a93f783d448feb4a1/spiceparser/xcircspice.c
  - id: asg-splitter
    title: Retained multi-page automatic schematic splitter implementation
    url: https://github.com/RTimothyEdwards/XCircuit/blob/08bba1c4ce2324f0e1be050a93f783d448feb4a1/asg/split.c
  - id: postscript-io
    title: PostScript and EPS schematic serialization with Flate encoding
    url: https://github.com/RTimothyEdwards/XCircuit/blob/08bba1c4ce2324f0e1be050a93f783d448feb4a1/files.c
---

### Scope and limits

Design covers interactive schematic capture, hierarchical symbol library management (including `sky130` and `ihp-sg13cmos5l` libraries), hierarchical SPICE/sim/PCB netlist extraction and compile-time optional SPICE-to-schematic automatic schematic generation (ASG) with multi-page splitting. Simulation and Layout are absent: legacy background-pipe routines in `ngspice.c` target a patched historical `ng-spice-rework-17` build rather than a maintained modern simulation runner, and XCircuit performs schematic drawing rather than IC mask layout. Runtime AI is false because all editing, netlisting and ASG placement/routing algorithms are deterministic C code. [Official site](#source-site) · [Schematic core](#source-schematic-core) · [Netlist extractor](#source-netlist-extractor).

XCircuit is a Unix X11/Tcl/Tk/Cairo autotools desktop codebase, and the maintainer notes that the December 2026 rewritten ASG placer, router and multi-page splitter remain a compile-time optional feature under active iteration. Core code is GPL-2.0-or-later while rewritten `asg/` modules carry Apache-2.0 headers. [Core entry](#source-core-entry) · [ASG rewrite](#source-development-asg-rewrite).

### Implementation

The C and Tcl/Tk implementation manages schematic pages, hierarchical symbols and PostScript/EPS serialization with Flate encoding, extracts hierarchical SPICE, sim and PCB netlists, parses SPICE decks through `spiceparser/xcircspice.c` and optionally places, routes and splits multi-page schematics through the `asg/` modules. [Schematic core](#source-schematic-core) · [Netlist extractor](#source-netlist-extractor) · [SPICE parser](#source-spice-parser) · [ASG splitter](#source-asg-splitter) · [PostScript serialization](#source-postscript-io).

### Maintenance evidence

First-parent `master` history spans 5 separate active months across 2026. On April 28, 2026 (`30032514f600e5c2901479cf455fcb2952f0278f`, 14:26:52 UTC, tag `3.10.44`), an executable fix guarded `XIC` null dereferences in UTF-8 input-method handling; on July 26, 2026 (`9051f4804fe8f6386272085f604c9238e5ac0b05`, 21:34:24 UTC), a fix repaired Flate-encoded PostScript buffer checksum corruption in `files.c`. December 2026 work replaced the ASG placer and router (`c4d63e00b6e19f55a98877f967f0f7fb736dbe36`) and reached the reviewed meaningful checkpoint `08bba1c4ce2324f0e1be050a93f783d448feb4a1` on December 25, 2026 at 01:00:28 UTC, adding `asg/split.c` multi-page splitting and multi-page netlisting fixes across 19 files. Static source inspection only; XCircuit was not compiled or launched during review. [Latest checkpoint](#source-activity) · [April fix](#source-earlier-maintenance) · [July fix](#source-july-flate-fix) · [ASG rewrite](#source-development-asg-rewrite).

### Development provenance

Maintainer R. Timothy Edwards explicitly credits Claude models in first-parent `master` commits for retained executable C code: Claude Opus 5 for the July 26, 2026 Flate checksum repair in `files.c` (`9051f4804fe8f6386272085f604c9238e5ac0b05`), Claude Opus 5.6 for replacing the ASG placer and router (`c4d63e00b6e19f55a98877f967f0f7fb736dbe36`) and Claude Opus 5.6 for implementing multi-page splitting in `asg/split.c` and multi-page netlist fixes at `08bba1c4ce2324f0e1be050a93f783d448feb4a1`. Retention of `asg/split.c` and `files.c` at `master` head establishes `AI-ASSISTED` independently of runtime Design. [Latest credited commit](#source-activity) · [ASG rewrite](#source-development-asg-rewrite) · [Retained splitter](#source-asg-splitter) · [July fix](#source-july-flate-fix).

### Selection boundary

XCircuit provides a long-standing PostScript-native schematic capture, hierarchical netlister and SPICE-to-schematic generator within Tim Edwards's Open Circuit Design suite alongside cataloged Magic, Netgen and Open PDKs. No Golden Company relation applies. [Canonical repository](#source-code) · [Latest checkpoint](#source-activity).

---
name: "cantools"
aliases: []
description: "Python CAN database toolkit supporting DBC, KCD, SYM, ARXML and CDD definitions for live bus signal monitoring, saved-log decoding and plotting, C codec generation, and automated ECU bus testing via its Tester class. Live monitoring and hardware-in-the-loop testing require a supported python-can adapter or virtual bus."
scope:
  acquisition:
    ai: false
  analysis:
    ai: false
  test:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Code is credited on commit e7220630 adding _get_multiplexer_ids() to preserve initial multiplexer selectors without signals in cantools.tester, merged via PR #1039 and retained in src/cantools/tester.py."
  sources:
    - ai-tester-mux
    - pr-1039-merge
    - tester-impl
  reviewedAt: "2027-01-02"
access: "MIT-licensed Python >=3.11 package depending on python-can>=4.6.0 (with optional matplotlib plotting extra); live monitoring and ECU testing require a supported python-can hardware adapter or virtual bus, while database parsing, log decoding, plotting and C codegen run offline."
addedAt: "2027-01-02"
reviewedAt: "2027-01-02"
sources:
  - id: code
    title: "Canonical cantools repository"
    url: "https://github.com/cantools/cantools"
    purpose: code
  - id: website
    title: "Official cantools documentation"
    url: "https://cantools.readthedocs.io/"
    purpose: official
  - id: activity
    title: "Merge PR #1058 fixing DBC multiplexed signal marker assertion with regression test"
    url: "https://github.com/cantools/cantools/commit/756edcb5a7ad619c5538f03226a157b70f79006d"
  - id: release-46-0-0
    title: "cantools 46.0.0 release"
    url: "https://github.com/cantools/cantools/releases/tag/46.0.0"
  - id: ai-tester-mux
    title: "Claude Code credited _get_multiplexer_ids() fix in cantools.tester"
    url: "https://github.com/cantools/cantools/commit/e7220630b6e0b69527a992f01107be3d822638d3"
  - id: pr-1039-merge
    title: "Merge PR #1039 integrating tester initial multiplexer selector fix"
    url: "https://github.com/cantools/cantools/commit/21b09622878399f57d6315aec78242f74252c728"
  - id: ai-plot-remote-guard
    title: "Claude Code credited remote-frame guard in plot subcommand"
    url: "https://github.com/cantools/cantools/commit/5d66ea21131cdcdd3bf6cb072c83bc85f6ccd876"
  - id: readme
    title: "cantools README and CLI overview"
    url: "https://github.com/cantools/cantools/blob/756edcb5a7ad619c5538f03226a157b70f79006d/README.rst"
  - id: license
    title: "MIT license text"
    url: "https://github.com/cantools/cantools/blob/756edcb5a7ad619c5538f03226a157b70f79006d/LICENSE"
  - id: pyproject
    title: "Package metadata, Python version and python-can dependency"
    url: "https://github.com/cantools/cantools/blob/756edcb5a7ad619c5538f03226a157b70f79006d/pyproject.toml"
  - id: monitor-cli
    title: "Live CAN bus monitor CLI subcommand"
    url: "https://github.com/cantools/cantools/blob/756edcb5a7ad619c5538f03226a157b70f79006d/src/cantools/subparsers/monitor.py"
  - id: decode-cli
    title: "CAN log decoder CLI subcommand"
    url: "https://github.com/cantools/cantools/blob/756edcb5a7ad619c5538f03226a157b70f79006d/src/cantools/subparsers/decode.py"
  - id: plot-remote-guard
    title: "Retained remote-frame guard in cantools plot subcommand"
    url: "https://github.com/cantools/cantools/blob/756edcb5a7ad619c5538f03226a157b70f79006d/src/cantools/subparsers/plot.py#L417-L419"
  - id: tester-impl
    title: "Retained _get_multiplexer_ids() implementation in cantools.tester"
    url: "https://github.com/cantools/cantools/blob/756edcb5a7ad619c5538f03226a157b70f79006d/src/cantools/tester.py#L83-L103"
---

### Scope and limits

cantools provides conventional Acquisition, Analysis and Test on top of CAN database definitions (`DBC`, `KCD`, `SYM`, `ARXML`, `CDD`). Acquisition covers live bus signal capture and interactive terminal monitoring (`cantools monitor`); Analysis covers offline log decoding (`cantools decode`), signal plotting (`cantools plot`), database inspection and C encoder/decoder generation; Test covers the `cantools.tester.Tester` harness for sending database-defined messages and asserting expected ECU responses on a live or virtual bus. Low-level CAN interface setup and hardware driver control are delegated to `python-can`, so Control is intentionally omitted rather than inherited from the transport layer. [Official documentation](#source-website) · [README](#source-readme) · [Package metadata](#source-pyproject) · [License](#source-license).

### Implementation

The MIT-licensed Python >=3.11 package depends on `python-can>=4.6.0` (with an optional `matplotlib` plotting extra) and structures its CLI into subparsers (`src/cantools/subparsers/monitor.py`, `decode.py`, `plot.py`) alongside the programmatic `cantools.tester` ECU test runner (`src/cantools/tester.py`). Database parsers and codecs operate offline on local files, while `monitor` and `Tester` bind to a user-configured `python-can` bus interface. [Monitor CLI](#source-monitor-cli) · [Decode CLI](#source-decode-cli) · [Plot remote-frame guard](#source-plot-remote-guard) · [Tester implementation](#source-tester-impl).

### Maintenance evidence

First-parent history on `master` reflects regular late-2026 releases and parser, plotter and tester fixes: December 14, 2026 publishes release `46.0.0`, December 30, 2026 merges PR #1039 fixing initial multiplexer selector handling in `cantools.tester`, December 31, 2026 fixes remote-frame handling in `cantools plot`, and December 31, 2026 merges PR #1058 fixing DBC multiplexed signal marker validation with a regression test. All dates are UTC committer or release publication dates. [Release 46.0.0](#source-release-46-0-0) · [PR #1039 merge](#source-pr-1039-merge) · [Plot remote-frame fix](#source-ai-plot-remote-guard) · [PR #1058 merge](#source-activity).

### Development provenance

Commit `e7220630b6e0b69527a992f01107be3d822638d3` on December 30, 2026 carries an explicit `Assisted by Claude Code` credit for adding `_get_multiplexer_ids()` in `src/cantools/tester.py` so initial multiplexer selector IDs without attached signals remain valid; it merged via PR #1039 (`21b09622878399f57d6315aec78242f74252c728`) and remains retained at lines 83–103 of `src/cantools/tester.py`. Commit `5d66ea21131cdcdd3bf6cb072c83bc85f6ccd876` on December 31, 2026 also carries `Assisted by Claude Code` for skipping remote frames in `cantools plot`, retained at lines 417–419 of `src/cantools/subparsers/plot.py`. This establishes AI-ASSISTED for those credited retained fixes without attributing unrelated code to AI; all runtime AI stage flags remain false. [Claude Code tester fix](#source-ai-tester-mux) · [PR #1039 merge](#source-pr-1039-merge) · [Retained tester code](#source-tester-impl) · [Plot remote-frame fix](#source-ai-plot-remote-guard) · [Retained plot guard](#source-plot-remote-guard).

### Selection boundary

cantools complements `python-can` by adding database-driven signal decoding, live signal monitoring, plotting and automated ECU message/response testing above the raw CAN frame transport layer; shared dependency on `python-can` is noted without duplicating bus-driver Control claims. Review covered public source code and commit history only; no physical CAN hardware or ECU test bench was independently executed. [Canonical repository](#source-code) · [Official documentation](#source-website).

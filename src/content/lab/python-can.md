---
name: "python-can"
aliases: []
description: "Python library and command-line utilities (can_logger, can_viewer, can_player, logconvert) for configuring CAN and CAN-FD interfaces, transmitting and capturing live bus frames, and converting or inspecting saved ASC, BLF, SQLite and CSV logs. Live bus access requires a supported hardware adapter and OS or vendor driver."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.6 is credited on PR #2243 ensuring SqliteWriter flushes all buffered messages on shutdown with regression test coverage; the stop-drain loop remains retained in can/io/sqlite.py."
  sources:
    - ai-sqlite-flush-fix
    - sqlite-retained
  reviewedAt: "2026-12-29"
access: "LGPL-3.0-only Python >=3.11 library; live bus operation requires a supported CAN/CAN-FD adapter and OS or vendor driver (SocketCAN, PCAN, Vector XL, Kvaser, IXXAT, NI-XNET, SYSTEC, gs_usb or SLCAN), while virtual bus and log tools run without hardware."
addedAt: "2026-12-29"
reviewedAt: "2026-12-29"
sources:
  - id: website
    title: "Official python-can documentation"
    url: "https://python-can.readthedocs.io"
    purpose: official
  - id: code
    title: "Canonical python-can repository"
    url: "https://github.com/hardbyte/python-can"
    purpose: code
  - id: activity
    title: "Fix SYSTEC single receive filter register conversion (PR #2248)"
    url: "https://github.com/hardbyte/python-can/commit/70e3bebe38713a75ca5a5da54480fa8f4bb59dcf"
  - id: release-4-7-0
    title: "python-can v4.7.0 release"
    url: "https://github.com/hardbyte/python-can/releases/tag/v4.7.0"
  - id: ai-sqlite-flush-fix
    title: "Claude-credited SqliteWriter shutdown flush fix (PR #2243)"
    url: "https://github.com/hardbyte/python-can/commit/ef0f5b6ed3e11932e975844fbbebd82e40daa048"
  - id: ai-candump-timestamps
    title: "Claude-credited candump timestamp preservation fix (PR #2224)"
    url: "https://github.com/hardbyte/python-can/commit/e66348909dc6c2c9f97fd6274720d5871dde103e"
  - id: bit-timing-solver
    title: "Align BitTiming validation and sample-point solver with ISO 11898-1 (PR #2147)"
    url: "https://github.com/hardbyte/python-can/commit/ff052f7fcccb976d50851e02f04ac52e34e0ba17"
  - id: pyproject
    title: "Package metadata and CLI entry points"
    url: "https://github.com/hardbyte/python-can/blob/70e3bebe38713a75ca5a5da54480fa8f4bb59dcf/pyproject.toml"
  - id: license
    title: "LGPL-3.0 license text"
    url: "https://github.com/hardbyte/python-can/blob/70e3bebe38713a75ca5a5da54480fa8f4bb59dcf/LICENSE.txt"
  - id: bus-interface
    title: "Unified CAN bus interface loader"
    url: "https://github.com/hardbyte/python-can/blob/70e3bebe38713a75ca5a5da54480fa8f4bb59dcf/can/interface.py"
  - id: logger-cli
    title: "Live bus frame capture CLI (can_logger)"
    url: "https://github.com/hardbyte/python-can/blob/70e3bebe38713a75ca5a5da54480fa8f4bb59dcf/can/logger.py"
  - id: logconvert-cli
    title: "Saved CAN log format conversion utility"
    url: "https://github.com/hardbyte/python-can/blob/70e3bebe38713a75ca5a5da54480fa8f4bb59dcf/can/logconvert.py"
  - id: sqlite-retained
    title: "Retained SqliteWriter shutdown buffer-drain loop"
    url: "https://github.com/hardbyte/python-can/blob/70e3bebe38713a75ca5a5da54480fa8f4bb59dcf/can/io/sqlite.py#L233-L242"
---

### Scope and limits

python-can provides conventional Control, Acquisition and Analysis for CAN and CAN-FD hardware buses and saved bus logs. Control covers bit-timing configuration, hardware receive-filter setup, periodic/on-demand frame transmission and bus playback (`can_player`); Acquisition covers live timestamped bus frame capture and streaming (`can_logger`, `can_viewer`, `Notifier`); Analysis covers reading, inspecting and converting saved `ASC`, `BLF`, `SQLite`, `CSV` and `candump` log files (`logconvert`, `can.io`). Physical bus communication requires a supported adapter and OS or vendor driver, and DBC signal decoding or higher-layer automotive test suites are handled by separate libraries. [Official documentation](#source-website) · [Package metadata](#source-pyproject) · [License](#source-license).

### Implementation

The LGPL-3.0 Python >=3.11 package exposes a uniform `Bus` abstraction (`can/interface.py`) spanning SocketCAN, PCAN, Vector XL, Kvaser, IXXAT, NI-XNET, SYSTEC, `gs_usb`, SLCAN and virtual backends, paired with ISO 11898-1 `BitTiming` helpers, `can.io` readers/writers (`sqlite.py`) and CLI utilities (`can/logger.py`, `can/logconvert.py`). [Bus interface](#source-bus-interface) · [Logger CLI](#source-logger-cli) · [Log converter](#source-logconvert-cli) · [SQLite writer](#source-sqlite-retained).

### Maintenance evidence

First-parent history on the default branch includes regular releases and driver/I/O fixes across late 2026: November 22, 2026 aligns `BitTiming` validation and `from_sample_point` solving with ISO 11898-1 (PR #2147), December 19, 2026 publishes `v4.7.0`, December 22, 2026 fixes `SqliteWriter.stop()` buffer flushing (PR #2243), and December 25, 2026 fixes single receive-filter register conversion in the SYSTEC backend with unit tests (PR #2248). All dates are UTC committer dates. [BitTiming solver](#source-bit-timing-solver) · [Release v4.7.0](#source-release-4-7-0) · [SQLite flush fix](#source-ai-sqlite-flush-fix) · [SYSTEC filter fix](#source-activity).

### Development provenance

First-parent commit `ef0f5b6ed3e11932e975844fbbebd82e40daa048` on December 22, 2026 (PR #2243) carries a `Co-authored-by` trailer crediting Claude Opus 5.6 for modifying `can/io/sqlite.py` and its tests so `SqliteWriter` drains all queued frames before exiting when stopped; the buffer-drain condition remains retained at lines 233–242 of `can/io/sqlite.py`. Earlier December 18, 2026 commit `e66348909dc6c2c9f97fd6274720d5871dde103e` (PR #2224) also carries Claude Sonnet 5.5 co-author trailers for preserving supplied timestamps in `candump` logs. This establishes AI-ASSISTED for those credited retained changes without attributing unrelated historical code to AI; all runtime AI stage flags remain false. [SQLite flush fix](#source-ai-sqlite-flush-fix) · [Retained SQLite writer](#source-sqlite-retained) · [Candump timestamp fix](#source-ai-candump-timestamps).

### Selection boundary

python-can complements generic oscilloscope/logic-analyzer tools and higher-level automotive protocol decoders by providing the multi-vendor Python CAN/CAN-FD hardware transport, capture and log-conversion layer. Vendor backend names denote supported hardware interfaces rather than a Golden Company relation. Review covered public source code and commit history only; no physical CAN adapter or bus hardware was independently tested. [Canonical repository](#source-code) · [Bus interface](#source-bus-interface).

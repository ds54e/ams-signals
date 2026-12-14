---
name: "pyMSO5000"
aliases: []
description: "Python client and MCP server for RIGOL MSO5000 oscilloscopes, with analog and deep-memory waveforms, logic capture and protocol-event decoding. Optional hosted-model prompts guide trigger diagnosis, settings and signal interpretation, while instrument transfer and scaling remain deterministic."
scope:
  control: { ai: true }
  acquisition: { ai: false }
  analysis: { ai: true }
access: "MIT; requires compatible MSO5000 hardware, firmware, probes and options; optional AI workflows require an external MCP model host."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical project source"
    url: "https://github.com/mabl/pyMSO5000"
    purpose: code
  - id: activity
    title: "Reviewed meaningful first-parent implementation checkpoint"
    url: "https://github.com/mabl/pyMSO5000/commit/76cc1bccf4c371a1f373120efa221605b0f04189"
  - id: maintenance-earlier
    title: "Earlier technical maintenance checkpoint"
    url: "https://github.com/mabl/pyMSO5000/commit/8b1028941e5dcd11c32dbf33ae108eda4918fc34"
  - id: file-1
    title: "Pinned LICENSE"
    url: "https://github.com/mabl/pyMSO5000/blob/48ebacc0317ada6d6f54a58ab03916c5d5a44e80/LICENSE"
  - id: file-2
    title: "Pinned src/pymso5000/mcp_server/prompts.py"
    url: "https://github.com/mabl/pyMSO5000/blob/48ebacc0317ada6d6f54a58ab03916c5d5a44e80/src/pymso5000/mcp_server/prompts.py"
  - id: file-3
    title: "Pinned src/pymso5000/mcp_server/server.py"
    url: "https://github.com/mabl/pyMSO5000/blob/48ebacc0317ada6d6f54a58ab03916c5d5a44e80/src/pymso5000/mcp_server/server.py"
  - id: file-4
    title: "Pinned src/pymso5000/scope.py"
    url: "https://github.com/mabl/pyMSO5000/blob/48ebacc0317ada6d6f54a58ab03916c5d5a44e80/src/pymso5000/scope.py"
  - id: file-5
    title: "Pinned src/pymso5000/api/waveform.py"
    url: "https://github.com/mabl/pyMSO5000/blob/48ebacc0317ada6d6f54a58ab03916c5d5a44e80/src/pymso5000/api/waveform.py"
  - id: file-6
    title: "Pinned src/pymso5000/api/waveform_analysis.py"
    url: "https://github.com/mabl/pyMSO5000/blob/48ebacc0317ada6d6f54a58ab03916c5d5a44e80/src/pymso5000/api/waveform_analysis.py"
  - id: file-7
    title: "Pinned src/pymso5000/api/decode_events.py"
    url: "https://github.com/mabl/pyMSO5000/blob/48ebacc0317ada6d6f54a58ab03916c5d5a44e80/src/pymso5000/api/decode_events.py"
  - id: file-8
    title: "Pinned README.md"
    url: "https://github.com/mabl/pyMSO5000/blob/48ebacc0317ada6d6f54a58ab03916c5d5a44e80/README.md"
---

### Selection boundary

The client validates channel settings, orders writes and checks instrument errors and readback. Waveform APIs retrieve bounded analog records and packed digital captures, while analysis APIs summarize regions, find edges and parse measured decoder events. [scope.py](#source-file-4) · [waveform.py](#source-file-5) · [waveform_analysis.py](#source-file-6) · [decode_events.py](#source-file-7).

Registered prompts direct a hosted model through state-dependent trigger diagnosis and signal characterization, including comparing capture extrema with instrument measurements and identifying missed narrow features. These substantive decisions support Control and Analysis AI for the optional prompt workflow. [prompts.py](#source-file-2) · [server.py](#source-file-3).

### Scope and limits

The deterministic API is usable without a model; an MCP call alone is not AI. Upstream measured behavior is particularly tied to MSO5074 firmware 00.01.03.03.00, so other firmware and option combinations need separate verification. The project regression suite does not establish a user-facing Test stage. [prompts.py](#source-file-2) · [LICENSE](#source-file-1).

### Maintenance evidence

August 5, 2026 integrates logic-analyzer support and protocol decoding through PR #4. The August 4 PR #3 integration preserves successful measurements when a batch contains failures and distinguishes readback failure from refused writes. The newer release/version head is not used as meaningful activity. [Current checkpoint](#source-activity) · [Earlier maintenance](#source-maintenance-earlier).

Reviewed December 14, 2026 from source and the supplied repository-history review. No hardware measurements or upstream regression runs were independently reproduced.

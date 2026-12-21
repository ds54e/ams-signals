---
name: "Siglent SDS MCP"
aliases: []
description: "MCP server for configuring Siglent SDS oscilloscopes, retrieving waveforms and running generator-to-scope loopback checks. Instrument-specific SCPI sequencing requires physical instrument access, while the repeatable loopback procedure additionally needs an SDG generator; MCP exposure alone does not provide runtime AI."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  test:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is co-credited on the connection supersession and audit correction integrated through the audit-log merge. Explicit superseded-attempt handling remains in the pinned connection implementation."
  sources:
    - ai-credit-commit
    - ai-retained-impl
  reviewedAt: '2026-12-21'
access: "MIT source; physical SDS access through its network SCPI endpoint is required. Loopback checks also require an SDG generator, cable and the separate siglent-sdg-mcp package."
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/MagnusJohansson/siglent-sds-mcp"
    purpose: code
  - id: activity
    title: "November audit logging and connection outcome integration"
    url: "https://github.com/MagnusJohansson/siglent-sds-mcp/commit/d864cfab3c3dc5b3998889d8d5d59b00731fc552"
  - id: earlier-maintenance
    title: "November command pacing and trigger corrections"
    url: "https://github.com/MagnusJohansson/siglent-sds-mcp/commit/01fe04c6ca1dad3055dc4d9b2c00a2abe1947175"
  - id: readme
    title: "Project workflows and hardware prerequisites"
    url: "https://github.com/MagnusJohansson/siglent-sds-mcp/blob/721c27c57d007fde693c06bb14d38040724f47af/README.md"
  - id: license
    title: "Project license terms"
    url: "https://github.com/MagnusJohansson/siglent-sds-mcp/blob/721c27c57d007fde693c06bb14d38040724f47af/LICENSE"
  - id: ai-credit-commit
    title: "Claude-credited connection supersession and audit repair"
    url: "https://github.com/MagnusJohansson/siglent-sds-mcp/commit/8b3e415d7f73e4dd0f7881165aa5a11f50aa8d03"
  - id: ai-retained-impl
    title: "Retained connection outcome and SCPI transport implementation"
    url: "https://github.com/MagnusJohansson/siglent-sds-mcp/blob/721c27c57d007fde693c06bb14d38040724f47af/src/connection.ts"
  - id: acquisition-control
    title: "Acquisition, timebase and trigger configuration"
    url: "https://github.com/MagnusJohansson/siglent-sds-mcp/blob/721c27c57d007fde693c06bb14d38040724f47af/src/tools/acquisition.ts"
  - id: channel-control
    title: "Physical oscilloscope channel configuration"
    url: "https://github.com/MagnusJohansson/siglent-sds-mcp/blob/721c27c57d007fde693c06bb14d38040724f47af/src/tools/channel.ts"
  - id: waveform-readback
    title: "Binary waveform retrieval and sample output"
    url: "https://github.com/MagnusJohansson/siglent-sds-mcp/blob/721c27c57d007fde693c06bb14d38040724f47af/src/tools/waveform.ts"
  - id: loopback-test
    title: "Physical generator-to-scope loopback procedure"
    url: "https://github.com/MagnusJohansson/siglent-sds-mcp/blob/721c27c57d007fde693c06bb14d38040724f47af/scripts/e2e-loopback.mjs"
---

### Scope and limits

Physical operation requires a compatible SDS oscilloscope reachable through its network SCPI endpoint; an MCP client alone cannot replace instrument access. The inspected transport uses TCP SCPI directly, so a separate VISA runtime is not implied. Loopback checks also require an SDG generator, cable and the separate siglent-sdg-mcp package. Full model-family compatibility was not independently verified. [Project guide](#source-readme) · [Transport](#source-ai-retained-impl) · [Loopback procedure](#source-loopback-test) · [License](#source-license).

### Implementation

Acquisition and channel tools configure timebase, trigger and input settings. The waveform reader retrieves binary measured payloads and returns time/voltage samples. The loopback procedure coordinates generator and scope, checks measured signals against limits and attempts settings restoration, with documented exceptions for some generator parameters. These support Control, Acquisition and Test; routine waveform scaling does not add Analysis. MCP exposure supplies an interface, not model-driven instrument decisions. [Acquisition controls](#source-acquisition-control) · [Channels](#source-channel-control) · [Waveform readback](#source-waveform-readback) · [Loopback checks](#source-loopback-test).

### Maintenance evidence

November 16, 2026 integrates audit logging, connection outcomes and executable regressions. November 13 separately repairs SDS1202X-E command pacing, trigger behavior and waveform timing after the February implementation. The later dependency pin in the loopback script is not promoted over the substantive audit integration. Dates use UTC commit history. [Audit integration](#source-activity) · [Instrument corrections](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is explicitly coauthor-credited with an Anthropic address on the connection supersession correction and regression tests. That side-branch contribution was integrated by the audit-log merge; the current connection source explicitly distinguishes superseded attempts from independent failures. This establishes AI-ASSISTED development while every functional stage remains conventional. [Credited correction](#source-ai-credit-commit) · [Integration](#source-activity) · [Retained implementation](#source-ai-retained-impl).

### Selection boundary

Instrument-specific pacing, waveform retrieval and a physical loopback procedure give this project an engineering role beyond generic MCP transport. Source review did not include running upstream tests, operating instruments or reproducing reported hardware checks. [Canonical implementation](#source-code).

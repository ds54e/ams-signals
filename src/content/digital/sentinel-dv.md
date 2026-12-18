---
name: "Sentinel DV"
aliases: []
description: "Read-only verification-evidence server with packaged skills for AI agents performing regression triage, causal failure analysis and coverage planning. Models query bounded UVM, assertion, coverage and waveform evidence indexed in DuckDB; replay and run requests produce reviewable commands rather than executing simulations or editing RTL."
scope:
  verification:
    ai: true
access: "Public source implementation; tool and environment requirements are documented by the project."
addedAt: "2026-09-05"
reviewedAt: "2026-12-18"
sources:
  - id: "code"
    title: "Canonical Sentinel DV repository"
    url: "https://github.com/kiranreddi/sentinel-dv"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed revision"
    url: "https://github.com/kiranreddi/sentinel-dv/blob/0915256a8eda99ad2a5a5a2529d658e1bba8b6cc/README.md"
  - id: "implementation"
    title: "Reviewed implementation: sentinel_dv/adapters/waveform_summary.py"
    url: "https://github.com/kiranreddi/sentinel-dv/blob/0915256a8eda99ad2a5a5a2529d658e1bba8b6cc/sentinel_dv/adapters/waveform_summary.py"
  - id: "activity"
    title: "Fix clean-clone skill verification and security audit"
    url: "https://github.com/kiranreddi/sentinel-dv/commit/c8acc00a4ebd4b0a9079b1aa770bcfefbce63770"
  - id: "website"
    title: "Official project documentation"
    url: "https://kiranreddi.github.io/sentinel-dv/"
    purpose: "official"
  - id: "debug-skill"
    title: "Packaged causal failure-debugging workflow"
    url: "https://github.com/kiranreddi/sentinel-dv/blob/0915256a8eda99ad2a5a5a2529d658e1bba8b6cc/skills/sentinel-dv-failure-debugging/SKILL.md"
  - id: "coverage-skill"
    title: "Packaged coverage-prioritization workflow"
    url: "https://github.com/kiranreddi/sentinel-dv/blob/0915256a8eda99ad2a5a5a2529d658e1bba8b6cc/skills/sentinel-dv-coverage-closure/SKILL.md"
  - id: mcp-error-checks-checkpoint
    title: "December 8 MCP integration error-handling correction"
    url: https://github.com/kiranreddi/sentinel-dv/commit/97263ac45ac84d56f7f9fd9b86946329574c70b3
  - id: mcp-error-checks-implementation
    title: "Executable checks for MCP tool error responses"
    url: https://github.com/kiranreddi/sentinel-dv/blob/97263ac45ac84d56f7f9fd9b86946329574c70b3/scripts/verify_all_mcp_tools.py
  - id: mcp-error-checks-release
    title: "Release v2.3.2"
    url: https://github.com/kiranreddi/sentinel-dv/releases/tag/v2.3.2
---

### Scope and limits

The released failure-debugging skill builds causal timelines and tests hypotheses using bounded evidence; the coverage skill prioritizes reachable gaps and proposes specific follow-up tests or constraints. These model-hosted diagnostic decisions justify AI Verification beyond generic MCP access. The server remains read-only and its indexed evidence is not a model verdict. [Failure debugging](#source-debug-skill); [Coverage planning](#source-coverage-skill).

### Implementation

MCP tools expose verification evidence to the shipped host-agent debugging, regression-triage and coverage-planning skills. [Reviewed source](#source-readme).

### Maintenance evidence

Version v2.3.2 provides bounded artifact handling and 28 bounded tools. The December 8, 2026 checkpoint corrects executable integration checks for MCP errors, including feature-gated submit/replay `CONFIG_ERROR` responses. Requests still produce dry-run commands for review, preserving the read-only boundary. Copilot PR #4 does not establish development provenance because its executable entrypoint is absent from the reviewed head. [Implementation checkpoint](#source-mcp-error-checks-checkpoint) · [Implementation](#source-mcp-error-checks-implementation) · [Release v2.3.2](#source-mcp-error-checks-release).

Run submission and replay return commands for review; they do not execute simulations. Waveform summaries and bounded VCD analysis are not unrestricted native FSDB/WLF streaming. [Public update](#source-activity).

[Implementation inspected](#source-implementation).

Reviewed October 1, 2026. The documented skills are shipped for Codex, Claude Code and GitHub Copilot and call the implemented query tools. Coverage-advisor snippets are reviewable candidates; only a later indexed run can demonstrate closure. [README](#source-readme); [Coverage skill](#source-coverage-skill).

---
name: "ChipScoPy"
aliases:
  - "AMD Xilinx ChipScoPy"
description: "Python debug and characterization API for compatible AMD FPGA and SoC hardware, with triggered logic captures, transceiver eye scans and PCIe trace decoding. It configures debug cores, retrieves measured waveforms and derives eye-opening or link-state results through the required AMD server infrastructure."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for the release-version guard and bounded package-install retry logic retained in the publishing workflow."
  sources:
    - publishing-credit
    - publishing-workflow
  reviewedAt: '2026-12-22'
access: "Apache-2.0 client with EPL-2.0 TCF components and third-party exceptions; requires compatible AMD hardware, debug IP, cs_server and hw_server."
addedAt: '2026-12-22'
reviewedAt: '2026-12-22'
relations:
  - company: amd
    kind: organization-named-in-source
    source: readme
sources:
  - id: code
    title: "Canonical ChipScoPy implementation"
    url: "https://github.com/Xilinx/chipscopy"
    purpose: code
  - id: activity
    title: "PCIe trace acquisition and decoding integration"
    url: "https://github.com/Xilinx/chipscopy/commit/c31a2bd2e6c5f4ce95fe63ffe4eb107c38d9a9ac"
  - id: ibert-alias-repair
    title: "Separate IBERT action aliases from refreshable properties"
    url: "https://github.com/Xilinx/chipscopy/commit/d5d343fa9d817f2dba102c7adc443953f05f4e80"
  - id: readme
    title: "AMD project attribution and hardware requirements"
    url: "https://github.com/Xilinx/chipscopy/blob/e2736817cf2fa64306f3ce7fc6bf9713e8af3689/README.md"
  - id: ila-capture
    title: "ILA trigger configuration and waveform upload"
    url: "https://github.com/Xilinx/chipscopy/blob/e2736817cf2fa64306f3ce7fc6bf9713e8af3689/chipscopy/api/ila/ila.py"
  - id: eye-analysis
    title: "Measured eye-scan processing and opening calculations"
    url: "https://github.com/Xilinx/chipscopy/blob/e2736817cf2fa64306f3ce7fc6bf9713e8af3689/chipscopy/api/ibert/eye_scan/__init__.py"
  - id: pcie-trace
    title: "Hardened PCIe trace acquisition and decoding"
    url: "https://github.com/Xilinx/chipscopy/blob/e2736817cf2fa64306f3ce7fc6bf9713e8af3689/chipscopy/api/hardened_pcie.py"
  - id: publishing-credit
    title: "Claude-credited release guards and installation retries"
    url: "https://github.com/Xilinx/chipscopy/commit/07c0fbd20794e604aebdf2bdf2a1611d4b65b454"
  - id: publishing-workflow
    title: "Retained executable package publishing workflow"
    url: "https://github.com/Xilinx/chipscopy/blob/e2736817cf2fa64306f3ce7fc6bf9713e8af3689/.github/workflows/ext-publish-to-pypi.yml"
  - id: license
    title: "Client and TCF licensing terms"
    url: "https://github.com/Xilinx/chipscopy/blob/e2736817cf2fa64306f3ce7fc6bf9713e8af3689/LICENSE"
---

### Scope and limits

ChipScoPy controls debug cores, acquires live waveforms and analyzes measured eye scans and PCIe traces. Compatible hardware, debug IP and server tools are required; reviewed support excludes 7-Series and restricts Ultrascale+ to IBERT GTY. No board Design or separate Test workflow is claimed. [Requirements](#source-readme) · [Licensing](#source-license).

### Implementation

ILA routines configure probe comparisons and capture windows, arm the core and upload waveform payloads. Eye-scan processing computes BER-related measurements, eye openings and open area; the PCIe API decodes measured LTSSM words into states and durations. All reviewed functional stages use conventional code. [ILA capture](#source-ila-capture) · [Eye analysis](#source-eye-analysis) · [PCIe traces](#source-pcie-trace).

### Maintenance evidence

The June 25, 2026 integration separates IBERT reset and error-injection actions from refreshable properties. The November 25 integration adds hardened PCIe trace acquisition and decoding, demonstrating follow-up implementation across separate periods on the reviewed default branch's first-parent history. No hardware connection or measurement-accuracy test was independently performed. [IBERT repair](#source-ibert-alias-repair) · [PCIe integration](#source-activity).

### Development provenance

The November 30 executable publishing change explicitly credits Claude Opus 5.5 and implements an expected-version guard and bounded package-install retries. Both remain in the pinned workflow; attribution concerns release automation and does not attribute measurement algorithms to AI or imply runtime AI. [Credited change](#source-publishing-credit) · [Retained workflow](#source-publishing-workflow).

### Selection boundary

The reusable AMD debug-IP measurement stack complements LiteScope with ILA, IBERT and PCIe workflows beyond a generic command wrapper. The README identifies AMD as the project organization, supporting the named-in-source Company relation; the public client does not make the complete hardware and server toolchain open. [Project attribution](#source-readme).

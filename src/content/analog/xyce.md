---
name: "Xyce"
aliases: []
description: "Sandia-developed SPICE-compatible simulator for DC, transient, AC, noise and harmonic-balance analyses, with MPI parallel execution. Verilog-A models compile through ADMS into Xyce devices; GeneralExternal coupling and C, Python and VPI interfaces connect external models or mixed-signal workflows, subject to build and interface requirements."
scope:
  simulation:
    ai: false
access: "Public C++ implementation; build and solver-library requirements are documented by Sandia."
addedAt: "2026-09-05"
reviewedAt: "2026-12-05"
sources:
  - id: "site"
    title: "Official project documentation"
    url: "https://xyce.sandia.gov/"
    purpose: "official"
  - id: "code"
    title: "Canonical public source repository"
    url: "https://github.com/Xyce/Xyce"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed default-branch revision"
    url: "https://github.com/Xyce/Xyce/blob/6243c628a36dbf6431424722d7f5265e22752c4a/README.md"
  - id: "activity"
    title: "GeneralExternal error-weight masks and optional dependency discovery, September 21, 2026"
    url: "https://github.com/Xyce/Xyce/commit/6243c628a36dbf6431424722d7f5265e22752c4a"
  - id: "review-20261115-integration"
    title: "October 19 master correctness and Python-interface integration"
    url: "https://github.com/Xyce/Xyce/commit/e5b7b9bb5b221630c66654c059fc2d33524f5b21"
  - id: "review-20261115-analysis"
    title: "Retained missing-primary-analysis guard"
    url: "https://github.com/Xyce/Xyce/blob/e5b7b9bb5b221630c66654c059fc2d33524f5b21/src/AnalysisPKG/N_ANP_AnalysisManager.C"
  - id: "review-20261115-expression"
    title: "Retained node-versus-device expression lookup"
    url: "https://github.com/Xyce/Xyce/blob/e5b7b9bb5b221630c66654c059fc2d33524f5b21/src/UtilityPKG/ExpressionSrc/deviceExpressionGroup.C"
  - id: "review-20261115-pymi"
    title: "Retained nanobind Python-model harness"
    url: "https://github.com/Xyce/Xyce/blob/e5b7b9bb5b221630c66654c059fc2d33524f5b21/src/test/GenExtTestHarnesses/Xyce-PyMi.C.in"
  - id: "review-20261115-base-device"
    title: "Attribute-based model interface, legacy adapter and existing tests"
    url: "https://github.com/Xyce/Xyce/blob/e5b7b9bb5b221630c66654c059fc2d33524f5b21/utils/PythonModelInterface/BaseDevice.py"
  - id: "review-20261115-pymi-build"
    title: "Optional Python-model interpreter build requirements"
    url: "https://github.com/Xyce/Xyce/blob/e5b7b9bb5b221630c66654c059fc2d33524f5b21/src/test/GenExtTestHarnesses/CMakeLists.txt"
  - id: "review-20261115-release"
    title: "Published Xyce 7.10 GitHub release, July 21, 2025"
    url: "https://github.com/Xyce/Xyce/releases/tag/Release-7.10.0"
  - id: "review-20261115-readme"
    title: "Current master history restart and binary/source boundary"
    url: "https://github.com/Xyce/Xyce/blob/e5b7b9bb5b221630c66654c059fc2d33524f5b21/README.md"
  - id: november-integration
    title: "November 16 master integration removing obsolete REST interface"
    url: "https://github.com/Xyce/Xyce/commit/369a7be860d0d55b147d7fe5defd47c992439859"
  - id: simulink-retained
    title: "Retained Simulink S-function Python-interface execution"
    url: "https://github.com/Xyce/Xyce/blob/369a7be860d0d55b147d7fe5defd47c992439859/utils/SimulinkInterface/XyceSFunctionImp.m"
  - id: removal-note
    title: "Development release notes for removal of the old REST interface"
    url: "https://github.com/Xyce/Xyce/blob/369a7be860d0d55b147d7fe5defd47c992439859/doc/Release_Notes/Release_Notes_7.11/fixedDefectsTbl.tex"
  - id: adms-model-workflow
    title: "Sandia tutorial for compiling Verilog-A devices into Xyce with ADMS"
    url: "https://xyce.sandia.gov/documentation-tutorials/tutorial-adding-a-device-to-xyce/"
  - id: mixed-signal-interfaces
    title: "Sandia application note on C, Python and VPI mixed-signal interfaces"
    url: "https://xyce.sandia.gov/files/xyce/AppNote-MixedSignal.pdf"
---

### Scope and limits

Takes circuit netlists and device models into numerical analyses, including harmonic balance and sensitivity calculations. These are Simulation operations. Parallel execution is implemented through MPI and solver interfaces. [Project scope](#source-readme).

The documented device path translates Verilog-A through ADMS into C++ for Xyce compilation; this does not establish native OSDI loading. GeneralExternal provides external-model coupling, including the optional Python-model harness. C/Python simulator interfaces and a VPI route support mixed-signal integration with an external digital engine. These interfaces have separate setup and synchronization requirements and remain conventional Simulation. [ADMS workflow](#source-adms-model-workflow) · [Mixed-signal application note](#source-mixed-signal-interfaces) · [GeneralExternal harness](#source-review-20261115-pymi).

Parallel SPICE-compatible analyses and compact-device evaluation are conventional Simulation. Parallel numerical algorithms do not imply AI. [AI/stage evidence](#source-readme).

### Maintenance evidence

The GitHub source is the open implementation; proprietary models supplied in some binary installers are not attributed to this tree. The project restarted its master history from the 7.9 release; activity uses only the current first-parent history, without grafting old_master. [Repository boundary](#source-readme).

The September 21 master integration adds time-integrator error-weight masks for GeneralExternal internal variables, exposes them through Xyce-PyMi and optionally discovers the Xyce_Dependencies CMake package. This was the meaningful checkpoint at the earlier review, distinct from the preceding August build-system integration; the November 15 review below supersedes it. [Reviewed implementation](#source-activity).

Reviewed November 15, 2026. The October 19 master integration is substantive: expression lookup now distinguishes voltage-node names from device-instance names, and missing primary analysis allocation returns failure before solver initialization. It also migrates the optional Xyce-PyMi harness to nanobind and an attribute-based Python model interface with a legacy-signature adapter and explicit finalization. The retained harness and BaseDevice tests were inspected as source; no simulator or upstream test execution was performed. This integration supersedes September 21 as the manually reviewed meaningful checkpoint. [Integrated diff](#source-review-20261115-integration) · [Analysis guard](#source-review-20261115-analysis) · [Typed lookup](#source-review-20261115-expression) · [Harness](#source-review-20261115-pymi) · [Interface and tests](#source-review-20261115-base-device).

The optional interpreter requires Python 3.10 or newer and nanobind, with static Python libraries rejected by its build configuration. These are master-source changes; the latest listed GitHub release remains 7.10, published July 21, 2025, and later binary-release inclusion is not established here. At that review the saved capture used the October 19 head. The later November 19 capture includes the November 16 integration; this review preserves its recorded counts, head, latest date and capture timestamp. The 7.9 history restart is preserved without grafting old_master. Conventional Simulation, public description and existing provenance classification are unchanged. [Build boundary](#source-review-20261115-pymi-build) · [Published release](#source-review-20261115-release) · [Source/history boundary](#source-review-20261115-readme).

The master integration removes the obsolete experimental REST implementation and disabled REST branches of the MATLAB/Simulink S-function; it retains the existing direct Python-interface path via `pyrun`, `xyce_interface` and `simulateUntil`. The development release notes describe the removed REST route as too slow for its intended use. This is meaningful interface maintenance, not a newly implemented Simulink coupling mechanism or an independently measured performance improvement. November 16 supersedes the October 19 checkpoint within the current saved master capture. The retained code was inspected; MATLAB/Simulink and Xyce were not run. [Integration](#source-november-integration) · [Retained interface](#source-simulink-retained) · [Development release notes](#source-removal-note).

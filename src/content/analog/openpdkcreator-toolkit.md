---
name: openPDKcreator toolkit
description: PDK-authoring toolkit with schematic editing, model linking and compilation, layout extraction and verification workflows. It writes native design formats and prepares executable OSDI models for external simulators; IHP-centered examples and limited flat-geometry memristor extraction do not establish manufacturing qualification.
scope:
  design:
    ai: false
  simulation:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
access: Repository license identifies Apache 2.0 in an abbreviated customized text. Relevant workflows require external Magic, Netgen, KLayout, OpenVAF, ngspice and user models; the Windows installer is untested upstream.
addedAt: '2026-12-22'
reviewedAt: '2026-12-22'
sources:
- id: code
  title: Canonical openPDKcreator toolkit implementation
  url: https://github.com/FOSSEDAlab/openpdkcreator-toolkit
  purpose: code
- id: activity
  title: Windows dependency installer implementation
  url: https://github.com/FOSSEDAlab/openpdkcreator-toolkit/commit/f42a327e3e6ff900a9a8525977f8de07e53184a7
- id: maintenance-correctness
  title: Reviewed openPDKcreator toolkit technical maintenance
  url: https://github.com/FOSSEDAlab/openpdkcreator-toolkit/commit/0bf1085734dab91fb6533822bb132a168afa4ff6
- id: earlier-maintenance
  title: Earlier openPDKcreator toolkit correctness maintenance
  url: https://github.com/FOSSEDAlab/openpdkcreator-toolkit/commit/65809cefc7ccaaa3c41857397846825b6246e580
- id: overview
  title: openPDKcreator toolkit workflow and operating requirements
  url: https://github.com/FOSSEDAlab/openpdkcreator-toolkit/blob/7b21b8812c37ef32fd88f7a8a63fc23f81adca92/README.md
- id: geometry-editor
  title: Geometry editor implementation
  url: https://github.com/FOSSEDAlab/openpdkcreator-toolkit/blob/7b21b8812c37ef32fd88f7a8a63fc23f81adca92/openpdkcreator/gui/geometry_canvas.py
- id: schematic-writer
  title: Schematic writer implementation
  url: https://github.com/FOSSEDAlab/openpdkcreator-toolkit/blob/7b21b8812c37ef32fd88f7a8a63fc23f81adca92/openpdkcreator/pdklib/xschem_sch_writer.py
- id: osdi-export
  title: Osdi export implementation
  url: https://github.com/FOSSEDAlab/openpdkcreator-toolkit/blob/7b21b8812c37ef32fd88f7a8a63fc23f81adca92/openpdkcreator/export.py
- id: extraction-workflow
  title: Extraction workflow implementation
  url: https://github.com/FOSSEDAlab/openpdkcreator-toolkit/blob/7b21b8812c37ef32fd88f7a8a63fc23f81adca92/openpdkcreator/pdklib/extraction.py
- id: memristor-extraction
  title: Memristor extraction implementation
  url: https://github.com/FOSSEDAlab/openpdkcreator-toolkit/blob/7b21b8812c37ef32fd88f7a8a63fc23f81adca92/openpdkcreator/pdklib/memristor_extract.py
developmentEvidence:
  summary: Claude Sonnet 5 is credited on the OpenVAF export repair selecting a generic target CPU. The reviewed subprocess invocation retains that portability correction.
  sources:
  - maintenance-correctness
  - osdi-export
  reviewedAt: '2026-12-22'
---

### Scope and limits

Still a developing PDK-authoring toolkit, with IHP as its main reference; not a calibrated manufacturing kit. Specialized memristor extractor only handles flat rect/rlabel geometry and does not recursively extract hierarchy. Requires external Magic, Netgen, KLayout/OpenVAF/ngspice and user models for relevant operations. OSDI export is model execution support, not an internal circuit solver. Windows installer is explicitly untested upstream. License text is abbreviated: preserve its actual wording and do not describe it as a verbatim standard Apache text. No runtime AI inferred from developer instruction files. [Project requirements](#source-overview).

### Implementation

Design: interactive geometry editing used for schematic/symbol workflows. [Implementation](#source-geometry-editor).

Design: writes modified schematic instances and wiring back to xschem format. [Implementation](#source-schematic-writer).

Simulation: export_user_models compiles user Verilog-A through OpenVAF into executable OSDI modules and generates ngspice load configuration. [Implementation](#source-osdi-export).

Layout: generates and executes Magic extraction and Netgen LVS workflows. [Implementation](#source-extraction-workflow).

Layout: geometry-driven crosspoint device recognition corrects the extracted SPICE netlist. [Implementation](#source-memristor-extraction).

### Maintenance evidence

December 17 adds executable Windows dependency installation, virtual-environment fallback and import checks. Upstream explicitly marks this installer untested on Windows; its implementation is maintenance evidence, not verified platform support. The latest reviewed meaningful first-parent checkpoint is `f42a327e3e6ff900a9a8525977f8de07e53184a7`, committed 2026-12-17T08:21:50Z. [Activity checkpoint](#source-activity).

2026-08-22T13:43:28Z UTC committer checkpoint `65809cefc7ccaaa3c41857397846825b6246e580`: Adds actual rectangle-overlap device recognition for memristor crosspoints, preserves other Magic-extracted circuit/parasitic content and adds crossbar regression coverage. [Reviewed change](#source-earlier-maintenance).

2026-12-15T23:32:13Z UTC committer checkpoint `0bf1085734dab91fb6533822bb132a168afa4ff6`: Fixes OSDI export portability by passing --target_cpu generic to OpenVAF instead of inheriting the build host CPU instruction set. [Reviewed change](#source-maintenance-correctness).

These are verified default-branch first-parent technical checkpoints; the pinned overview may include later changes. Source inspection does not independently reproduce electrical accuracy or performance.

### Development provenance

Claude Sonnet 5 is credited on the OpenVAF export repair selecting a generic target CPU. The reviewed subprocess invocation retains that portability correction. Attribution applies to this retained contribution, not all project code. [Credited change](#source-maintenance-correctness).

### Selection boundary

A substantive PDK-authoring application: native format parsers/writers, schematic editing, device-model linking and compilation, layout extraction/LVS and DRC workflows. The earlier rpicos-uib/OpenPDKCreator explicitly points to this general toolkit; this is the canonical general toolkit rather than a second listing of that predecessor. Reusable editing and cross-view engineering exceed a thin launcher or one-off research script. [Canonical implementation](#source-code).

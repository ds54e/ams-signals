---
name: IHP GDSFactory PDK
description: Process-specific GDSFactory PCells, electrical models and verification integration for IHP SG13G2 and SG13CMOS5L workflows. Python geometry generation, LVS connectivity and conventional RF models support layout and simulation without establishing foundry qualification or a fully open end-to-end toolchain.
scope:
  simulation:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
access: Apache-2.0 root license with component-specific notices, including GPL-derived PEX material. External simulation and verification packages are required; gdsfactoryplus is an optional proprietary extra.
addedAt: '2026-12-22'
reviewedAt: '2026-12-22'
sources:
- id: code
  title: Canonical IHP GDSFactory PDK implementation
  url: https://github.com/gdsfactory/IHP
  purpose: code
- id: activity
  title: PEX dependency integration in the IHP package
  url: https://github.com/gdsfactory/IHP/commit/d50c6f12ff809c1aa1691a8d5ec0348567356bdb
- id: maintenance-correctness
  title: Reviewed IHP GDSFactory PDK technical maintenance
  url: https://github.com/gdsfactory/IHP/commit/0aa262d52da9619f889870b7ff3a1e8137dbf30e
- id: earlier-maintenance
  title: Earlier IHP GDSFactory PDK correctness maintenance
  url: https://github.com/gdsfactory/IHP/commit/33cea8babb45961ef0199c4ded35e27b19b26022
- id: overview
  title: IHP GDSFactory PDK workflow and operating requirements
  url: https://github.com/gdsfactory/IHP/blob/e30a78e740d623a0cd0279ffcd2735e5a9aa9cb9/README.md
- id: transistor-pcells
  title: Transistor pcells implementation
  url: https://github.com/gdsfactory/IHP/blob/e30a78e740d623a0cd0279ffcd2735e5a9aa9cb9/ihp/sg13g2/cells/fet_transistors.py
- id: lvs-connectivity
  title: Lvs connectivity implementation
  url: https://github.com/gdsfactory/IHP/blob/e30a78e740d623a0cd0279ffcd2735e5a9aa9cb9/ihp/sg13g2/lvs/rules.py
- id: capacitor-models
  title: Capacitor models implementation
  url: https://github.com/gdsfactory/IHP/blob/e30a78e740d623a0cd0279ffcd2735e5a9aa9cb9/ihp/sg13g2/models/sax/capacitors.py
- id: inductor-models
  title: Inductor models implementation
  url: https://github.com/gdsfactory/IHP/blob/e30a78e740d623a0cd0279ffcd2735e5a9aa9cb9/ihp/sg13g2/models/sax/inductors.py
developmentEvidence:
  summary: Claude is credited on executable SG13G2 LVS changes adding configurable templates, connectivity and pin-derived net names. The reviewed rules retain these additions beyond the directory move.
  sources:
  - maintenance-correctness
  - lvs-connectivity
  reviewedAt: '2026-12-22'
---

### Scope and limits

PDK-specific implementation, not a foundry qualification. SAX models use conventional formulas; JAX does not imply AI. External LVS/PEX/simulation packages are required. README identifies proprietary gdsfactoryplus as an optional extra; no fully open end-to-end workflow is asserted. Root Apache license does not override component notices. Conservative omission of Design; no independent DRC/LVS or silicon validation performed. [Project requirements](#source-overview).

### Implementation

Layout: transistor geometry generation with process design rules. [Implementation](#source-transistor-pcells).

Layout: device extraction templates, parameter extraction and LVS connectivity construction. [Implementation](#source-lvs-connectivity).

Simulation: executable MIM/MOM/RF capacitor S-parameter models and geometry-dependent capacitance. [Implementation](#source-capacitor-models).

Simulation: RF inductor electrical models. [Implementation](#source-inductor-models).

### Maintenance evidence

December 17 follow-through adjusts package dependencies for the PEX integration. This dependency and lockfile change is distinct from the earlier executable LVS contribution used for provenance. The latest reviewed meaningful first-parent checkpoint is `d50c6f12ff809c1aa1691a8d5ec0348567356bdb`, committed 2026-12-17T01:54:42Z. [Activity checkpoint](#source-activity).

2026-06-09T10:27:26Z UTC committer checkpoint `33cea8babb45961ef0199c4ded35e27b19b26022`: Repairs duplicate-port registration for overlapping layer pins and removes obsolete routing parameters for GDSFactory 9.43 compatibility. [Reviewed change](#source-earlier-maintenance).

2026-12-17T01:35:04Z UTC committer checkpoint `0aa262d52da9619f889870b7ff3a1e8137dbf30e`: Integrates SG13G2 LVS implementation and technology split; adds substantive pin-net handling, configurable connectivity and additional device templates. Inspection compared the previous ihp/lvs/rules.py against the new ihp/sg13g2/lvs/rules.py to distinguish implementation changes from moved code. [Reviewed change](#source-maintenance-correctness).

These are verified default-branch first-parent technical checkpoints; the pinned overview may include later changes. Source inspection does not independently reproduce electrical accuracy or performance.

### Development provenance

Claude is credited on executable SG13G2 LVS changes adding configurable templates, connectivity and pin-derived net names. The reviewed rules retain these additions beyond the directory move. Attribution applies to this retained contribution, not all project code. [Credited change](#source-maintenance-correctness).

### Selection boundary

Process-specific GDSFactory PCells, electrical models and verification integration for IHP SG13G2/SG13CMOS5L. Distinct from the retained upstream IHP Open PDK and generic GDSFactory: provides actual Python layout construction and model bindings for the GDSFactory environment. It supplies process-specific Python construction and electrical models in the GDSFactory environment. [Canonical implementation](#source-code).

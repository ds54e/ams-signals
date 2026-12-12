---
name: "Open PDKs"
aliases: ["open-pdks", "open_pdks"]
description: "PDK build and technology-integration implementation that produces usable process distributions with Magic device generation, DRC and extraction support. Maintained at FOSSi as the continuation of RTimothyEdwards/open_pdks, it supplies executable process-tool integration; available models, licenses and qualification depend on the selected process assets and external EDA tools."
scope:
  layout: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "The maintainer credits Claude with correcting CDL/SPICE port annotation in foundry_install.py. The integrated contribution remains in the pinned implementation, which processes both netlist types in command-line order."
  sources: ["dev-port-order", "installer"]
  reviewedAt: '2026-12-12'
access: "Apache-2.0 project source; bundled SKY130 KLayout code declares BSD-2-Clause, and downloaded process assets retain their own licenses. Requires the selected process inputs and external EDA tools."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical FOSSi Open PDKs implementation"
    url: "https://github.com/fossi-foundation/open-pdks"
    purpose: code
  - id: official
    title: "Open PDKs usage and technology-integration documentation"
    url: "https://opencircuitdesign.com/open_pdks/"
    purpose: official
  - id: dev-port-order
    title: "Claude-credited CDL/SPICE port-annotation correction"
    url: "https://github.com/fossi-foundation/open-pdks/commit/48b9d45b90beed1a6f66d509237e6bd49b7c8763"
  - id: installer
    title: "Retained ordered netlist annotation in foundry_install.py"
    url: "https://github.com/fossi-foundation/open-pdks/blob/354ca965b3ea7bc881dc849e27f00d1e1d7a2376/common/foundry_install.py"
  - id: activity
    title: "December 11 GF180 timing checks across configured corners"
    url: "https://github.com/fossi-foundation/open-pdks/commit/eaae0b38a9016f08d4af4e22f55da323a771ecc1"
  - id: maintenance-earlier
    title: "November 20 GF180 LibreLane layer-resistance unit correction"
    url: "https://github.com/fossi-foundation/open-pdks/commit/e038886a46015bcf2c7c987bef8a632850724e39"
relations: []
---

### Scope and limits

Layout covers substantive Magic device-generation, DRC and extraction technology integration used to build process-specific PDK distributions. The canonical repository is the FOSSi continuation of RTimothyEdwards/open_pdks. Process-model availability and digital-flow collateral do not by themselves add Simulation or Design to this entry; capabilities and qualification remain dependent on the selected process and tools. [Canonical implementation](#source-code) · [Integration documentation](#source-official).

### Implementation

The project builds usable technology support rather than merely dispatching package downloads. Its installer coordinates reference and technology views, including annotation of Magic cell ports from CDL and SPICE netlists. The retained implementation tracks both netlist types in command-line order, so later annotation takes precedence, and sorts discovered files for repeatable processing. These are conventional executable integration operations. [Installer implementation](#source-installer) · [Build and use](#source-official).

### Maintenance evidence

The November 20, 2026 main first-parent commit at 08:13:40 UTC corrects GF180 layer-resistance units in LibreLane configuration. The December 11 checkpoint at 14:42:50 UTC fixes GF180 timing checks to cover all configured corners. These separate technical maintenance checkpoints support continued integration work; the later version-only head was not substituted for meaningful activity. Dates are UTC committer dates, not inferred release or publication times. [Earlier correction](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The maintainer explicitly credits Claude Opus 5.5 with fixing the installer so both CDL and SPICE sources contribute port annotation in the specified order. The diff changes executable logic, and the pinned canonical implementation retains that logic. This attribution-and-retention pair supports assisted development for the correction without attributing all process assets or project code to AI. Layout remains conventional at runtime. [Credited correction](#source-dev-port-order) · [Retained implementation](#source-installer).

### Selection boundary

The distinct role is maintained PDK technology generation and integration alongside layout tools and PDK regression-test projects. A single canonical listing covers the transferred project. Apache-2.0 project licensing does not replace the separate BSD-2-Clause declaration for bundled SKY130 KLayout code or licenses on downloaded process assets. Source inspection supports the described integration; a complete PDK build, electrical validation and foundry qualification were not independently reproduced. [Project and licenses](#source-code) · [Usage boundary](#source-official).

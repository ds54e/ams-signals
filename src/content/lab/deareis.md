---
name: "DearEIS"
aliases: []
description: "Project-oriented desktop GUI for importing experimental impedance spectra, validating them with Kramers-Kronig or Z-HIT methods, estimating relaxation-time distributions and fitting equivalent circuits. Its Python API also supports batch analysis of saved measurements, using DearPyGui and pyimpspec without requiring or controlling a connected potentiostat."
scope:
  analysis:
    ai: false
access: "GPL-3.0-or-later Python application; the reviewed branch supports Python 3.12–3.14 and depends on DearPyGui and pyimpspec; analysis requires exported impedance measurements, not a connected instrument."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: code
    title: "Canonical DearEIS repository"
    url: "https://github.com/vyrjana/DearEIS"
    purpose: code
  - id: docs
    title: "Official DearEIS installation, analysis guides and API documentation"
    url: "https://vyrjana.github.io/DearEIS/"
    purpose: official
  - id: readme
    title: "Project workflow, contribution guidance and licensing"
    url: "https://github.com/vyrjana/DearEIS/blob/d7c92403fac296e52e6c7f393ce0533eb1ae5674/README.md"
  - id: activity
    title: "Correct result deserialization and update RSS-based fitting statistics"
    url: "https://github.com/vyrjana/DearEIS/commit/d7c92403fac296e52e6c7f393ce0533eb1ae5674"
  - id: maintenance-earlier
    title: "Pin DearPyGui to address observed GUI compatibility problems"
    url: "https://github.com/vyrjana/DearEIS/commit/969125b265b3d66d7718b0ece4926ca6f50fe21f"
  - id: parsing
    title: "Experimental data parsing through pyimpspec"
    url: "https://github.com/vyrjana/DearEIS/blob/d7c92403fac296e52e6c7f393ce0533eb1ae5674/src/deareis/api/data.py"
  - id: fitting
    title: "Equivalent-circuit fitting API and project result construction"
    url: "https://github.com/vyrjana/DearEIS/blob/d7c92403fac296e52e6c7f393ce0533eb1ae5674/src/deareis/api/fitting.py"
  - id: contributors
    title: "Named project contributors at the reviewed revision"
    url: "https://github.com/vyrjana/DearEIS/blob/d7c92403fac296e52e6c7f393ce0533eb1ae5674/CONTRIBUTORS"
  - id: history
    title: "Canonical history through the reviewed main head"
    url: "https://github.com/vyrjana/DearEIS/commits/d7c92403fac296e52e6c7f393ce0533eb1ae5674/"
---

### Scope and limits

Analysis covers imported experimental impedance data, consistency checks, distribution of relaxation times (DRT), equivalent-circuit fitting and visualization. Circuit construction and simulated spectra support interpretation of measurements; they do not establish Lab hardware Design. No live instrument-control or acquisition path is claimed. [Documented workflow](#source-readme) · [Analysis guides](#source-docs).

### Implementation

The DearPyGui interface organizes multiple data sets and analysis results into projects. The parsing and fitting APIs invoke pyimpspec and wrap its outputs in DearEIS data/result objects, while the API also supports batch processing. The underlying analysis engine is a dependency, not independent activity evidence for this listing. [Data import](#source-parsing) · [Fitting implementation](#source-fitting) · [API documentation](#source-docs).

### Maintenance evidence

The April 28, 2026 compatibility repair pins DearPyGui after problems with version 2.3. The November 2, 2026 update corrects analysis-result deserialization, including saved masks, and revises fitting statistics to use residual-sum-of-squares information criteria. Both commits are on the default `main` branch's first-parent chain; dates are UTC committer dates. These separate corrections establish technical follow-through. [Earlier GUI repair](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The reviewed README and contribution guidance, contributor list, recent canonical commit messages and trailers, and available pull-request descriptions did not establish credited AI implementation. The development label is omitted because qualifying public evidence was not found, not because exclusively human authorship was established. [Project guidance](#source-readme) · [Contributors](#source-contributors) · [Canonical history](#source-history).

### Selection boundary

DearEIS adds a project-oriented EIS desktop workflow with an accompanying batch API. EISAP emphasizes campaign-wide processing and parameter trends, while hybrid-drt exposes probabilistic joint time/frequency-domain methods. DearEIS is retained for its integrated project, validation and fitting interface rather than as another listing for pyimpspec alone. [Workflow and engine relationship](#source-readme). Source inspection only; no independent measurement-accuracy testing was performed.

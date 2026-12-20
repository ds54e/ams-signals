---
name: "DaSPi"
aliases: ["Data Analysis and Statistics in Python", "Gage R&R", "measurement system analysis"]
description: "Python statistical analysis library with measurement-system studies, ANOVA, variance-component estimation, process capability and diagnostic charts. GageStudyModel evaluates reference measurements and uncertainty components; GageRnRModel evaluates part, appraiser or measurement-system variation using supported, complete study structures; incomplete or unbalanced studies are rejected."
scope:
  analysis: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Copilot is credited for the integrated Gage and ANOVA corrections to bias selection, variance calculations, study validation and uncertainty caching. The corrected executable models remain in daspi/anova/model.py."
  sources: [development-credit, development-retained]
  reviewedAt: '2026-12-20'
access: "BSD-3-Clause; requires appropriately designed studies, suitable reference values and independently justified uncertainty inputs and engineering tolerances."
addedAt: "2026-11-25"
reviewedAt: '2026-12-20'
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/j4ggr/DaSPi"
    purpose: code
  - id: activity
    title: "November configurable control-limit estimation and regression updates"
    url: "https://github.com/j4ggr/DaSPi/commit/15dee3991a5d7fe4cdf3ea29028e4aa9a981ee04"
  - id: earlier
    title: "January combined measurement-system and measurement-process uncertainty results"
    url: "https://github.com/j4ggr/DaSPi/commit/9fd8144dc105b113bd606e36a0059ec23fdac95c"
  - id: models
    title: "Retained measurement study and Gage R&R models"
    url: "https://github.com/j4ggr/DaSPi/blob/186cb5ce348fca4f214742cf92c11634415a985e/daspi/anova/model.py"
  - id: tests
    title: "Retained uncertainty and variance-component comparison tests"
    url: "https://github.com/j4ggr/DaSPi/blob/186cb5ce348fca4f214742cf92c11634415a985e/tests/anova_model_test.py"
  - id: related-capability-anova
    title: "Related crossed-study ANOVA reporting application"
    url: "https://github.com/DailyDana/process-capability-analyzer/blob/b71d69e126454484aba5a1ed89125449e94a26a1/app/msa/anova.py"
  - id: loess-lowess-separation
    title: "December separation of LOESS and LOWESS implementations"
    url: "https://github.com/j4ggr/DaSPi/commit/687b6d4df71e9801137e34811e70120f18e6462a"
  - id: development-credit
    title: "Copilot-credited Gage and ANOVA correctness repairs"
    url: "https://github.com/j4ggr/DaSPi/commit/e0523aa74352a78aaf29f87e1efbe393da336d18"
  - id: development-retained
    title: "Retained corrected measurement-study and ANOVA models"
    url: "https://github.com/j4ggr/DaSPi/blob/687b6d4df71e9801137e34811e70120f18e6462a/daspi/anova/model.py"
  - id: study-regressions
    title: "Regression coverage for corrected Gage and ANOVA studies"
    url: "https://github.com/j4ggr/DaSPi/blob/687b6d4df71e9801137e34811e70120f18e6462a/tests/anova_model_test.py"
---

### Scope and limits

The reusable Python models evaluate recorded measurements, including repeated observations of reference parts, calibration and resolution uncertainties, bias, linearity and measurement-process variance components. The tests contain reference comparisons for Gage R&R ANOVA and uncertainty tables. This adds designed measurement-system studies alongside processbehavior's time-ordered process analysis and Suncal's explicit measurement-model propagation. A site or fixture can be represented as a study factor when the experiment design and model support that interpretation; the library is not an ATE driver or an STDF parser. No hardware or statistical qualification was independently performed. [Model implementation](#source-models) · [Comparison tests](#source-tests).

### Maintenance evidence

January 2026 changes GageRnRModel to return both measurement-system and measurement-process uncertainty components; the combined result is retained at the reviewed head. November exposes configurable control-limit strategy and agreement defaults across estimation and plotting, including corresponding test changes. These are changes to existing usable analysis code rather than documentation-only activity. [January change](#source-earlier) · [November change](#source-activity).

Reviewed November 28, 2026. GageStudyModel constructs separate calibration, resolution, bias, linearity and repeatability uncertainty components and combines them into measurement-system uncertainty. GageRnRModel separately constructs measurement-process uncertainty using study and application components, including appraiser, interaction, temperature and stability contributions. This is a reusable uncertainty-budget and model API, beyond a report of crossed ANOVA variance components. The related capability application exposes a different, report-oriented entry point and an explicit interaction pooling convention. A site or fixture variation component is not automatically a complete measurement uncertainty budget. [Study and R&R models](#source-models) · [Related ANOVA](#source-related-capability-anova).

December 15, 2026 separates LOESS and LOWESS implementations. An earlier change that day repairs absolute-bias selection, interaction-specific variance calculations, incomplete or unbalanced-study rejection and uncertainty-cache invalidation, with corresponding regressions. These UTC implementation checkpoints follow the December 4 version change for v2.11.0; the version change itself is not the measurement repair. Supported study structure and justified uncertainty inputs remain required. [LOESS and LOWESS](#source-loess-lowess-separation) · [Gage and ANOVA repairs](#source-development-credit) · [Study regressions](#source-study-regressions).

### Development provenance

Copilot is explicitly credited on the December 15, 2026 Gage and ANOVA correction. The integrated executable logic remains in the pinned measurement models, including supported-study checks and corrected uncertainty handling. This attribution supports AI-assisted development while the statistical Analysis stage remains deterministic. [Credited correction](#source-development-credit) · [Retained models](#source-development-retained).

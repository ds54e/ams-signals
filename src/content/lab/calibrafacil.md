---
name: "Calibra Fácil"
aliases:
  - "CalibraFacil"
  - "calibration laboratory"
  - "GUM uncertainty engine"
description: "Calibration-laboratory application with an inspectable Rust/WebAssembly and TypeScript numerical engine for linked measurement models, Type A and B uncertainties, correlated curve fitting, Monte Carlo validation and uncertainty budgets. Supports calibration records, certificate workflows and draft method templates that still require independent laboratory validation."
scope:
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.6 is co-credited for fixing empty desktop authentication URL handling and adding transport unit tests and launch smoke checks ahead of v2.1.0. The implementation and tests remain in packages/auth at the reviewed commit."
  sources:
    - desktop-signin-fix
    - auth-client-transport
    - auth-client-tests
  reviewedAt: '2026-12-26'
access: "MIT; self-hosted web/API stack and desktop installers (including Apple Silicon macOS disk images from v2.1.0); database deployment requires a connection pooler compatible with prepared statements. Laboratories must independently validate and accredit methods and results."
addedAt: "2026-11-25"
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: "Canonical calibration application and numerical engine"
    url: "https://github.com/CalibraFacil/calibrafacil"
    purpose: code
  - id: activity
    title: "November 12 math-engine 0.6.0 corrections and AI credit"
    url: "https://github.com/CalibraFacil/calibrafacil/commit/e451727b87efb024a5dfe217ec782d2f843a2e98"
  - id: earlier
    title: "November 11 math-engine 0.5.0 numerical review and regression changes"
    url: "https://github.com/CalibraFacil/calibrafacil/commit/0ab08040760aa793d236727a4fdb06f64dc08d0a"
  - id: measurement-model
    title: "Retained measurement model, correlation and numerical sensitivity calculations"
    url: "https://github.com/CalibraFacil/calibrafacil/blob/e17bc56b2ea090498658cf7c4ea14c587a39b477/packages/math-engine/src/gum/measurement.ts"
  - id: regressions
    title: "Retained math-engine review regression tests"
    url: "https://github.com/CalibraFacil/calibrafacil/blob/e17bc56b2ea090498658cf7c4ea14c587a39b477/packages/math-engine/src/audit/math-engine-review-0.6.0.spec.ts"
  - id: frequency-template
    title: "Draft rotational-speed indication calibration method"
    url: "https://github.com/CalibraFacil/calibrafacil/blob/e17bc56b2ea090498658cf7c4ea14c587a39b477/packages/method-templates/src/templates/frequency-indication.ts"
  - id: overview
    title: "Project workflow and validation limitations"
    url: "https://github.com/CalibraFacil/calibrafacil/blob/e17bc56b2ea090498658cf7c4ea14c587a39b477/README.md"
  - id: portal-fixture-fix
    title: "December 18 portal fixture correction for instrument-type slugs"
    url: "https://github.com/CalibraFacil/calibrafacil/commit/cef72023e5c51e0ad991b3d42cfc1516249de7bf"
  - id: release-1-0
    title: "Version 1.0.0 laboratory workflow release"
    url: "https://github.com/CalibraFacil/calibrafacil/releases/tag/v1.0.0"
  - id: portal-fixture-pr
    title: "PR 523 portal fixture compatibility repair"
    url: "https://github.com/CalibraFacil/calibrafacil/pull/523"
  - id: portal-fixture-tests
    title: "Retained asset-detail tests using instrument-type slugs"
    url: "https://github.com/CalibraFacil/calibrafacil/blob/cef72023e5c51e0ad991b3d42cfc1516249de7bf/apps/portal/src/features/assets/asset-detail-page.test.tsx"
  - id: release-v2-0-0
    title: "Version 2.0.0 linked-model and Monte Carlo release"
    url: "https://github.com/CalibraFacil/calibrafacil/releases/tag/v2.0.0"
  - id: release-v2-0-1
    title: "Version 2.0.1 CRLF headers CSP parsing fix release"
    url: "https://github.com/CalibraFacil/calibrafacil/releases/tag/v2.0.1"
  - id: release-v2-1-0
    title: "Version 2.1.0 Apple Silicon desktop packaging release"
    url: "https://github.com/CalibraFacil/calibrafacil/releases/tag/v2.1.0"
  - id: desktop-signin-fix
    title: "December 2026 Claude-credited desktop sign-in transport fix"
    url: "https://github.com/CalibraFacil/calibrafacil/commit/81af018c695b6792d15cadaaabfd0a7af72624ad"
  - id: auth-client-transport
    title: "Retained desktop authentication client transport logic"
    url: "https://github.com/CalibraFacil/calibrafacil/blob/81af018c695b6792d15cadaaabfd0a7af72624ad/packages/auth/src/auth-client-transport.ts"
  - id: auth-client-tests
    title: "Retained desktop authentication transport unit tests"
    url: "https://github.com/CalibraFacil/calibrafacil/blob/81af018c695b6792d15cadaaabfd0a7af72624ad/packages/auth/src/auth-client-transport.spec.ts"
  - id: wasm-math-engine
    title: "Rust WebAssembly math engine overview and contract"
    url: "https://github.com/CalibraFacil/calibrafacil/blob/81af018c695b6792d15cadaaabfd0a7af72624ad/packages/math-engine/README.md"
---

### Scope and limits

Calibra Fácil covers deterministic Analysis for calibration-laboratory uncertainty modeling and certificate workflows. It does not control instruments or acquire live hardware readings, and it does not replace independent metrological validation or laboratory accreditation. Method templates (including earlier draft rotational-speed indication templates and updated weighing, force, volume and electrical templates) remain subject to independent metrologist review before operational use. [Rust WebAssembly math engine](#source-wasm-math-engine) · [Draft method](#source-frequency-template) · [Application overview](#source-overview).

### Implementation

In v2.x, `@calibra-facil/math-engine` 1.4.0 combines a compiled Rust WebAssembly numerical core with a typed TypeScript client evaluating linked measurement models, Type A and B uncertainties, pairwise correlations, correlated curve fitting and bounded background Monte Carlo validations, returning decimal-text uncertainty budgets and SHA-256 module fingerprints for Analysis. Web, API and packaged desktop applications connect those calculations to asset records, authorization profiles and calibration certificates with no runtime AI. [Rust WebAssembly math engine](#source-wasm-math-engine) · [Version 2.0.0 release](#source-release-v2-0-0).

### Maintenance evidence

Version 2.0.0 (December 23, 2026) introduces math-engine 1.4.0 with joint linked-model evaluation at per-model coverage, work-bounded background Monte Carlo validation, correlated curve fitting accounting for shared influences and excess scatter, and dominant-contribution coverage-factor calculations alongside updated method templates. Version 2.0.1 fixes CRLF headers-file CSP parsing, and v2.1.0 adds Apple Silicon macOS `.dmg` desktop packaging plus the December 23 meaningful checkpoint fixing installed-app desktop sign-in transport handling (`auth-client-transport.ts` and smoke checks). Earlier checkpoints include v1.0.0 laboratory workflows, the December 18 portal fixture repair (PR #523) and November numerical reviews. Dates use UTC commit history. [Desktop sign-in fix](#source-desktop-signin-fix) · [Version 2.1.0 release](#source-release-v2-1-0) · [Version 2.0.1 release](#source-release-v2-0-1) · [Version 2.0.0 release](#source-release-v2-0-0) · [Fixture correction](#source-portal-fixture-fix) · [Repair PR](#source-portal-fixture-pr) · [Retained portal tests](#source-portal-fixture-tests) · [Workflow release](#source-release-1-0).

### Development provenance

The repository history includes earlier Claude Fable-credited November 2026 TypeScript sensitivity changes that were later replaced when the math engine migrated to Rust/WebAssembly in v2.0.0. Current AI-ASSISTED provenance is anchored to retained December 23, 2026 executable code co-credited to Claude Opus 5.6: commit `81af018c` fixes empty desktop authentication API URL handling in `auth-client-transport.ts`, adds unit regressions in `auth-client-transport.spec.ts` and strengthens desktop launch smoke verification. Repository tests and audit dossiers do not constitute independent accreditation; no upstream tests or calibrations were independently executed. [Desktop sign-in fix](#source-desktop-signin-fix) · [Retained auth transport](#source-auth-client-transport) · [Retained auth tests](#source-auth-client-tests) · [Historical November 12 correction](#source-activity) · [Historical November 11 review](#source-earlier) · [Historical measurement model](#source-measurement-model) · [Historical regression tests](#source-regressions).

### Selection boundary

Distinct from generic uncertain-number arithmetic libraries or standalone GUM calculators, Calibra Fácil couples an inspectable high-precision WebAssembly uncertainty engine with linked-model budgets, Monte Carlo checks and calibration-laboratory record workflows. Source inspection only; no upstream suite or calibration procedure was independently run. [Canonical repository](#source-code).

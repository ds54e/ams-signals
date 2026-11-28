# Analog catalog

The catalog at `/analog/` covers analog, RF and AMS projects. Its hidden H1 is `Analog` and browser title `Analog · AMS Signals`. [Shared catalog rules](../catalog/CONTRACT.md) own curation, evidence, activity, search and index behavior; [the agent guide](../../src/lib/analog/AGENTS.md) is the task entry point. This document owns only Analog-specific scope and schema distinctions.

## Scope

Stages appear in this order:

| Field | Label | Meaningful user-facing coverage |
| --- | --- | --- |
| `design` | Design | Circuit understanding, topology selection/generation, schematic/netlist editing, sizing, tuning, optimization and design-space exploration |
| `simulation` | Simulation | SPICE/Verilog-A/behavioral execution, electrical evaluation/measurement, simulator feedback and relevant learned performance estimation |
| `layout` | Layout | Layout generation/editing, placement/routing, physical implementation and associated DRC/LVS/PEX or orchestration |

Optimization is Design. Classify tool integration by its exposed operations, not a separate stage. Schematic drawing is Design rather than IC layout. A simulator, or a compiler delivering executable device models, materially serves Simulation. General RF network modeling, characterization and electrical evaluation remain Simulation when they use measured inputs. A measurement-specific calibration or parameter-extraction procedure, including one that exports fitted model parameters, belongs to Lab when its primary workflow is bench characterization or analysis of measured data. Dedicated parasitic extraction belongs to Layout, whereas consuming geometry for a general field simulation is not itself layout implementation. Hierarchy annotation used only to produce layout belongs to that Layout process, not an independent Design capability.

Use the [shared stage and AI classification rules](../catalog/CONTRACT.md#scope-and-ai-classification) with these domain-specific distinctions:

Conventional simulation after AI-generated circuit inputs alone does not make Simulation AI-backed. Sizing feedback and surrogate reward/candidate ranking make Design AI-backed unless a distinct model-driven electrical-performance estimation, analysis/testbench planning, measurement interpretation or simulator diagnosis operation is provided. For example, a circuit-editing benchmark with fixed ngspice graders has AI-backed Design and conventional Simulation; separately evaluated AI-authored stimulus and analysis setup can make Simulation AI-backed. Physical placement/routing constraints and corrections selected by a model make Layout AI-backed even when conventional kernels emit geometry; schematic symbol placement remains Design. Software-development provenance follows the separate [shared policy](../AI_DEVELOPMENT.md) and cannot set a stage's AI boolean.

## Active-list eligibility

Apply the shared [selection and retention criteria](../catalog/CONTRACT.md#project-selection-and-retention), including [freshness and active-list eligibility](../catalog/CONTRACT.md#freshness-and-active-list-eligibility), to new and existing entries.

## Data and implementation map

`src/content/analog/` is the Analog collection; `src/lib/analog/` owns its schema, catalog and activity logic; `src/pages/analog/` prepares the page; `src/data/analog-activity.json` owns volatile captures. Presentation is shared with Digital and Lab.

Analog shares the strict catalog contract with Digital and Lab ([schema](../../src/lib/analog/schema.ts) wraps `strictCatalogContract`): one English single-paragraph public `description`; review cannot precede addition; no internal `summary`, `targets`, `notice` or catalog-update records. Project Markdown notes retain implementation, classification, source and limitation reasoning, including the measurement boundary of each reviewed activity checkpoint; frontmatter alone is not the whole decision record.

Analog GitHub records require numeric `repositoryId` and `lastMeaningfulCommitSha` together with canonical repository, actual branch, pinned head, twelve counts, latest and meaningful UTC dates and a matching primary commit source; activity records reject `notes`. Non-GitHub `repository` records retain the shared mandatory canonical identity, capture and meaningful-source fields. The one Analog-specific allowance is the exact repository `mph-/lcapy`, whose verified canonical GitHub owner ends in a hyphen; it is passed to the shared contract as `allowedRepositories` and does not relax the general owner rule.

The [schema](../../src/lib/analog/schema.ts) and validator own the complete field set, limits and exact acceptance rules. `npm run validate:analog` and `npm run test:analog` participate in the root deterministic gate; `npm run refresh:analog-activity` is manual and networked, never part of a build. Use [Testing](../TESTING.md) and the [refresh skill](../../.agents/skills/ams-signals-catalog-refresh/SKILL.md) only for the relevant work.

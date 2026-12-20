---
name: SAX
aliases: []
description: Differentiable frequency-domain S-parameter circuit simulation for photonic and RF networks. JAX composes component responses into callable circuits; accuracy depends on the supplied models, and differentiation does not imply runtime AI.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 4.6 is credited on the executable kfnetlist parser contribution. The parse_kfnetlist and parse_kfnetlist_recursive functions remain in src/sax/parsers/kfnetlist.py at the reviewed head.
  sources:
    - development-credit
    - development-retained
  reviewedAt: '2026-12-20'
access: Apache-2.0 source; current package metadata requires Python 3.12 or later and JAX.
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
sources:
  - id: code
    title: Canonical SAX implementation
    url: https://github.com/gdsfactory/sax
    purpose: code
  - id: activity
    title: Latest meaningful first-parent implementation checkpoint
    url: https://github.com/gdsfactory/sax/commit/4cd9c77afc33d939eeaee82dfe89a42c9dbb18e7
  - id: earlier-maintenance
    title: Earlier substantive implementation and maintenance
    url: https://github.com/gdsfactory/sax/commit/a9e2e4b1fc94fc76c9ed9d335e68e29e728b02ba
  - id: overview
    title: SAX workflows and operating requirements
    url: https://github.com/gdsfactory/sax/blob/4cd9c77afc33d939eeaee82dfe89a42c9dbb18e7/README.md
  - id: license
    title: SAX source license
    url: https://github.com/gdsfactory/sax/blob/4cd9c77afc33d939eeaee82dfe89a42c9dbb18e7/LICENSE
  - id: circuit-api
    title: Callable S-parameter circuit composition
    url: https://github.com/gdsfactory/sax/blob/4cd9c77afc33d939eeaee82dfe89a42c9dbb18e7/src/sax/circuits.py
  - id: development-credit
    title: Claude-credited kfnetlist parser implementation
    url: https://github.com/gdsfactory/sax/commit/e718bf33dce5550e1f806a30ce1185621d8641a0
  - id: development-retained
    title: Retained kfnetlist conversion functions
    url: https://github.com/gdsfactory/sax/blob/4cd9c77afc33d939eeaee82dfe89a42c9dbb18e7/src/sax/parsers/kfnetlist.py
relations: []
---

### Scope and limits

SAX evaluates optical and electrical scattering responses through a reusable circuit API. It is neither a full-wave field solver nor a physical layout engine; component-model validity bounds circuit accuracy. The package metadata requires Python 3.12 or later despite older installation prose. [Overview](#source-overview) · [License](#source-license).

### Implementation

The circuit builder composes supplied component models into a callable network, including MMI and RF elements. JAX differentiation supports conventional numerical evaluation, so Simulation remains conventional. [Circuit API](#source-circuit-api).

### Maintenance evidence

On December 10, 2026 UTC, the first-parent MMI repair removed normalization by the maximum sampled wavelength batch, with scalar, vectorized and batched regressions. The October 29, 2026 UTC RF repair added explicit admittance reference impedance and open-circuit handling. The latest listed release is June 9, 2026, not a December release. [Latest repair](#source-activity) · [Earlier maintenance](#source-earlier-maintenance).

### Development provenance

The May 18, 2026 UTC executable parser contribution explicitly credits Claude Opus 4.6 and is integrated into the canonical history. Both conversion functions remain at the reviewed head, supporting AI-assisted development independently of conventional Simulation. [Credited implementation](#source-development-credit) · [Retained parser](#source-development-retained).

### Selection boundary

The callable S-parameter circuit workflow has a distinct role alongside physical layout generators and measured-network analysis tools. Review on December 20, 2026 used source evidence; upstream numerical, model and EDA experiments were not independently rerun. [Implementation](#source-code).

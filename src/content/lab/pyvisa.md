---
name: "PyVISA"
aliases: []
description: "VISA API for instrument discovery, sessions and command or binary-block I/O in Python. It reads structured arrays from compatible equipment through a chosen backend, including vendor VISA libraries or the separately installed PyVISA-py transport implementation."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited on the binary-block datatype size fix and its executable regression tests."
  sources: [ai-change, development-retained]
  reviewedAt: "2026-11-24"
access: "MIT; real instruments require a compatible vendor VISA library or PyVISA-py, with the latter's optional transport dependencies installed as needed."
addedAt: "2026-11-24"
reviewedAt: '2026-12-22'
relations:
  - company: keysight
    kind: organization-named-in-source
    source: code
sources:
  - id: website
    title: "Official project website or documentation"
    url: "https://pyvisa.readthedocs.io/"
    purpose: official
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/pyvisa/pyvisa"
    purpose: code
  - id: activity
    title: "Reviewed implementation or canonical integration"
    url: "https://github.com/pyvisa/pyvisa/commit/a5b56ab857115e44e59f240f99207b305f77c459"
  - id: ai-change
    title: "Credited executable implementation change"
    url: "https://github.com/pyvisa/pyvisa/commit/843d62a50cac9a23e7585c5135f3fd5eb9470f17"
  - id: python-backend
    title: "Related PyVISA-py transport backend"
    url: "https://github.com/pyvisa/pyvisa-py"
  - id: backend-selection
    title: "ResourceManager backend selection and wrapper loading"
    url: "https://github.com/pyvisa/pyvisa/blob/a5b56ab857115e44e59f240f99207b305f77c459/pyvisa/highlevel.py"
  - id: python-backend-implementation
    title: "Companion PyVISA-py session dispatch"
    url: "https://github.com/pyvisa/pyvisa-py/blob/7895f43d2524ebcafaf74c1e2b529dc6f09bc13f/pyvisa_py/highlevel.py"
  - id: python-backend-requirements
    title: "Companion backend transport dependencies"
    url: "https://github.com/pyvisa/pyvisa-py/blob/7895f43d2524ebcafaf74c1e2b529dc6f09bc13f/README.rst"
  - id: development-retained
    title: "Retained standard-size binary-block conversion"
    url: "https://github.com/pyvisa/pyvisa/blob/a5b56ab857115e44e59f240f99207b305f77c459/pyvisa/util.py"
  - id: warning-restoration
    title: "Restore warnings after exceptions and nested suppression"
    url: "https://github.com/pyvisa/pyvisa/commit/c9cfc1cccc6310fb0067c8bca0d432fa7b8c2df2"
  - id: interface-filtering
    title: "Correct USB and PXI interface resource filtering"
    url: "https://github.com/pyvisa/pyvisa/commit/0000dafe1329e42dfe4ee878770a360d7adedde8"
  - id: query-defaults
    title: "Align binary query and read data-point defaults"
    url: "https://github.com/pyvisa/pyvisa/commit/45e0bb4bb6d6bde068ea519eda2f93e7f9d9d89d"
  - id: termination-restoration
    title: "Restore temporary read termination after failure"
    url: "https://github.com/pyvisa/pyvisa/commit/ccb5d97df43996df4e40840e963744ccd2b6f35e"
  - id: session-cleanup
    title: "Close backend-invalidated sessions safely"
    url: "https://github.com/pyvisa/pyvisa/commit/a30f08c8c694b152257d8dd3de3743534ef7866b"
---

### Scope and limits

The reviewed main-branch change handles an HP block length that includes its termination character. Transport and parser checks do not establish calibration, aperture or measurement accuracy.

[Reviewed upstream implementation](#source-activity).

### Implementation

PyVISA provides the portable session and instrument-I/O API and can use different backends. Installing PyVISA-py and selecting `ResourceManager('@py')` chooses its Python transport implementation through that same API. The backend still needs the relevant host support, such as PyUSB for USB or a GPIB library for GPIB; it is not a guarantee of every VISA operation on every host. [Backend selection](#source-backend-selection) · [Python backend](#source-python-backend) · [Session dispatch](#source-python-backend-implementation) · [Transport dependencies](#source-python-backend-requirements).

The Code link, Scope, development provenance and activity refer to PyVISA. The separately maintained backend is linked as an implementation choice; its credits and repository history are not included here. PyVISA-sim remains a different workflow for virtual instruments and driver regression.

### Maintenance evidence

December 11 and 19, 2026 source fixes restore temporary read termination after failure, close invalidated sessions safely, align binary-query data_points defaults, and correct USB/PXI interface filtering. The latest checkpoint restores session warnings after exceptions and nested suppression contexts. These are unreleased source changes beyond 1.16.2, following the earlier HP binary-block repair; they do not establish calibration accuracy. [Earlier correction](#source-activity) · [Warning restoration](#source-warning-restoration) · [Interface filtering](#source-interface-filtering) · [Query defaults](#source-query-defaults) · [Termination restoration](#source-termination-restoration) · [Session cleanup](#source-session-cleanup).

### Development provenance

The existing Claude attribution covers the binary-block datatype-size correction and executable regression tests, with retained standard-size conversion documented in the pinned implementation. It does not attribute the new I/O repairs or PyVISA-py development to AI. [Credited change](#source-ai-change) · [Retained conversion](#source-development-retained).

### Selection boundary

The repository README acknowledges Keysight-assisted testing. The Company relation records that named testing support; it does not establish Keysight development or maintenance of PyVISA. [Repository acknowledgment](#source-code).

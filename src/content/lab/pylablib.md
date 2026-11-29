---
name: "pyLabLib"
aliases: []
description: "Python instrument-control and frame-acquisition package focused on scientific cameras, frame grabbers, motion stages and laboratory controllers, unifying ROI, exposure, trigger configuration and buffered image capture across vendor SDKs. Operation depends on supported vendor camera SDKs and host OS compatibility."
scope:
  control:
    ai: false
  acquisition:
    ai: false
access: "GPL-3.0 Python package; live camera and stage operation requires vendor SDKs, drivers and compatible OS platforms."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
sources:
  - id: code
    title: "Canonical pyLabLib repository"
    url: "https://github.com/AlexShkarin/pyLabLib"
    purpose: code
  - id: website
    title: "Official pyLabLib documentation"
    url: "https://pylablib.readthedocs.io/"
    purpose: official
  - id: activity
    title: "Update Thorlabs MDT69xA voltage-response protocol handling"
    url: "https://github.com/AlexShkarin/pyLabLib/commit/3a60b846855211ad0c609900eafbf76e96d7b0d1"
  - id: earlier
    title: "Add IDS peak camera driver and acquisition loop"
    url: "https://github.com/AlexShkarin/pyLabLib/commit/ef89fb8892c6dec5bcd0e9e6941758da8abb8232"
---

### Scope and limits

pyLabLib covers conventional Control (camera ROI/exposure/trigger settings and piezo/motion-stage steering) and Acquisition (buffered frame streaming across scientific camera SDKs and frame grabbers). Standalone GUI and image-analysis functionality in the separate `pyLabLib-cam-control` project is not attributed here. [Documentation](#source-website).

### Maintenance evidence

March 14, 2026 added IDS peak camera support with buffered acquisition loops, and May 2, 2026 updated Thorlabs MDT69xA voltage-response parsing on `main` for release v1.4.5. [IDS peak support](#source-earlier) · [MDT69xA protocol update](#source-activity).

### Selection boundary

Alongside general VISA/SCPI instrument frameworks such as PyMeasure and QCoDeS, pyLabLib adds unified cross-vendor scientific camera SDK and frame-grabber acquisition bindings. Source inspection only; no physical camera or stage hardware was independently tested, and development provenance was not assigned without credited retained-code evidence.

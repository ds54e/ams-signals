---
name: "SigMF Python"
aliases: []
description: "Python library for reading, writing, archiving and validating Signal Metadata Format recordings and multi-recording collections, including SigMF v1.2.6 Recording Objects. It associates stored samples with capture and annotation metadata for interchange; it does not acquire samples live or establish that the original recording was calibrated."
scope:
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "GPT-6.3 Astra is co-authored on commit 49385b4d (PR #171), initializing prev_start_sample from self.offset in get_capture_byte_boundaries() with regression tests for split recordings. The fix remains retained in sigmf/sigmffile.py at v1.17.0."
  sources:
    - ai-offset-fix
    - sigmffile-retained
  reviewedAt: "2027-01-02"
access: "LGPL-3.0 Python implementation; record files and compatible data types are required."
addedAt: "2026-11-24"
reviewedAt: "2027-01-02"
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/sigmf/sigmf-python"
    purpose: code
  - id: activity
    title: "Reviewed substantive implementation checkpoint"
    url: "https://github.com/sigmf/sigmf-python/commit/9cdefc8421c1f133403a691717dbd69c8725a532"
  - id: website
    title: "Official Python implementation documentation"
    url: "https://sigmf.readthedocs.io/en/latest/"
    purpose: official
  - id: spec
    title: "Signal Metadata Format specification"
    url: "https://sigmf.org/"
  - id: source-release
    title: "Source release v1.15.0"
    url: "https://github.com/sigmf/sigmf-python/releases/tag/v1.15.0"
  - id: package
    title: "Reviewed PyPI package 1.14.0"
    url: "https://pypi.org/project/sigmf/1.14.0/"
  - id: earlier
    title: "Capture dataset priority correction"
    url: "https://github.com/sigmf/sigmf-python/commit/241ed97f7e4f9ef46482c18bea3ca5ebc1c7e59c"
  - id: generator-removal
    title: "October 19 removal of the synthetic signal generator from the package"
    url: "https://github.com/sigmf/sigmf-python/commit/87b809f871fa51750fbf25456077d0b17dfa8da0"
  - id: public-api
    title: "Retained public API at the 1.15.0 source revision"
    url: "https://github.com/sigmf/sigmf-python/blob/87b809f871fa51750fbf25456077d0b17dfa8da0/sigmf/__init__.py"
  - id: release-1-17-0
    title: "Release v1.17.0 multi-Recording collection archives and automated PyPI publishing"
    url: "https://github.com/sigmf/sigmf-python/releases/tag/v1.17.0"
  - id: ai-offset-fix
    title: "PR #171 GPT-6.3 Astra co-authored core:offset split-recording capture boundary fix"
    url: "https://github.com/sigmf/sigmf-python/commit/49385b4d1928d5269589ec6383ccb625b1e311c2"
  - id: sigmffile-retained
    title: "Retained core:offset capture boundary handling in sigmf/sigmffile.py"
    url: "https://github.com/sigmf/sigmf-python/blob/c7396250f1629fdaa313fa5e8a4d730d58bf9913/sigmf/sigmffile.py#L587-L605"
  - id: maintenance-20261230
    title: "PR #169 multi-Recording SigMFCollectionArchive implementation"
    url: "https://github.com/sigmf/sigmf-python/commit/c7396250f1629fdaa313fa5e8a4d730d58bf9913"
---

### Scope and limits

Analysis covers inspecting, validating, archiving and converting stored RF/IQ recordings and multi-recording collections with their metadata. This is neither an SDR driver nor the specification itself, and does not duplicate TDMS or oscilloscope-file readers. Release `v1.17.0` aligns `core:streams` with SigMF v1.2.6 Recording Objects (`name` and `hash`) and resolves the earlier gap between the `v1.15.0` source release and the previously reviewed `1.14.0` PyPI package by switching to tag-triggered automated PyPI releases. [Python API](#source-website) · [Format specification](#source-spec) · [Release v1.17.0](#source-release-1-17-0) · [Earlier v1.15.0 source release](#source-source-release) · [Historical PyPI 1.14.0](#source-package).

### Maintenance evidence

Release `v1.17.0` (published December 30, 2026) follows the earlier March capture-priority fix, October archive hardening and October 19 removal of `SigMFGenerator` (`v1.15.0`), adding multi-Recording `SigMFCollectionArchive` support (`PR #169`, `c7396250f1629fdaa313fa5e8a4d730d58bf9913` on December 30, 2026), SigMF v1.2.6 `core:streams` Recording Objects, Python 3.15 support, the `core:offset` split-recording capture fix (`PR #171`, `49385b4d1928d5269589ec6383ccb625b1e311c2`), and tag-triggered automated PyPI publishing. The recorded-data Analysis classification remains unchanged; do not infer signal-generation or live acquisition capability from pre-`v1.15.0` history. Dates use UTC commit and release history. [December 30 checkpoint](#source-maintenance-20261230) · [Release v1.17.0](#source-release-1-17-0) · [October generator removal](#source-generator-removal) · [Retained v1.15.0 exports](#source-public-api) · [Archive implementation](#source-activity) · [Earlier change](#source-earlier).

### Development provenance

Commit `49385b4d1928d5269589ec6383ccb625b1e311c2` on December 30, 2026 (`PR #171`) carries a `Co-authored-by: GPT-6.3 Astra` trailer alongside a maintainer for updating `SigMFFile.get_capture_byte_boundaries()` in `sigmf/sigmffile.py` to initialize `prev_start_sample` from `self.offset` instead of `0` and adding split-recording regression tests in `tests/test_capture.py`. The fix remains retained at lines 587–605 of `sigmf/sigmffile.py` at `v1.17.0` (`c7396250f1629fdaa313fa5e8a4d730d58bf9913`). This establishes AI-ASSISTED development for that credited retained fix without attributing unrelated library code to AI; runtime `analysis.ai` remains false. [PR #171 commit](#source-ai-offset-fix) · [Retained sigmffile.py](#source-sigmffile-retained).

Source inspection only; no physical measurement, programming, service migration or upstream regression was independently executed.

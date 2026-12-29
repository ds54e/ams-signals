---
name: "EPICS Base"
aliases: ["EPICS"]
description: "Real-time distributed control framework providing Input/Output Controller (IOC) record-processing databases, Channel Access and PVAccess network protocols, and command-line and library tools (caget, caput, camonitor) for laboratory instrument control and live Process Variable acquisition. Instrument-specific hardware drivers such as asyn, StreamDevice or areaDetector are installed as separate EPICS support modules."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 4.8 is credited on the DBF_UINT64 64-bit pointer cast fix in dbStaticLib.c and on the live-IOC Perl Channel Access client test suite in caChannel.plt, both retained on the default branch."
  sources:
    - ai-uint64-fix
    - activity
    - dbstaticlib-retained
  reviewedAt: "2026-12-29"
access: "EPICS Open License C/C++/Perl source built with GNU Make; instrument-specific hardware drivers (such as asyn, StreamDevice or areaDetector) are installed as separate EPICS support modules."
addedAt: "2026-12-29"
reviewedAt: "2026-12-29"
sources:
  - id: website
    title: "Official EPICS Controls website and documentation"
    url: "https://epics-controls.org/"
    purpose: official
  - id: code
    title: "Canonical EPICS Base repository"
    url: "https://github.com/epics-base/epics-base"
    purpose: code
  - id: activity
    title: "Add live-IOC Perl Channel Access client test suite"
    url: "https://github.com/epics-base/epics-base/commit/8a15bfee8d45c9ba86ce49509010272d87024a5a"
  - id: perl-ca-fixes
    title: "Fix Perl Channel Access binding issues"
    url: "https://github.com/epics-base/epics-base/commit/5065f320cd07d5b126f8c9ea587f6ac509fc6c33"
  - id: arm-time-fix
    title: "Fix epicsTimeDiffInSeconds on 32-bit ARM CPUs"
    url: "https://github.com/epics-base/epics-base/commit/1fcd9d596366573f559b9b9cab81476db27e587f"
  - id: release-7-0-11
    title: "EPICS Base R7.0.11 release"
    url: "https://github.com/epics-base/epics-base/releases/tag/R7.0.11"
  - id: ai-uint64-fix
    title: "Claude-credited DBF_UINT64 pointer cast fix in dbStaticLib"
    url: "https://github.com/epics-base/epics-base/commit/57903120d3520ffae7af0e6e9885751a16c262ea"
  - id: histogram-bounds-fix
    title: "Claude-credited histogramRecord upper-limit bounds fix"
    url: "https://github.com/epics-base/epics-base/commit/fde8e4ca2ecf01d7a326d14ca4aa61f835842813"
  - id: readme
    title: "EPICS Base repository overview"
    url: "https://github.com/epics-base/epics-base/blob/8a15bfee8d45c9ba86ce49509010272d87024a5a/README.md"
  - id: license
    title: "EPICS Open License text"
    url: "https://github.com/epics-base/epics-base/blob/8a15bfee8d45c9ba86ce49509010272d87024a5a/LICENSE"
  - id: soft-ioc
    title: "Soft IOC executable entry point"
    url: "https://github.com/epics-base/epics-base/blob/8a15bfee8d45c9ba86ce49509010272d87024a5a/modules/database/src/std/softIoc/softMain.cpp"
  - id: caget-cli
    title: "Channel Access caget command-line client"
    url: "https://github.com/epics-base/epics-base/blob/8a15bfee8d45c9ba86ce49509010272d87024a5a/modules/ca/src/tools/caget.c"
  - id: dbstaticlib-retained
    title: "Retained DBF_UINT64 conversion in dbStaticLib.c"
    url: "https://github.com/epics-base/epics-base/blob/8a15bfee8d45c9ba86ce49509010272d87024a5a/modules/database/src/ioc/dbStatic/dbStaticLib.c#L2120-L2125"
  - id: perl-ca-tests
    title: "Retained Perl Channel Access live-IOC test suite"
    url: "https://github.com/epics-base/epics-base/blob/8a15bfee8d45c9ba86ce49509010272d87024a5a/modules/ca/src/perl/caChannel.plt"
---

### Scope and limits

EPICS Base provides conventional Control and Acquisition for distributed laboratory and accelerator control systems. Control covers IOC record processing, soft and hardware-backed setpoints, and Channel Access/PVAccess write operations; Acquisition covers live Process Variable reads, monitor subscriptions and timestamped value streaming through client libraries and `caget`/`camonitor` tools. EPICS Base does not bundle hardware-specific device drivers, offline scientific analysis workflows or experiment test sequencers; hardware interfacing relies on external EPICS support modules such as `asyn`, `StreamDevice` or `areaDetector`. [Official website](#source-website) · [README](#source-readme) · [License](#source-license).

### Implementation

The core C/C++ and Perl codebase builds the real-time IOC record database engine, `softIoc` host runtime (`softMain.cpp`), Channel Access (`modules/ca`) and PVAccess network stacks, static database inspection (`dbStaticLib.c`), and CLI tools (`caget.c`, `caput`, `camonitor`) with GNU Make. [Soft IOC](#source-soft-ioc) · [caget CLI](#source-caget-cli) · [Static database library](#source-dbstaticlib-retained) · [Perl CA tests](#source-perl-ca-tests).

### Maintenance evidence

First-parent history on the default branch includes regular releases and targeted fixes across 2026: July 21–22, 2026 commits repair `histogramRecord.c` bounds handling and `DBF_UINT64` conversion in `dbStaticLib.c`, October 27, 2026 publishes release `R7.0.11`, and December 23, 2026 commits fix 32-bit ARM `epicsTimeDiffInSeconds`, repair Perl Channel Access bindings, and add the live-IOC Perl CA client test suite. All dates are UTC committer dates. [Histogram bounds fix](#source-histogram-bounds-fix) · [UINT64 cast fix](#source-ai-uint64-fix) · [Release R7.0.11](#source-release-7-0-11) · [ARM time fix](#source-arm-time-fix) · [Perl CA fixes](#source-perl-ca-fixes) · [Perl CA test suite](#source-activity).

### Development provenance

First-parent commit `57903120d3520ffae7af0e6e9885751a16c262ea` on July 22, 2026 carries an explicit `Co-Authored-By` trailer crediting Claude Opus 4.8 for fixing `dbGetStringNum` to read `DBF_UINT64` fields through an `epicsUInt64 *` pointer in `modules/database/src/ioc/dbStatic/dbStaticLib.c` (alongside the July 21 `histogramRecord.c` fix `fde8e4ca2ecf01d7a326d14ca4aa61f835842813`). Commit `8a15bfee8d45c9ba86ce49509010272d87024a5a` on December 23, 2026 explicitly credits Claude Opus 4.8 for designing and coding the live-IOC Perl Channel Access test suite in `modules/ca/src/perl/caChannel.plt`. Both contributions remain retained at the reviewed head, establishing AI-ASSISTED for those credited changes without attributing the longstanding human-authored EPICS codebase to AI; runtime AI stage flags remain false. [UINT64 cast fix](#source-ai-uint64-fix) · [Perl CA test suite](#source-activity) · [Retained dbStaticLib.c](#source-dbstaticlib-retained) · [Retained Perl CA tests](#source-perl-ca-tests).

### Selection boundary

EPICS Base complements desktop Python instrument frameworks and single-instrument driver stacks by supplying the core networked IOC database and Process Variable protocol layer used across multi-station laboratories and beamlines. No listed source names a canonical Golden Company as developer or maintainer. Review covered public source code and commit history only; no IOC or hardware support module was independently deployed or measured. [Canonical repository](#source-code) · [Release R7.0.11](#source-release-7-0-11).

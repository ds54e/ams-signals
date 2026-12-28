---
name: "SatPulse"
aliases: []
description: "Precision timing suite for configuring multi-vendor GNSS timing receivers, capturing PPS and PHC hardware timestamps and disciplining Linux PTP Hardware Clocks and NTP servers. It includes the satpulsed servo daemon, satpulsetool packet-decoding and replay CLI, satpulsewb web evaluation workbench and virtual receiver/clock simulators; achieved timing accuracy depends on physical hardware."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  test:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited for adding st_gmac one-edge PHC external-timestamp driver classification in time/phc/driver.go; the driver table entry remains retained on master."
  sources:
    - ai-phc-driver-fix
    - phc-driver-retained
  reviewedAt: '2026-12-28'
access: "MIT public Go and TypeScript source; live clock disciplining requires a GNSS timing receiver and compatible PTP Hardware Clock or serial PPS interface, while offline decoding, replay and receiver/clock simulation run without hardware."
addedAt: '2026-12-28'
reviewedAt: '2026-12-28'
sources:
  - id: website
    title: "Official SatPulse website and documentation"
    url: "https://satpulse.net"
    purpose: official
  - id: code
    title: "Canonical SatPulse repository"
    url: "https://github.com/jclark/satpulse"
    purpose: code
  - id: activity
    title: "Implement IEEE 1588 PTP wire-format data types and message codecs"
    url: "https://github.com/jclark/satpulse/commit/ee18dab59d8807dfafdc849db7e8d904f4b79b04"
  - id: windows-pps-support
    title: "Add Windows serial-port PPS polling and timing capture"
    url: "https://github.com/jclark/satpulse/commit/44a01fa3742464c44a82dfdcd80228e989762263"
  - id: ai-phc-driver-fix
    title: "Claude-credited one-edge PHC driver classification for st_gmac"
    url: "https://github.com/jclark/satpulse/commit/3ac8a433a553ce57d34e90f2b1c683cd3faae3a4"
  - id: phc-driver-retained
    title: "Retained Linux PHC external-timestamp driver classification table"
    url: "https://github.com/jclark/satpulse/blob/78ffb1a39abceedb6817b3de0ed8a9333da1f276/time/phc/driver.go"
  - id: daemon-entry
    title: "Clock-disciplining daemon entry point"
    url: "https://github.com/jclark/satpulse/blob/78ffb1a39abceedb6817b3de0ed8a9333da1f276/cmd/satpulsed/satpulsed.go"
  - id: receiver-config
    title: "Multi-vendor GNSS timing receiver configuration engine"
    url: "https://github.com/jclark/satpulse/blob/78ffb1a39abceedb6817b3de0ed8a9333da1f276/gps/app/gpscfg/gpscfg.go"
  - id: pps-capture
    title: "PPS timestamp acquisition path"
    url: "https://github.com/jclark/satpulse/blob/78ffb1a39abceedb6817b3de0ed8a9333da1f276/gps/app/pps/pps.go"
  - id: packet-decoder
    title: "Saved GNSS packet decoding command"
    url: "https://github.com/jclark/satpulse/blob/78ffb1a39abceedb6817b3de0ed8a9333da1f276/internal/decodecmd/decodecmd.go"
  - id: web-workbench
    title: "Browser-based receiver evaluation workbench server"
    url: "https://github.com/jclark/satpulse/blob/78ffb1a39abceedb6817b3de0ed8a9333da1f276/cmd/satpulsewb/server.go"
  - id: ubx-simulator
    title: "Virtual u-blox GNSS receiver CLI simulator"
    url: "https://github.com/jclark/satpulse/blob/78ffb1a39abceedb6817b3de0ed8a9333da1f276/cmd/satpulsetool/commands_ubxsim.go"
  - id: clock-simulator
    title: "Virtual oscillator, PPS and PHC clock test simulator"
    url: "https://github.com/jclark/satpulse/blob/78ffb1a39abceedb6817b3de0ed8a9333da1f276/time/clocksim/clocksim.go"
  - id: license
    title: "Repository MIT license"
    url: "https://github.com/jclark/satpulse/blob/78ffb1a39abceedb6817b3de0ed8a9333da1f276/LICENSE"
---

### Scope and limits

SatPulse provides conventional Control, Acquisition, Analysis and Test for GNSS-disciplined precision timing benches. Control covers multi-vendor GNSS receiver configuration and PHC servo steering; Acquisition covers live serial/network receiver telemetry and hardware or serial PPS edge timestamp capture; Analysis covers saved packet/event decoding, replay, timing offset/jitter statistics and the `satpulsewb` evaluation workbench; Test covers the exposed `satpulsetool ubxsim` virtual GNSS receiver and `clocksim` oscillator/PHC test harness for repeatable synchronization testing without hardware. Live timing accuracy depends on physical GNSS receiver, antenna and NIC PHC hardware and was not independently measured. [Website](#source-website) · [License](#source-license).

### Implementation

The Go codebase separates receiver configuration and serial/PPS I/O (`gpscfg`, `pps`), the Linux PHC driver and `satpulsed` servo daemon (`time/phc/driver.go`, `satpulsed.go`), offline decode/replay and browser evaluation tools (`decodecmd`, `satpulsewb`), and executable virtual receiver and clock simulators (`commands_ubxsim.go`, `clocksim.go`). [Receiver configuration](#source-receiver-config) · [Daemon](#source-daemon-entry) · [PPS capture](#source-pps-capture) · [Packet decoder](#source-packet-decoder) · [Web workbench](#source-web-workbench) · [Virtual receiver](#source-ubx-simulator) · [Clock simulator](#source-clock-simulator).

### Maintenance evidence

First-parent history on `master` spans all twelve months of 2026 with substantive technical checkpoints across separate periods: August 14, 2026 merges Windows serial-port PPS polling and timing capture with unit tests, and December 4, 2026 merges IEEE 1588 PTP wire-format data types and message encoding/decoding with unit tests (later December commits touch documentation and packaging and are not promoted as the meaningful checkpoint). All dates are UTC committer dates. [Windows PPS capture](#source-windows-pps-support) · [IEEE 1588 PTP codecs](#source-activity).

### Development provenance

First-parent commit `3ac8a433a553ce57d34e90f2b1c683cd3faae3a4` on October 23, 2026 explicitly carries a `Co-Authored-By` trailer crediting Claude Opus 5.5. The diff adds `st_gmac` to the known one-edge PHC external-timestamp driver table in `time/phc/driver.go`, where the classification entry remains retained at the reviewed `master` head. This establishes AI-ASSISTED for that retained executable driver change without attributing unrelated code to AI; all runtime AI stage flags remain false. [Credited PHC driver commit](#source-ai-phc-driver-fix) · [Retained PHC driver table](#source-phc-driver-retained).

### Selection boundary

SatPulse complements existing Lab timing entries such as Statime, Oscillatord, Time Card and TICC by combining multi-vendor GNSS receiver configuration, live PPS/PHC acquisition, saved-log decoding and replay, a browser evaluation workbench and virtual receiver/clock test fixtures in one suite. NIC names in documentation denote compatible target hardware rather than a Golden Company relation. Review covered source code and history only; no physical receiver or PHC hardware was independently tested. [Canonical repository](#source-code) · [Web workbench](#source-web-workbench).

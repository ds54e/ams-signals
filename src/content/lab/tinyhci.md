---
name: "TinyHCI"
aliases: []
description: "Physical-board regression infrastructure that flashes TinyGo programs, runs target tests and reports serial test outcomes. It requires Linux/Docker, physical boards, USB permissions and board-specific setup; serial verdict collection is not measurement acquisition."
scope:
  control: { ai: false }
  test: { ai: false }
access: "BSD-3-Clause; requires Linux/Docker, physical boards, USB permissions and board-specific setup."
addedAt: "2026-12-18"
reviewedAt: "2026-12-18"
sources:
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/tinygo-org/tinyhci"
    purpose: code
  - id: activity
    title: "December 17 TinyGo 0.45 flashing-timeout compatibility"
    url: "https://github.com/tinygo-org/tinyhci/commit/f40f5e0a58a9a8d8aac7e3bb14a06c9ec9d67f43"
  - id: license
    title: "BSD-3-Clause license"
    url: "https://github.com/tinygo-org/tinyhci/blob/f40f5e0a58a9a8d8aac7e3bb14a06c9ec9d67f43/LICENSE"
  - id: board-operations
    title: "Physical-board flashing and test-runner launch"
    url: "https://github.com/tinygo-org/tinyhci/blob/f40f5e0a58a9a8d8aac7e3bb14a06c9ec9d67f43/tools/server/boards.go"
  - id: serial-test-runner
    title: "Serial test-output collection and result reporting"
    url: "https://github.com/tinygo-org/tinyhci/blob/f40f5e0a58a9a8d8aac7e3bb14a06c9ec9d67f43/tools/testrunner/main.go"
  - id: pico-tests
    title: "Executable Pico target-board tests"
    url: "https://github.com/tinygo-org/tinyhci/blob/f40f5e0a58a9a8d8aac7e3bb14a06c9ec9d67f43/pico/main.go"
  - id: earlier-maintenance
    title: "April 18 compiler-artifact installation from Debian packages"
    url: "https://github.com/tinygo-org/tinyhci/commit/a6d2317909ae5ae376b230ed1462717b7ffe076f"
---

### Scope and limits

TinyHCI runs compiler and runtime regressions on physical boards. It requires Linux/Docker, USB permissions and board-specific hardware setup. Collecting serial test verdicts does not establish measurement Acquisition, and firmware or board definitions do not establish hardware Design. [Board operations](#source-board-operations) · [Serial runner](#source-serial-test-runner).

### Implementation

`Board.flash` invokes TinyGo flashing for real USB or serial targets. `Board.test` launches the serial runner for the selected board; the runner consumes target test output and reports results. The Pico program supplies executable target-board tests within this workflow. [Flashing and test launch](#source-board-operations) · [Result collection](#source-serial-test-runner) · [Pico tests](#source-pico-tests).

### Maintenance evidence

December 17, 2026 adapts flashing-timeout flags for TinyGo 0.45. April 18, 2026 changes compiler-artifact installation from tar archives to Debian packages. Both maintain the executable path from compiler installation to physical-board regression. [Flashing compatibility](#source-activity) · [Installation change](#source-earlier-maintenance).

### Selection boundary

The listing covers an implemented physical-board regression workflow, with flashing and target execution beyond generic CI coordination or simulated RTL verification. No hardware workflow or upstream test was executed for this review, and source inspection does not establish hardware accuracy. [Board workflow](#source-board-operations) · [Target tests](#source-pico-tests).

---
name: "AMS utilities"
aliases: ["ams_util", "ams-util"]
description: "Verilog-AMS interoperability utilities that convert Virtuoso runams output into a Verilog-configuration-based setup for VCS-XA mixed-signal simulation. The repository also supplies mixed-signal connection modules with Cadence and Synopsys attribute handling, requiring the corresponding commercial tools rather than providing an independent simulator."
scope:
  simulation:
    ai: false
access: "MIT No Attribution utility source; the supported workflow requires commercial Cadence Virtuoso/runams and Synopsys VCS-XA installations, licenses and applicable model access."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: "code"
    title: "Canonical AMS utilities repository"
    url: "https://github.com/phgrove/ams_util"
    purpose: "code"
  - id: "overview"
    title: "Virtuoso-to-VCS-XA workflow and enhanced connect-module purpose"
    url: "https://github.com/phgrove/ams_util/blob/03d97ecfe30198ff1e54acf7b17fa6cbd3f18365/README.md"
  - id: "activity"
    title: "July 25 instance-binding input and digital library-cell lookup implementation"
    url: "https://github.com/phgrove/ams_util/commit/03d97ecfe30198ff1e54acf7b17fa6cbd3f18365"
  - id: "netlist-converter"
    title: "Retained runams orchestration, configuration generation and instance lookup"
    url: "https://github.com/phgrove/ams_util/blob/03d97ecfe30198ff1e54acf7b17fa6cbd3f18365/scripts/ams_netlist.pl"
  - id: "current-limiting"
    title: "June 25 connect-module current-limiting correction"
    url: "https://github.com/phgrove/ams_util/commit/c56f55152cfa4934733d5ac52a55dbe3d3a031a7"
  - id: "connect-module"
    title: "Retained logic-to-electrical transition and current-limiting implementation"
    url: "https://github.com/phgrove/ams_util/blob/03d97ecfe30198ff1e54acf7b17fa6cbd3f18365/connect_modules/l2e.vams"
  - id: "license"
    title: "MIT No Attribution license"
    url: "https://github.com/phgrove/ams_util/blob/03d97ecfe30198ff1e54acf7b17fa6cbd3f18365/LICENSE"
  - id: "history"
    title: "Repository history at the reviewed main head"
    url: "https://github.com/phgrove/ams_util/commits/03d97ecfe30198ff1e54acf7b17fa6cbd3f18365"
---

### Scope and limits

Simulation covers the executable conversion and connection-model workflow supporting mixed-signal electrical execution. Converting simulator configuration from an existing Virtuoso database does not establish a separate circuit-design or physical-layout operation. The implementation uses conventional scripts and HDL; no model-driven runtime operation is established. [Workflow](#source-overview) · [Converter](#source-netlist-converter).

### Implementation

The Perl entry point invokes runams and converts its outputs into Verilog configuration and VCS-XA setup files. Its retained lookup function reads digital/.textUselibs, matches the parent library/cell/view and selects digital child bindings. The l2e connect module implements analog transitions and a current-limited output contribution. [Converter and lookup](#source-netlist-converter) · [Connection behavior](#source-connect-module).

### Maintenance evidence

June 25, 2026 corrects the output-branch condition so enabled current limiting also selects the current contribution at low output resistance. July 25 changes the instance-binding input and implements the parent-aware digital library/cell lookup. These substantive changes address separate electrical-model and netlisting concerns across different periods. [Current-limiting fix](#source-current-limiting) · [Binding implementation](#source-activity).

The actual default branch is main. Its reviewed head and first-parent activity checkpoint are 03d97ecfe30198ff1e54acf7b17fa6cbd3f18365, committed July 25, 2026 at 11:16:12 UTC. This is a direct executable Perl change on the default branch, with the lookup retained at that head. [Checkpoint](#source-activity) · [Retained implementation](#source-netlist-converter).

### Development provenance

The reviewed default-branch history and technical commit messages contain no verified AI implementation credit. No AI-assisted label is assigned; absence of public attribution does not establish exclusively human development. [History](#source-history) · [Binding change](#source-activity) · [Electrical correction](#source-current-limiting).

### Selection boundary

The reusable contribution is interoperability between commercial mixed-signal tool flows, including executable connection behavior, rather than another solver implementation. Public utility licensing does not supply the required Cadence/Synopsys tools or model rights. Source inspection did not include running the commercial flow. [Project purpose](#source-overview) · [Utility license](#source-license).

---
name: "ngspice"
aliases: []
description: "Open-source SPICE simulator combining analog circuit analysis with XSPICE event-driven mixed-signal simulation. It loads OpenVAF-compiled Verilog-A models through OSDI, couples HDL blocks through d_cosim, and exposes a shared-library interface for embedding; device models, compiler interfaces and co-simulation backends must match the selected build."
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Fable 5 is credited on the E-178 diode-noise repair incorporated into upstream ngspice. The retained code initializes sidewall noise slots when no sidewall model is present."
  sources: ["development-origin", "development-upstream", "development-retained"]
  reviewedAt: '2026-10-18'
access: "Upstream source and releases are distributed through SourceForge; device libraries and model parameters are provided separately."
addedAt: "2026-09-05"
reviewedAt: "2026-12-05"
sources:
  - id: "site"
    title: "Official ngspice project"
    url: "https://ngspice.sourceforge.io/"
    purpose: "official"
  - id: "code"
    title: "Canonical upstream SourceForge repository"
    url: "https://sourceforge.net/p/ngspice/ngspice/ci/master/tree/"
    purpose: "code"
  - id: "release"
    title: "ngspice 47 release announcement, August 11, 2026"
    url: "https://ngspice.sourceforge.io/news.html"
  - id: "development"
    title: "Official upstream Git access and branch information"
    url: "https://ngspice.sourceforge.io/gitaccess.html"
  - id: "development-origin"
    title: "Claude-credited origin of E-178 diode-noise repair"
    url: "https://github.com/javaNoviceProgrammer/Ngspice_OpenVAF_Enhancements/commit/72834e00e96bb6d613c568f5fb3b2cbc5e9656a0"
  - id: "development-upstream"
    title: "Upstream E-178 diode-noise integration"
    url: "https://sourceforge.net/p/ngspice/ngspice/ci/c74935eeb773325e6500ec29d741ab8eb926b80a/"
  - id: "development-retained"
    title: "Retained upstream diode-noise implementation"
    url: "https://sourceforge.net/p/ngspice/ngspice/ci/a80f6e3e95d51534905b1f23410a951802666656/tree/src/spicelib/devices/dio/dionoise.c"
  - id: ams-interfaces
    title: "OSDI models, XSPICE co-simulation and shared-library embedding"
    url: "https://ngspice.sourceforge.io/extras.html"
  - id: release-channel
    title: "Stable ngspice 47 and development downloads"
    url: "https://ngspice.sourceforge.io/download.html"
  - id: spicebind-host
    title: "SpiceBind embeds ngspice in an HDL simulator through VPI"
    url: "https://github.com/themperek/spicebind/blob/668b9a6a1b474f7b5181b5caed915e8d0a1505bd/README.md"
---

### Scope and limits

Takes circuit netlists and device models into numerical circuit analyses, returning voltages, currents, noise and other measurements. These are Simulation operations. Schematic entry and optimization are separate tools. [Project overview](#source-site).

OpenVAF compiles Verilog-A device models into OSDI libraries, while XSPICE combines analog equations with event-driven digital models. The `d_cosim` code model brings HDL blocks into an ngspice-hosted circuit. The shared-library interface separately embeds ngspice in another application; SpiceBind uses this route with an HDL simulator as host. These are electrical Simulation workflows, with backend and interface compatibility checked per build. [Interfaces](#source-ams-interfaces) · [HDL-hosted bridge](#source-spicebind-host).

Numerical circuit analysis is conventional Simulation. The source-backed release date remains separate from repository history, and no runtime AI is inferred. [AI/stage evidence](#source-site).

### Maintenance evidence

The release history dates Verilator co-simulation to ngspice 42, Icarus Verilog support to 44 and GHDL support to 45; these are established capabilities, not 2026 additions. The release announcements resolve the extras page's inconsistent GHDL version wording. Releases 46 (March 29, 2026) and 47 (August 11, 2026) add integration/device changes, code-model noise and PSS updates. Version 47 remains stable; `pre-master-48` is development. [Release history](#source-release) · [Distribution channels](#source-release-channel).

The canonical distribution and source history are on SourceForge. The source-backed public update is the August 11 ngspice 47 release, with device-model, code-model noise and periodic-state changes. It is not a GitHub mirror's timestamp or a version-number-only commit. No synthetic GitHub strip is shown. [Substantive release](#source-release) and [upstream access](#source-development).

### Development provenance

Claude Fable 5 is credited on the E-178 diode-noise repair incorporated into upstream ngspice. The retained code initializes sidewall noise slots when no sidewall model is present. [Claude-credited origin of E-178 diode-noise repair](#source-development-origin) · [Upstream E-178 diode-noise integration](#source-development-upstream) · [Retained upstream diode-noise implementation](#source-development-retained).

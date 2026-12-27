---
name: "HackRF"
aliases:
  - "HackRF One"
  - "libhackrf"
  - "hackrf_sweep"
description: "Open-hardware 1 MHz to 6 GHz half-duplex RF transceiver platform combining reusable KiCad schematics and PCB layouts with MCU and FPGA firmware, host control utilities, IQ capture and FFTW wideband spectrum sweeps. Live RF measurements require HackRF hardware and remain uncalibrated for absolute power without external calibration."
scope:
  design:
    ai: false
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
access: "GPL-2.0 for host software and firmware, CERN-OHL-P-2.0 for HackRF One hardware designs; live RF tuning, IQ capture and sweeps require compatible HackRF hardware."
addedAt: '2026-12-26'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: "Canonical HackRF hardware, firmware and host repository"
    url: "https://github.com/greatscottgadgets/hackrf"
    purpose: code
  - id: website
    title: "Official HackRF project page"
    url: "https://greatscottgadgets.com/hackrf/"
    purpose: official
  - id: docs
    title: "Official HackRF documentation"
    url: "https://hackrf.readthedocs.io/en/latest/"
  - id: activity
    title: "November 2026 half-precision FPGA DSP and MAX586x gateware fix"
    url: "https://github.com/greatscottgadgets/hackrf/commit/6166455ade2685559d2472e8ec8e178f5279bd14"
  - id: maintenance-april
    title: "April 2026 fractional sample-rate clock precision improvement"
    url: "https://github.com/greatscottgadgets/hackrf/commit/911483b79ca49ddfe4a17866e921636dd7c84a29"
  - id: software-license
    title: "Software and firmware GPL-2.0 license terms"
    url: "https://github.com/greatscottgadgets/hackrf/blob/6166455ade2685559d2472e8ec8e178f5279bd14/COPYING"
  - id: hardware-license
    title: "HackRF One CERN-OHL-P-2.0 hardware license terms"
    url: "https://github.com/greatscottgadgets/hackrf/blob/6166455ade2685559d2472e8ec8e178f5279bd14/hardware/hackrf-one/LICENSE"
  - id: hardware-pcb
    title: "HackRF One KiCad printed circuit board layout"
    url: "https://github.com/greatscottgadgets/hackrf/blob/6166455ade2685559d2472e8ec8e178f5279bd14/hardware/hackrf-one/hackrf-one.kicad_pcb"
  - id: hardware-schematic
    title: "HackRF One KiCad RF frontend schematic"
    url: "https://github.com/greatscottgadgets/hackrf/blob/6166455ade2685559d2472e8ec8e178f5279bd14/hardware/hackrf-one/frontend.kicad_sch"
  - id: host-library
    title: "Host USB transceiver control library"
    url: "https://github.com/greatscottgadgets/hackrf/blob/6166455ade2685559d2472e8ec8e178f5279bd14/host/libhackrf/src/hackrf.c"
  - id: iq-transfer
    title: "Command-line wideband IQ capture and transmit utility"
    url: "https://github.com/greatscottgadgets/hackrf/blob/6166455ade2685559d2472e8ec8e178f5279bd14/host/hackrf-tools/src/hackrf_transfer.c"
  - id: spectrum-sweep
    title: "Stepped wideband RF sweep and FFTW power-spectrum analyzer"
    url: "https://github.com/greatscottgadgets/hackrf/blob/6166455ade2685559d2472e8ec8e178f5279bd14/host/hackrf-tools/src/hackrf_sweep.c"
---

### Scope and limits

HackRF covers deterministic Design, Control, Acquisition and Analysis in one canonical repository. Built-in board self-tests support hardware bring-up rather than a general repeatable DUT test sequencer, so Test is conservatively omitted. HackRF One is half-duplex with 8-bit ADC/DAC resolution and does not provide calibrated absolute RF power readings without external reference calibration; newer HackRF Pro ("Praline") gateware and firmware are maintained in the same tree. [Project page](#source-website) · [Documentation](#source-docs) · [Software license](#source-software-license) · [Hardware license](#source-hardware-license).

### Implementation

Reusable KiCad RF/baseband/MCU schematics, PCB layouts and enclosure CAD for HackRF One and accessories establish Design. The `libhackrf` USB library, MCU/CPLD/FPGA firmware and host utilities (`hackrf_clock`, `hackrf_operacake`) configure tuning, clocking, bias-tee and antenna-switch routing for Control. Live USB baseband IQ streaming in `hackrf_transfer` and stepped wideband sweep capture in `hackrf_sweep` establish Acquisition. Windowed FFTW logarithmic power-spectrum computation (`logPower`) across arbitrary stepped frequency bands in `hackrf_sweep` establishes user-facing Analysis with no runtime AI. [Hardware schematic](#source-hardware-schematic) · [Hardware PCB](#source-hardware-pcb) · [Host library](#source-host-library) · [IQ transfer](#source-iq-transfer) · [Spectrum sweep](#source-spectrum-sweep).

### Maintenance evidence

First-parent commits across separate periods verify sustained firmware and gateware engineering: April 10, 2026 improved fractional sample-rate clock precision across core firmware and fixed-point clock helpers (PR #1721), and November 24, 2026 fixed half-precision FPGA DSP and MAX586x interface gateware alongside an updated Praline bitstream (PR #1829). Dates follow UTC commit history. [November gateware fix](#source-activity) · [April clock precision fix](#source-maintenance-april).

### Development provenance

No AI-ASSISTED label is assigned. Review of the 2024–2026 repository history found no AI-credited code commits or co-author trailers. [Canonical repository](#source-code).

### Selection boundary

Distinct from Great Scott Gadgets digital protocol tools (Glasgow and Packetry) and software-only SDR drivers such as UHD or Lime Suite NG, HackRF integrates open-hardware RF transceiver PCB designs, embedded firmware/FPGA gateware, host control utilities and stepped FFTW wideband spectrum sweeps in one stack. Source inspection only; no physical RF measurements or hardware builds were independently executed. [Canonical repository](#source-code).

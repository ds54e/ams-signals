---
name: "bladeRF"
aliases: []
description: "Host C and Python library (libbladeRF), interactive CLI (bladeRF-cli), FX3 firmware and FPGA HDL for tuning, calibrating, loading bitstreams, transmitting stimulus and streaming live synchronous or asynchronous I/Q samples on bladeRF wideband MIMO SDRs. Live RF transmission and reception require bladeRF USB 3.0 hardware and prebuilt or Quartus-built FPGA bitstreams."
scope:
  control:
    ai: false
  acquisition:
    ai: false
access: "Multi-licensed source (libbladeRF LGPL-2.1, bladeRF-cli and Linux driver GPL-2.0, FX3 firmware and FPGA HDL MIT); live RF TX/RX requires bladeRF USB 3.0 hardware and prebuilt or Quartus-built FPGA bitstreams."
addedAt: "2027-01-02"
reviewedAt: "2027-01-02"
sources:
  - id: code
    title: "Canonical bladeRF repository"
    url: "https://github.com/Nuand/bladeRF"
    purpose: code
  - id: official
    title: "Official Nuand website"
    url: "https://www.nuand.com"
    purpose: official
  - id: activity
    title: "HDL simulation commit preserving 9 MHz sample clock period"
    url: "https://github.com/Nuand/bladeRF/commit/2a7211ac16f3fd40b5075fe51caac17b92792042"
  - id: fx3-lzma-autoload
    title: "FX3 firmware LZMA FPGA autoload support"
    url: "https://github.com/Nuand/bladeRF/commit/1d5154412ee369f966510ef09eb7b73e6a582c59"
  - id: spi-flash-timeout
    title: "libbladeRF 3s SPI flash erase timeout"
    url: "https://github.com/Nuand/bladeRF/commit/8ead6776d7be8a8056270b34d7e75c0cac8e5d75"
  - id: readme
    title: "bladeRF README and component overview"
    url: "https://github.com/Nuand/bladeRF/blob/35174c30b009cdb335800c411f3c14d45283f12b/README.md"
  - id: license
    title: "Multi-component licensing overview (COPYING)"
    url: "https://github.com/Nuand/bladeRF/blob/35174c30b009cdb335800c411f3c14d45283f12b/COPYING"
  - id: libbladerf
    title: "libbladeRF device control, tuning and calibration API"
    url: "https://github.com/Nuand/bladeRF/blob/35174c30b009cdb335800c411f3c14d45283f12b/host/libraries/libbladeRF/src/bladerf.c"
  - id: sync-stream
    title: "libbladeRF synchronous TX/RX I/Q streaming interface"
    url: "https://github.com/Nuand/bladeRF/blob/35174c30b009cdb335800c411f3c14d45283f12b/host/libraries/libbladeRF/src/streaming/sync.c"
  - id: cli-main
    title: "Interactive bladeRF-cli entry point"
    url: "https://github.com/Nuand/bladeRF/blob/35174c30b009cdb335800c411f3c14d45283f12b/host/utilities/bladeRF-cli/src/main.c"
  - id: cli-rx
    title: "bladeRF-cli live RX sample capture command"
    url: "https://github.com/Nuand/bladeRF/blob/35174c30b009cdb335800c411f3c14d45283f12b/host/utilities/bladeRF-cli/src/cmd/rx.c"
  - id: fx3-fpga
    title: "FX3 USB 3.0 firmware FPGA loader"
    url: "https://github.com/Nuand/bladeRF/blob/35174c30b009cdb335800c411f3c14d45283f12b/fx3_firmware/src/fpga.c"
  - id: fpga-hdl
    title: "bladeRF 2.0 micro FPGA top-level VHDL"
    url: "https://github.com/Nuand/bladeRF/blob/35174c30b009cdb335800c411f3c14d45283f12b/hdl/fpga/platforms/bladerf-micro/vhdl/bladerf.vhd"
---

### Scope and limits

bladeRF provides conventional Control and Acquisition for Nuand wideband MIMO USB 3.0 software-defined radio hardware. Control covers host frequency tuning, gain and bandwidth configuration, DC/IQ calibration routines, SPI flash and FPGA bitstream loading, and TX stimulus transmission via `libbladeRF` and `bladeRF-cli`; Acquisition covers live synchronous and asynchronous I/Q sample streaming and CLI file capture. The repository contains host drivers, FX3 firmware and FPGA HDL rather than reusable board fabrication files, standalone spectral analysis tools or bench test suites, so Design, Analysis and Test are not claimed. Live RF operation requires compatible bladeRF hardware and prebuilt or Quartus-compiled FPGA bitstreams, and absolute RF calibration accuracy requires external reference instruments. [README](#source-readme) · [Official website](#source-official) · [License summary](#source-license).

### Implementation

The multi-licensed tree combines `libbladeRF` (`LGPL-2.1`) for device control (`host/libraries/libbladeRF/src/bladerf.c`) and buffered synchronous/asynchronous I/Q transfers (`host/libraries/libbladeRF/src/streaming/sync.c`), the interactive `bladeRF-cli` utility and Linux kernel driver (`GPL-2.0`, `host/utilities/bladeRF-cli/src/main.c` and `cmd/rx.c`), and MIT-licensed Cypress FX3 USB 3.0 firmware (`fx3_firmware/src/fpga.c`) plus Cyclone FPGA VHDL (`hdl/fpga/platforms/bladerf-micro/vhdl/bladerf.vhd`). [libbladeRF core](#source-libbladerf) · [Synchronous streaming](#source-sync-stream) · [CLI main](#source-cli-main) · [CLI RX capture](#source-cli-rx) · [FX3 FPGA loader](#source-fx3-fpga) · [FPGA top-level HDL](#source-fpga-hdl).

### Maintenance evidence

First-parent history on `master` carries host driver, FX3 firmware and HDL simulation maintenance across 2026: March 19, 2026 adds a dedicated 3-second SPI flash erase timeout in `libbladeRF`, May 7, 2026 adds LZMA-compressed FPGA autoload support to the FX3 firmware, and the latest meaningful implementation/test checkpoint on August 18, 2026 preserves the 9 MHz sample clock period in `fx3_gpif_iq_packed_tb.vhd` and `fx3_gpif_meta_8bit_tb.vhd` (ahead of an August 20 build-cleanup commit at `35174c30`). All dates are UTC committer dates. [August 18 HDL sim fix](#source-activity) · [May 7 FX3 LZMA autoload](#source-fx3-lzma-autoload) · [March 19 SPI flash timeout](#source-spi-flash-timeout).

### Selection boundary

bladeRF is the canonical vendor host stack, USB 3.0 firmware and FPGA HDL for Nuand wideband MIMO SDRs, complementary to hardware-agnostic desktop transceivers such as SDRangel. No qualifying credited AI-assisted development evidence was observed in reviewed commits. Review covered public source code and commit history only; no physical bladeRF unit, Quartus FPGA build or RF measurement was independently executed. [Canonical repository](#source-code) · [License summary](#source-license).

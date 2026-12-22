---
name: "UHD"
aliases:
  - "USRP Hardware Driver"
description: "Hardware driver and measurement toolkit for configuring USRP radios, streaming received RF samples and coordinating reusable calibration procedures. Its C++ and Python interfaces expose tuning, timing and sensor controls, while calibration workflows require supported hardware, matching images, RF fixtures and calibrated references."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  test:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for the retained AD9361 RX-overload readout and its publication through the UHD sensor API."
  sources:
    - activity
    - overload-registers
    - overload-sensor
  reviewedAt: '2026-12-22'
access: "GPL-3.0-or-later host implementation; FPGA components and dependencies have their own licensing. Requires supported USRP hardware and matching firmware/FPGA images."
addedAt: '2026-12-22'
reviewedAt: '2026-12-22'
sources:
  - id: code
    title: "Canonical UHD implementation"
    url: "https://github.com/EttusResearch/uhd"
    purpose: code
  - id: activity
    title: "Claude-credited AD9361 RX-overload readout and sensor integration"
    url: "https://github.com/EttusResearch/uhd/commit/3b2706a3631a17e1548b7266c73f39cbe626b789"
  - id: calibration-alignment
    title: "Align X420 calibration waveforms to prevent playback underflow"
    url: "https://github.com/EttusResearch/uhd/commit/1a344c1b652cf0d428d6db0d41a1184493a34b4a"
  - id: readme
    title: "USRP driver overview and requirements"
    url: "https://github.com/EttusResearch/uhd/blob/3b2706a3631a17e1548b7266c73f39cbe626b789/README.md"
  - id: device-control
    title: "USRP tuning, gain, rate and timing controls"
    url: "https://github.com/EttusResearch/uhd/blob/3b2706a3631a17e1548b7266c73f39cbe626b789/host/lib/usrp/multi_usrp.cpp"
  - id: sample-capture
    title: "Hardware receive streaming and sample-file capture"
    url: "https://github.com/EttusResearch/uhd/blob/3b2706a3631a17e1548b7266c73f39cbe626b789/host/examples/rx_samples_to_file.cpp"
  - id: calibration-procedures
    title: "Reusable receive and transmit calibration procedures"
    url: "https://github.com/EttusResearch/uhd/blob/3b2706a3631a17e1548b7266c73f39cbe626b789/host/python/uhd/usrp/cal/usrp_calibrator.py"
  - id: overload-registers
    title: "Retained AD9361 overload register readout"
    url: "https://github.com/EttusResearch/uhd/blob/3b2706a3631a17e1548b7266c73f39cbe626b789/host/lib/usrp/common/ad9361_driver/ad9361_device.cpp"
  - id: overload-control
    title: "Retained overload control API"
    url: "https://github.com/EttusResearch/uhd/blob/3b2706a3631a17e1548b7266c73f39cbe626b789/host/lib/usrp/common/ad9361_ctrl.cpp"
  - id: overload-sensor
    title: "Retained overload sensor publication"
    url: "https://github.com/EttusResearch/uhd/blob/3b2706a3631a17e1548b7266c73f39cbe626b789/host/lib/usrp/common/ad936x_manager.cpp"
  - id: component-licenses
    title: "Repository component licensing boundaries"
    url: "https://github.com/EttusResearch/uhd/blob/3b2706a3631a17e1548b7266c73f39cbe626b789/LICENSE.md"
  - id: host-license
    title: "Host implementation license"
    url: "https://github.com/EttusResearch/uhd/blob/3b2706a3631a17e1548b7266c73f39cbe626b789/host/LICENSE"
---

### Scope and limits

UHD provides conventional Control, Acquisition and Test for USRP hardware. Matching images, RF fixtures and calibrated references remain necessary; source inspection does not establish throughput or RF accuracy. Calibration-internal power estimation does not add separate Analysis, and bundled FPGA code does not establish board Design. [Requirements](#source-readme) · [Component licenses](#source-component-licenses) · [Host license](#source-host-license).

### Implementation

The device API configures tuning, gain, rate and timing. The receive example issues hardware stream commands, receives buffers and saves measured samples. Reusable calibration procedures coordinate external instrument power and USRP settings, sweep gain and frequency, and store calibration tables. [Controls](#source-device-control) · [Capture](#source-sample-capture) · [Calibration](#source-calibration-procedures).

### Maintenance evidence

The April 20, 2026 correction aligns X420 IQ/DC compensation waveform allocations to 4096-byte DRAM boundaries to avoid playback underflow. The December 18 implementation adds AD9361 overload register reads, a control API and published RX-overload sensors. Both are substantive changes on the reviewed first-parent history across separate periods. [Calibration correction](#source-calibration-alignment) · [Overload integration](#source-activity).

### Development provenance

The December overload integration explicitly credits Claude Opus 5.5. Register-read logic, the controller API and sensor publication remain at the pinned head; attribution covers that contribution alone, with all runtime AI flags false. [Credited implementation](#source-activity) · [Readout](#source-overload-registers) · [Controller](#source-overload-control) · [Sensor publication](#source-overload-sensor).

### Selection boundary

UHD supplies hardware transport and measurement implementation for RF bench capture and characterization beyond a generic command wrapper. Ettus Research and National Instruments have no matching reviewed Golden Company ID; chip or FPGA usage alone supplies no Company relation. No hardware or calibration test was independently executed. [Canonical implementation](#source-code) · [Project overview](#source-readme).

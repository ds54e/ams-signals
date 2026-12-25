---
name: "IIO Oscilloscope"
aliases:
  - "osc"
  - "ADI IIO Oscilloscope"
description: "GTK+ desktop workbench for configuring, streaming and analyzing Industrial I/O RF transceivers and high-speed converter evaluation boards over libiio. Device plugins steer LO, gain, FIR filters and DAC waveforms while live capture feeds FFT, constellation and cross-correlation views; current main targets libiio v1 and stores samples in single-precision float."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
access: "GPL-2.0; physical capture requires supported Industrial I/O hardware, libiio v1 and matching device-library builds."
addedAt: '2026-12-25'
reviewedAt: '2026-12-25'
relations:
  - company: analog-devices
    kind: maintained-by
    source: code
sources:
  - id: website
    title: "Analog Devices IIO Oscilloscope documentation"
    url: "https://wiki.analog.com/resources/tools-software/linux-software/iio_oscilloscope"
    purpose: official
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/analogdevicesinc/iio-oscilloscope"
    purpose: code
  - id: activity
    title: "October CSV sample-export precision correction"
    url: "https://github.com/analogdevicesinc/iio-oscilloscope/commit/2e073b053ea5da56b324427d89e722094881f7b6"
  - id: earlier-maintenance
    title: "May libiio stream and buffer error-handling repair"
    url: "https://github.com/analogdevicesinc/iio-oscilloscope/commit/752c12ce1efba1257eff6f5210cf096b4064b4da"
  - id: readme
    title: "Project overview and libiio v1 prerequisites"
    url: "https://github.com/analogdevicesinc/iio-oscilloscope/blob/6b12baa36787db44a9f18a24026352f5dad1fc37/README.md"
  - id: license
    title: "Project license terms"
    url: "https://github.com/analogdevicesinc/iio-oscilloscope/blob/6b12baa36787db44a9f18a24026352f5dad1fc37/LICENSE"
  - id: capture-engine
    title: "Live libiio buffer stream capture engine"
    url: "https://github.com/analogdevicesinc/iio-oscilloscope/blob/6b12baa36787db44a9f18a24026352f5dad1fc37/osc.c"
  - id: plot-analysis
    title: "FFTW spectral, constellation and cross-correlation analysis"
    url: "https://github.com/analogdevicesinc/iio-oscilloscope/blob/6b12baa36787db44a9f18a24026352f5dad1fc37/oscplot.c"
  - id: fmcomms-plugin
    title: "FMCOMMS2 and AD9361 transceiver control plugin"
    url: "https://github.com/analogdevicesinc/iio-oscilloscope/blob/6b12baa36787db44a9f18a24026352f5dad1fc37/plugins/fmcomms2.c"
  - id: dac-manager
    title: "DDS and DAC waveform generation manager"
    url: "https://github.com/analogdevicesinc/iio-oscilloscope/blob/6b12baa36787db44a9f18a24026352f5dad1fc37/plugins/dac_data_manager.c"
  - id: libiio-transport
    title: "Underlying libiio device transport library"
    url: "https://github.com/analogdevicesinc/libiio"
---

### Scope and limits

Physical operation requires supported Industrial I/O evaluation boards and a matching libiio v1 stack, including compatible staging branches of device helper libraries for affected RF transceivers. Underlying plot sample storage uses single-precision float, which limits exported numeric precision above 24-bit converters. Source inspection does not establish RF calibration, spur-free dynamic range or hardware measurement accuracy. [Project prerequisites](#source-readme) · [License](#source-license) · [Export precision fix](#source-activity).

### Implementation

Device-specific plugins configure RF transceivers, PLLs, FIR filter profiles, converter attributes and DDS or DAC transmit waveforms, establishing Control. The capture loop allocates libiio buffer streams and reads live hardware sample blocks for Acquisition. Plot windows compute live FFTW spectra, marker peak and harmonic tracking, constellation views, cross-correlation plots and math channels for Analysis. All reviewed control, capture and spectral operations are deterministic. [FMCOMMS2 plugin](#source-fmcomms-plugin) · [DAC waveform manager](#source-dac-manager) · [Capture engine](#source-capture-engine) · [Spectral analysis](#source-plot-analysis).

### Maintenance evidence

October 20, 2026 changes CSV sample export formatting to nine significant digits so 20- to 24-bit converter samples round-trip without six-digit truncation, paired with ADRV9002 profile updates on the same day. May 6, 2026 separately hardens libiio v1 buffer and stream allocation failures in the capture loop so capture stops cleanly instead of dereferencing an invalid stream pointer. The later October 30 CI license-header commit is skipped as the meaningful checkpoint. Dates use UTC commit history. [October export fix](#source-activity) · [May stream-failure fix](#source-earlier-maintenance).

### Development provenance

First-parent commit history reviewed for this listing contained no qualifying credited AI code contributions. Absence of an AI-ASSISTED badge does not assert exclusively human development, and all functional stages remain conventional. [Canonical implementation](#source-code) · [October export fix](#source-activity).

### Selection boundary

IIO Oscilloscope builds on [libiio](#source-libiio-transport) as a dedicated GTK+ workbench for Analog Devices RF transceiver and high-speed converter boards such as FMCOMMS2/3/4/5, AD9361, ADRV9002, ADRV9009 and AD9081, distinct from the low-level transport library and from Scopy's ADALM2000-focused suite. The Analog Devices maintenance relation reflects the official organization repository. No hardware captures or upstream builds were independently executed for this review. [Canonical implementation](#source-code) · [Documentation](#source-website).

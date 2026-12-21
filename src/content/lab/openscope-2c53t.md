---
name: "OpenScope 2C53T"
aliases:
  - "OpenScope-2C53T"
  - "FNIRSI 2C53T"
description: "Development firmware for the FNIRSI 2C53T, providing instrument control, waveform capture, frequency and FFT analysis, and mask testing. The v0.6.0-rc3 images add USB calibration backup and channel-routing fixes, while experimental FPGA features and author-reported bench results remain specific to the selected image and one instrument."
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
  summary: "Claude Opus 5.5 is co-credited on the November 27 integration repairing the FFT-bin frequency estimator freeze. The retained source converts the DC bin to power and host tests exercise flat-input records."
  sources:
    - activity
    - frequency
    - frequency-tests
  reviewedAt: "2026-11-28"
access: "Public GPL-3.0 development firmware for the FNIRSI 2C53T only; physical use requires compatible hardware and preservation of factory calibration."
addedAt: '2026-11-28'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: "Canonical OpenScope firmware"
    url: "https://github.com/DavidClawson/OpenScope-2C53T"
    purpose: code
  - id: readme
    title: "Hardware-specific status and calibration boundaries"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/blob/e5fdee06679deaed0de69b648381786263055cce/README.md"
  - id: activity
    title: "November 27 flat-input frequency estimator freeze repair"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/commit/e5fdee06679deaed0de69b648381786263055cce"
  - id: earlier
    title: "October 6 capture policy and FPGA handover instrumentation"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/commit/a8b27d20b3ca968199bfe01423858495f9853933"
  - id: capture
    title: "Retained FPGA communication and acquisition driver"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/blob/e5fdee06679deaed0de69b648381786263055cce/firmware/src/drivers/fpga.c"
  - id: frequency
    title: "Frequency-estimation implementation"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/blob/e5fdee06679deaed0de69b648381786263055cce/firmware/src/ui/scope_freq.c"
  - id: frequency-tests
    title: "Host regression tests including bench-derived records"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/blob/e5fdee06679deaed0de69b648381786263055cce/firmware/tests/test_scope_freq.c"
  - id: fft
    title: "Live capture FFT implementation"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/blob/e5fdee06679deaed0de69b648381786263055cce/firmware/src/dsp/fft_live.c"
  - id: mask
    title: "Waveform mask pass/fail implementation"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/blob/e5fdee06679deaed0de69b648381786263055cce/firmware/src/dsp/mask_pf.c"
  - id: mask-tests
    title: "Host waveform mask tests"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/blob/e5fdee06679deaed0de69b648381786263055cce/firmware/tests/test_mask_pf.c"
  - id: release-v0-6-0-rc3
    title: "Development release images, calibration backup and validation limits"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/releases/tag/v0.6.0-rc3"
  - id: ch2-routing-fix
    title: "December CH2 input-routing correction"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/commit/990044231783657ff984eb74f76d0defc531f163"
  - id: ch2-routing-pr
    title: "CH2 routing correction integrated in pull request 168"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/pull/168"
  - id: ch2-routing-driver
    title: "Channel-enable routing and pin readback implementation"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/blob/990044231783657ff984eb74f76d0defc531f163/firmware/src/drivers/fpga.c"
  - id: ch2-routing-check
    title: "Physical channel-routing regression procedure"
    url: "https://github.com/DavidClawson/OpenScope-2C53T/blob/990044231783657ff984eb74f76d0defc531f163/scripts/ch2_routing_check.py"
---

### Scope and limits

The v0.6.0-rc3 release remains development firmware for the FNIRSI 2C53T. Factory calibration must be backed up before the first firmware flash; the release supplies a dedicated USB calibration-dump image. The scope-starting image provides DC-voltage metering only, while the meter-starting image exposes all meter functions. The experimental own-FPGA image has separate startup requirements. [Release and installation boundaries](#source-release-v0-6-0-rc3).

The reported 125 MS/s on both channels, peak detection and averaging apply to the experimental own-FPGA image, not every image. Release validation used one instrument. Stock-FPGA issues remain documented: stale blocks at 50 MS/s, occasional jumps at 500 S/s and untriggered AUTO records for a 2 Hz input at 12.5 kS/s. Neither those results nor source inspection establish general hardware accuracy. [Image-specific results and remaining artifacts](#source-release-v0-6-0-rc3).

### Implementation

The FPGA driver configures hardware and retrieves ADC records. Frequency estimation and live FFT provide Analysis, while waveform masks implement restricted pass/fail testing; Control, Acquisition, Analysis and Test remain covered. The CH2 fix reapplies input routing when channel-enable keys change state and exposes pin readback for diagnosis. [Acquisition](#source-capture) · [Frequency](#source-frequency) · [FFT](#source-fft) · [Mask testing](#source-mask) · [Mask regressions](#source-mask-tests) · [Routing driver](#source-ch2-routing-driver).

### Maintenance evidence

December 21, 2026 at 04:31:13 UTC integrates PR #168, correcting CH2 displaying CH1 after entering scope mode with CH2 disabled and then enabling it. The change includes a physical routing regression procedure. The v0.6.0-rc3 release was published at 12:39:53 UTC with calibration backup, generator corrections and image-specific validation. These follow the October capture-policy correction and November flat-input frequency-estimator repair; historical evidence remains pinned separately. [Latest meaningful commit](#source-ch2-routing-fix) · [PR #168](#source-ch2-routing-pr) · [Routing regression](#source-ch2-routing-check) · [Release](#source-release-v0-6-0-rc3) · [October correction](#source-earlier) · [November correction](#source-activity).

### Development provenance

The existing AI-ASSISTED attribution concerns the November 27 integration credited to Claude Opus 5.5. Its executable FFT-bin frequency correction converts the DC bin to power, with host regressions for flat-input records. This attribution is retained without assigning model-driven behavior to any functional stage or extending the credit to unrelated release changes. [Credited integration](#source-activity) · [Frequency implementation](#source-frequency) · [Host regressions](#source-frequency-tests).

### Selection boundary

Direct instrument firmware, measured-data analysis and mask testing establish a distinct bench workflow. Continued capture and routing corrections support retention, with calibration, timebase and single-instrument validation limits kept explicit. No firmware installation, physical measurement or upstream test execution was independently performed for this review. [Canonical firmware](#source-code) · [Historical hardware boundaries](#source-readme) · [Current release boundaries](#source-release-v0-6-0-rc3).

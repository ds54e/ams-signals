---
name: "NanoVNA Saver"
aliases: []
description: "Desktop host for NanoVNA-family instruments with segmented sweeps, live complex S-parameter acquisition, calibration and resonance analysis. It provides an independent measurement workflow alongside instrument firmware; accuracy depends on the device, calibration standards and setup."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
access: "GPL-3.0-or-later, established by the license and source headers; requires compatible NanoVNA-family hardware."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical project source"
    url: "https://github.com/NanoVNA-Saver/nanovna-saver"
    purpose: code
  - id: activity
    title: "Reviewed meaningful first-parent implementation checkpoint"
    url: "https://github.com/NanoVNA-Saver/nanovna-saver/commit/3445a0ab86161f9c886c9d6f215eb57cab9b6f45"
  - id: maintenance-earlier
    title: "Earlier technical maintenance checkpoint"
    url: "https://github.com/NanoVNA-Saver/nanovna-saver/commit/d290d362e6fc062c28513b525d693e55b2acb241"
  - id: file-1
    title: "Pinned licenses/LICENSE.txt"
    url: "https://github.com/NanoVNA-Saver/nanovna-saver/blob/3445a0ab86161f9c886c9d6f215eb57cab9b6f45/licenses/LICENSE.txt"
  - id: file-2
    title: "Pinned src/NanoVNASaver/Hardware/NanoVNA.py"
    url: "https://github.com/NanoVNA-Saver/nanovna-saver/blob/3445a0ab86161f9c886c9d6f215eb57cab9b6f45/src/NanoVNASaver/Hardware/NanoVNA.py"
  - id: file-3
    title: "Pinned src/NanoVNASaver/SweepWorker.py"
    url: "https://github.com/NanoVNA-Saver/nanovna-saver/blob/3445a0ab86161f9c886c9d6f215eb57cab9b6f45/src/NanoVNASaver/SweepWorker.py"
  - id: file-4
    title: "Pinned src/NanoVNASaver/Calibration.py"
    url: "https://github.com/NanoVNA-Saver/nanovna-saver/blob/3445a0ab86161f9c886c9d6f215eb57cab9b6f45/src/NanoVNASaver/Calibration.py"
  - id: file-5
    title: "Pinned src/NanoVNASaver/Analysis/ResonanceAnalysis.py"
    url: "https://github.com/NanoVNA-Saver/nanovna-saver/blob/3445a0ab86161f9c886c9d6f215eb57cab9b6f45/src/NanoVNASaver/Analysis/ResonanceAnalysis.py"
  - id: file-6
    title: "Pinned README.rst"
    url: "https://github.com/NanoVNA-Saver/nanovna-saver/blob/3445a0ab86161f9c886c9d6f215eb57cab9b6f45/README.rst"
---

### Selection boundary

The host configures sweep commands and reads measured S11 and S21 samples. Its worker coordinates segments and delivers results to the application, while calibration routines calculate and apply corrections and resonance analysis locates measured phase crossings. This independently usable host differs from NanoVNA-D firmware and general RF modeling software. [NanoVNA.py](#source-file-2) · [SweepWorker.py](#source-file-3) · [Calibration.py](#source-file-4) · [ResonanceAnalysis.py](#source-file-5).

### Scope and limits

Calibration quality depends on standards, connections and hardware limits. Routine sweep loops do not add a Test stage. The license text and source headers establish GPL-3.0-or-later despite missing GitHub license metadata. April is the latest reviewed substantive maintenance, so future freshness review remains necessary. [LICENSE.txt](#source-file-1) · [NanoVNA.py](#source-file-2).

### Maintenance evidence

April 18, 2026 repairs the TCP connection-button empty-string condition following TCP support work. October 27, 2025 maintenance disables unsupported scan-mask behavior for SV4401A/SV6301A firmware. That older checkpoint is historical context outside the December 14 freshness window; April establishes current eligibility, without implying a high maintenance cadence. [Current checkpoint](#source-activity) · [Earlier maintenance](#source-maintenance-earlier).

Reviewed December 14, 2026 from source and the supplied repository-history review. No hardware measurements or upstream regression runs were independently reproduced.

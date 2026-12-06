---
name: "Genalyzer"
aliases: ["genalyzer"]
description: "C++ measurement-analysis library with C, Python and C# interfaces for converter/RF spectral metrics, waveform statistics and histogram-based linearity analysis from captured samples or FFT data. Offline analysis needs no connected instrument under GPL-2.0; the alternative ADI BSD option requires ADI-connected hardware and appropriately licensed FFTW."
scope:
  analysis: { ai: false }
access: "GPL-2.0, or the ADI BSD option with appropriately licensed FFTW and use on or directly connected to an Analog Devices component. Supplied Windows builds include GPL FFTW; offline GPL analysis needs only captured data and the software dependencies."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
relations:
  - company: analog-devices
    kind: organization-named-in-source
    source: website
sources:
  - id: website
    title: "Official Genalyzer documentation naming Analog Devices"
    url: "https://analogdevicesinc.github.io/genalyzer/master/"
    purpose: official
  - id: code
    title: "Canonical Genalyzer implementation"
    url: "https://github.com/analogdevicesinc/genalyzer"
    purpose: code
  - id: readme
    title: "Measurement-analysis purpose, FFTW dependency and licensing options"
    url: "https://github.com/analogdevicesinc/genalyzer/blob/78315eeba4dcfbda42215107ee8320d7ce29ca93/README.md"
  - id: adi-license
    title: "ADI BSD license and component-use restriction"
    url: "https://github.com/analogdevicesinc/genalyzer/blob/78315eeba4dcfbda42215107ee8320d7ce29ca93/LICENSE_ADIBSD"
  - id: measured-data
    title: "Fourier analysis of measurements acquired with pyadi-iio"
    url: "https://github.com/analogdevicesinc/genalyzer/blob/78315eeba4dcfbda42215107ee8320d7ce29ca93/bindings/python/examples/fft_analysis_pyadi.py"
  - id: linearity
    title: "Native histogram, DNL and INL implementation"
    url: "https://github.com/analogdevicesinc/genalyzer/blob/78315eeba4dcfbda42215107ee8320d7ce29ca93/src/code_density.cpp"
  - id: activity
    title: "Integrate C# bindings with native interoperation and validation support"
    url: "https://github.com/analogdevicesinc/genalyzer/commit/edea7a6d6bb09801237c7f0e537138b5a67e980c"
  - id: maintenance-earlier
    title: "Repair required CLI argument handling under Click 8.3"
    url: "https://github.com/analogdevicesinc/genalyzer/commit/cf725c5238afac2a55d448fb59b36d51a30e0306"
  - id: history
    title: "Canonical history through the reviewed main head"
    url: "https://github.com/analogdevicesinc/genalyzer/commits/78315eeba4dcfbda42215107ee8320d7ce29ca93/"
  - id: autofix
    title: "Copilot Autofix credit limited to workflow permission declarations"
    url: "https://github.com/analogdevicesinc/genalyzer/commit/fc4952a9685c431058f546061145e6183a13136b"
  - id: autofix-integration
    title: "Canonical wheel-build integration containing the permission correction"
    url: "https://github.com/analogdevicesinc/genalyzer/commit/a694d5c326ad1284abaf40d515cb4d1b62295f7f"
  - id: workflow
    title: "Retained publishing workflow permission declarations"
    url: "https://github.com/analogdevicesinc/genalyzer/blob/78315eeba4dcfbda42215107ee8320d7ce29ca93/.github/workflows/deploy-pypi.yml"
---

### Scope and limits

Analysis covers converter/RF spectral metrics, waveform statistics and code-density linearity results from captured time-series or FFT inputs. Synthetic waveform generation is also supported, but does not establish hardware Control. The measured-data example delegates instrument setup and capture to pyadi-iio; those dependency operations do not add Acquisition to this listing. [Official documentation](#source-website) · [Measured-data example](#source-measured-data) · [Linearity implementation](#source-linearity).

The GPL-2.0 route and the alternative ADI BSD route have distinct conditions. The latter requires appropriately licensed FFTW and software operation on or directly connected to an Analog Devices component; supplied Windows builds include GPL FFTW. [License overview](#source-readme) · [ADI component restriction](#source-adi-license).

### Implementation

The pyadi-iio example passes captured samples to Genalyzer's FFT helper, configures signal and harmonic components, computes spectral results and plots annotated output. Native code-density routines derive differential and integral nonlinearity from histograms. C, Python and C# interfaces expose the native analysis engine. [Measured-data workflow](#source-measured-data) · [Code-density routines](#source-linearity) · [C# integration](#source-activity).

### Maintenance evidence

The April 17, 2026 first-parent change on `main` repairs required-argument handling in the CLI builder for Click 8.3. The July 10, 2026 first-parent integration adds C# bindings, native-library interoperation, examples and build/test support. These separate technical changes establish compatibility maintenance and additional usable integration; dates are UTC committer dates. [CLI repair](#source-maintenance-earlier) · [C# integration](#source-activity) · [History](#source-history).

### Development provenance

The wheel-build integration carries a Copilot Autofix credit. Inspection of the specific attributed commit shows only four added YAML lines declaring workflow/token permissions, retained in the current publishing workflow; it does not attribute the surrounding wheel-building code to AI or establish an executable-code contribution. No qualifying development label is assigned from this evidence, and the generic MCP interface does not establish runtime model-driven Analysis. [Attributed diff](#source-autofix) · [Canonical integration](#source-autofix-integration) · [Retained workflow](#source-workflow) · [Interface documentation](#source-website).

### Selection boundary

The reusable contribution is a native converter-measurement analysis engine with multiple language interfaces, usable with saved captures independently of a connected instrument under the GPL route. The Company relation records Analog Devices as named in the official documentation's copyright notice; it makes no stronger development or maintenance-role claim. Review covered source and history, not independent numerical benchmarking or hardware measurements. [Project purpose](#source-readme) · [Organization attribution](#source-website).

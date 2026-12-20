---
name: "labgrid"
aliases: []
description: "Python abstractions for controlling local and remote embedded test boards, connecting power switches, serial ports and loaders to drivers. A coordinator manages acquisition and reservation of shared fixtures, while pytest can drive repeatable hardware tests."
scope:
  control: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited on the Sunxi USB loader driver and its accompanying test code."
  sources: [ai-change, development-retained]
  reviewedAt: "2026-11-24"
access: "LGPL-2.1-or-later; requires drivers and access to configured fixtures."
addedAt: "2026-11-24"
reviewedAt: '2026-12-20'
sources:
  - id: website
    title: "Official project website or documentation"
    url: "https://labgrid.readthedocs.io/"
    purpose: official
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/labgrid-project/labgrid"
    purpose: code
  - id: activity
    title: "Reviewed implementation or canonical integration"
    url: "https://github.com/labgrid-project/labgrid/commit/9412cc8ab0a82958815fa312e196f3eead2a2b92"
  - id: implementation
    title: "Specific implementation reviewed"
    url: "https://github.com/labgrid-project/labgrid/commit/d399a5857f53db9d6a229a630fb62619c4917317"
  - id: ai-change
    title: "Credited executable implementation change"
    url: "https://github.com/labgrid-project/labgrid/commit/5f6de3485b2581db2fb390298edcf50bc7c4ace0"
  - id: development-retained
    title: "Retained Sunxi USB loader implementation"
    url: "https://github.com/labgrid-project/labgrid/blob/a556a0d016bd5eb8728e26d8bdb41cf952c151aa/labgrid/driver/usbloader.py"
  - id: lager
    title: "Related remote bench and instrument-control platform"
    url: "https://github.com/lagerdata/lager/blob/bded23b4ca07ae8782d196b204fe085c6f566d04/README.md"
  - id: supplier-dedup
    title: "November 21 deduplicate matching resources and drivers during binding"
    url: "https://github.com/labgrid-project/labgrid/commit/1d451f6d9db4db00566c4cc458ab1eae1e93f2e8"
  - id: supplier-regression
    title: "Retained inherited-resource binding regression"
    url: "https://github.com/labgrid-project/labgrid/blob/a556a0d016bd5eb8728e26d8bdb41cf952c151aa/tests/test_target.py"
  - id: imx-usb-identities
    title: "November 23 additional i.MX USB loader identities"
    url: "https://github.com/labgrid-project/labgrid/commit/a556a0d016bd5eb8728e26d8bdb41cf952c151aa"
  - id: imx-usb-retained
    title: "Retained USB device matching table"
    url: "https://github.com/labgrid-project/labgrid/blob/a556a0d016bd5eb8728e26d8bdb41cf952c151aa/labgrid/resource/udev.py"
  - id: release-v26-1
    title: "Labgrid v26.1 release and supported resource updates"
    url: "https://github.com/labgrid-project/labgrid/releases/tag/v26.1"
  - id: december-test-integration
    title: "December first-parent test integration"
    url: "https://github.com/labgrid-project/labgrid/commit/35f2fd36652d933d255b33be835bcb8ececaa509"
  - id: december-test-review
    title: "Integrated December test maintenance review"
    url: "https://github.com/labgrid-project/labgrid/pull/2161"
  - id: adb-routing-fix
    title: "ADB argument and scrcpy proxy-routing repair"
    url: "https://github.com/labgrid-project/labgrid/commit/0fd7413263ee160d61481240a5c1b64c20956a57"
  - id: adb-routing-review
    title: "Integrated ADB and scrcpy routing review"
    url: "https://github.com/labgrid-project/labgrid/pull/2156"
  - id: remote-client
    title: "Retained remote-client argument and proxy handling"
    url: "https://github.com/labgrid-project/labgrid/blob/35f2fd36652d933d255b33be835bcb8ececaa509/labgrid/remote/client.py"
---

### Scope and limits

The earlier stale-setting rejection followed v26.0.1; the current review includes v26.1 and subsequent test maintenance. Fixture coordination is distinct from test verdicts, while resource ownership alone is not verification of physical state.

[Reviewed upstream implementation](#source-implementation).

### Maintenance evidence

Reviewed November 25, 2026. November 21 changes supplier matching to a set, so the same resource satisfying multiple inherited type requirements is not reported as conflicting suppliers. The retained regression binds a single derived resource to a driver accepting either the base or derived class. November 23 adds USB vendor/product IDs for five additional i.MX bootloader device families, improving resource discovery for compatible loader workflows. This latest device matching change advances the saved checkpoint. Correct discovery and binding do not establish successful programming or the electrical state of the fixture. [Binding fix](#source-supplier-dedup) · [Regression](#source-supplier-regression) · [Identity integration](#source-imx-usb-identities) · [Retained table](#source-imx-usb-retained).

Source inspection only; no physical measurement, programming, service migration or upstream regression was independently executed.

Version v26.1 was published December 16, 2026 with ADB resources and a driver, remote-place configuration, FTDI GPIO, digital input and additional USB loaders. PR #2156 repairs ADB argument handling and scrcpy/proxy routing in the remote client; the later PR #2161 test integration is the latest meaningful first-parent checkpoint that day. The December 17 head changes documentation only. These UTC checkpoints retain Control and Test scope: resource reservation, ownership or command success alone does not prove physical fixture state. [Release](#source-release-v26-1) · [Routing correction](#source-adb-routing-fix) · [PR #2156](#source-adb-routing-review) · [Remote client](#source-remote-client) · [Test integration](#source-december-test-integration) · [PR #2161](#source-december-test-review).

### Selection boundary

The related [Lager](#source-lager) maps named electrical test points to instrument channels and provides bench-host script execution. labgrid retains its embedded board resource, driver and reservation workflow. The two implementations have different interfaces and independent activity; neither substitutes for the other's fixture setup or physical test evidence.

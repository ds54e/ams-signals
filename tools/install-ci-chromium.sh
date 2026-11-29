#!/usr/bin/env bash
set -euo pipefail

# Probe the locked headless shell first so a warm CI browser cache skips network downloads.
# Only install the headless shell (and OS dependencies if needed) when the launch probe fails.
playwright=node_modules/.bin/playwright
probe='import { chromium } from "@playwright/test"; const browser = await chromium.launch(); await browser.close();'
if node --input-type=module -e "$probe" 2>/dev/null; then
  exit 0
fi
"$playwright" install --only-shell chromium
if ! node --input-type=module -e "$probe"; then
  "$playwright" install-deps chromium
  node --input-type=module -e "$probe"
fi

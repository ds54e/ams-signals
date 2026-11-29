import { availableParallelism } from 'node:os';
import { defineConfig, devices } from '@playwright/test';
import { resolveSiteDeployment } from './src/lib/site-deployment.mjs';

// The local preview serves the same base path as the configured deployment
// (default /ams-signals/, override with BASE_URL for a root deployment).
const deployment = resolveSiteDeployment(process.env);
const localBaseUrl = `http://127.0.0.1:4321${deployment.baseUrl}`;
const requestedBaseUrl = process.env.PLAYWRIGHT_BASE_URL;
const baseURL = requestedBaseUrl
  ? `${requestedBaseUrl.replace(/\/+$/, '')}/`
  : localBaseUrl;

const isCI = Boolean(process.env.CI);

// Group suites by measured work across two balanced CI lanes; `integration` picks
// up every newly added spec automatically via testIgnore so an omitted filename
// can never silently skip tests.
const lanes = new Map([
  ['catalogs', [
    '**/analog.spec.ts',
    '**/digital.spec.ts',
    '**/lab.spec.ts',
    '**/catalog-detail.spec.ts',
    '**/catalog-relations.spec.ts',
    '**/category-palette.spec.ts',
  ]],
]);
const lane = process.env.SMOKE_CI_LANE;
if (lane && lane !== 'integration' && !lanes.has(lane)) throw new Error(`Unknown smoke CI lane: ${lane}`);
const laneFilter = !lane ? {} : lane === 'integration'
  ? { testIgnore: [...lanes.values()].flat() }
  : { testMatch: lanes.get(lane) };

export default defineConfig({
  testDir: './tests/smoke',
  ...laneFilter,
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  fullyParallel: isCI,
  workers: isCI ? Math.min(4, availableParallelism()) : undefined,
  reporter: isCI ? 'line' : 'list',
  use: {
    baseURL,
    // Record DOM/network and a standalone failure image, not a redundant
    // screenshot filmstrip for every CI session.
    trace: isCI ? { mode: 'retain-on-failure', screenshots: false } : 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: isCI ? 'off' : 'retain-on-failure',
  },
  webServer: requestedBaseUrl
    ? undefined
    : {
        command: 'node tools/preview-server.mjs',
        url: localBaseUrl,
        // Never reuse a server that happens to occupy the port: it may serve an
        // older build, which would silently validate stale output.
        reuseExistingServer: false,
        timeout: 120_000,
      },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});

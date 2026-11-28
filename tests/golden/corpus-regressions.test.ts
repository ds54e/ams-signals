import assert from 'node:assert/strict';
import test from 'node:test';
import { loadGoldenCorpus } from './corpus.ts';

/**
 * Durable canonicalization regressions only.
 *
 * These fixtures assert intentional product identity: an acquired or predecessor
 * organization resolves to one canonical Company group, and named predecessor
 * Events keep the successor association their sources support. They are not import
 * receipts for a historical research wave, so they stay valid as the corpus grows.
 */

const loadRecords = async () => {
  const { companies, people, events } = await loadGoldenCorpus();
  return {
    companies: companies.map(({ data }) => data),
    people: people.map(({ data }) => data),
    events: events.map(({ data }) => data),
  };
};

const eventById = (corpus: Awaited<ReturnType<typeof loadRecords>>, id: string) => {
  const event = corpus.events.find((candidate) => candidate.id === id);
  assert.ok(event, `${id} must exist in the factual corpus`);
  return event;
};

// Retired organization IDs and their canonical successors are derived from Company records: a
// sourced `predecessors[].id` retires that ID under the record that lists it. Each legacy ID in
// this fixture has no in-corpus lineage source yet, so its retirement stays an explicit editorial
// fixture tied to the successor alias that keeps its historical name searchable. Move an entry to
// the successor's `predecessors` once a verified source supports the lineage; never just delete it.
const UNSOURCED_LEGACY_COMPANIES: Record<string, { successor: string; alias: string }> = {
  'mentor-graphics': { successor: 'siemens-eda', alias: 'Mentor Graphics' },
  'freescale-semiconductor': { successor: 'nxp', alias: 'Freescale Semiconductor' },
  'dialog-semiconductor': { successor: 'renesas', alias: 'Dialog Semiconductor' },
  'maxim-integrated': { successor: 'analog-devices', alias: 'Maxim Integrated' },
  xilinx: { successor: 'amd', alias: 'Xilinx' },
  lsi: { successor: 'broadcom', alias: 'LSI' },
};

type Corpus = Awaited<ReturnType<typeof loadRecords>>;

/** Retired ID → canonical successor: sourced predecessors from data, then the unsourced fixture. */
const retiredCompanyIds = (corpus: Corpus) => new Map<string, string>([
  ...corpus.companies.flatMap(({ id, predecessors = [] }) =>
    predecessors.flatMap((predecessor) => (predecessor.id ? [[predecessor.id, id] as [string, string]] : []))),
  ...Object.entries(UNSOURCED_LEGACY_COMPANIES).map(([legacyId, { successor }]) => [legacyId, successor] as [string, string]),
]);

// Canonical public display names that are deliberate product naming, not raw source titles.
const CANONICAL_DISPLAY_NAMES: Record<string, string> = {
  'analog-devices': 'Analog Devices',
  cadence: 'Cadence',
  'coseda-technologies': 'COSEDA',
  'designers-guide-consulting': "Designer's Guide",
  'hewlett-packard': 'HP',
  infineon: 'Infineon',
  microchip: 'Microchip',
  micron: 'Micron',
  nxp: 'NXP',
  renesas: 'Renesas',
  'roche-sequencing-solutions': 'Roche Sequencing',
  skyworks: 'Skyworks',
  'sony-semiconductor-solutions': 'Sony Semiconductor',
  stmicroelectronics: 'STMicroelectronics',
  'texas-instruments': 'Texas Instruments',
  'toshiba-electronic-devices-storage': 'Toshiba',
};

// Historical Event → canonical Company/Person associations whose identity is the contract.
const CANONICAL_ASSOCIATIONS: Array<[string, { companies: string[]; people: string[] }]> = [
  ['qorvo-2026-power-management-mixed-signal-verification-hiring', { companies: ['skyworks'], people: [] }],
  ['dialog-semiconductor-2014-selcuk-talay-ams-top-level-dv-lead', { companies: ['renesas'], people: ['selcuk-talay'] }],
  ['dialog-semiconductor-2016-mixed-signal-model-validation', { companies: ['renesas'], people: ['carsten-wegener'] }],
  ['dialog-semiconductor-2020-chip-level-analog-regressions', { companies: ['renesas'], people: [] }],
  ['freescale-2010-trace-generated-ams-models', { companies: ['nxp'], people: ['scott-little'] }],
  ['freescale-2011-realtime-ams-assertions', { companies: ['nxp'], people: ['scott-little'] }],
  ['maxim-2012-uvm-ms-mixed-signal-soc-verification', { companies: ['analog-devices', 'cadence'], people: ['neyaz-khan'] }],
  ['lsi-2011-2012-hdd-preamplifier-rnm-verification', { companies: ['broadcom', 'cadence'], people: ['neyaz-khan'] }],
  ['xilinx-2015-octave-rnm-uvm-verification', { companies: ['amd'], people: ['patrick-lynch'] }],
  ['infineon-2014-upf-power-aware-mixed-signal-verification', { companies: ['infineon', 'siemens-eda'], people: [] }],
  ['stmicroelectronics-2014-analog-model-equivalence-validation', { companies: ['stmicroelectronics', 'siemens-eda'], people: [] }],
  ['cadence-2012-real-valued-systemverilog-coverage', { companies: ['cadence', 'intel'], people: ['prabal-bhattacharya', 'scott-little'] }],
  ['cirrus-logic-2026-top-down-mixed-signal-verification', { companies: ['cirrus-logic'], people: ['gautham-sathyan'] }],
  ['bosch-sensortec-2015-uvm-wreal-full-chip-mixed-signal-verification', { companies: ['bosch-sensortec', 'cadence'], people: ['felix-assmann'] }],
  ['bosch-sensortec-2026-agentic-ai-mixed-signal-verification-hiring', { companies: ['bosch-sensortec'], people: [] }],
  ['apple-2026-pmu-ams-design-verification-team-hiring', { companies: ['apple'], people: ['selcuk-talay'] }],
  ['hewlett-packard-2015-digital-centric-serdes-ams-verification', { companies: ['hewlett-packard'], people: [] }],
];

// Knowing rejected identity: researched, deliberately not published as a factual Event.
const REJECTED_EVENT_IDS = ['sitime-2026-07-renesas-timing-acquisition'];

test('retired legacy Company IDs stay absent from canonical records and Event references', async () => {
  const corpus = await loadRecords();
  const companyIds = new Set(corpus.companies.map(({ id }) => id));
  const referencedCompanyIds = new Set(corpus.events.flatMap(({ companies }) => companies));
  const retired = retiredCompanyIds(corpus);
  const sourced = [...retired.keys()].filter((id) => !(id in UNSOURCED_LEGACY_COMPANIES));
  assert.ok(sourced.length > 0, 'at least one retirement must be derived from a sourced Company predecessor');

  for (const [legacyId, successorId] of retired) {
    assert.equal(companyIds.has(legacyId), false, `${legacyId} must not be a canonical Company`);
    assert.equal(referencedCompanyIds.has(legacyId), false, `${legacyId} must not appear in Event company references`);
    assert.ok(companyIds.has(successorId), `${successorId} must remain a canonical Company`);
  }
});

test('unsourced legacy retirements stay searchable through their successor aliases', async () => {
  const corpus = await loadRecords();
  const byId = new Map(corpus.companies.map((company) => [company.id, company]));
  for (const [legacyId, { successor, alias }] of Object.entries(UNSOURCED_LEGACY_COMPANIES)) {
    const company = byId.get(successor);
    assert.ok(company, `${successor} must remain the canonical successor of ${legacyId}`);
    assert.ok(company.aliases?.includes(alias), `${successor} must keep the alias ${alias} for ${legacyId}`);
    assert.ok(!company.predecessors?.some(({ id }) => id === legacyId), `${legacyId} is sourced now; remove it from the unsourced fixture`);
  }
});

test('Events grouped under a sourced predecessor keep the successor association', async () => {
  const corpus = await loadRecords();
  for (const company of corpus.companies) {
    for (const predecessor of company.predecessors ?? []) {
      if (!predecessor.id) continue;
      const named = corpus.events.filter(({ id }) => id.startsWith(`${predecessor.id}-`));
      for (const event of named) {
        assert.ok(event.companies.includes(company.id), `${event.id} must stay grouped under ${company.id}`);
      }
      // The lineage source must already support an Event in the corpus (no free-standing lineage URL).
      assert.ok(corpus.events.some(({ sources }) => sources.some(({ url }) => url === predecessor.source.url)),
        `${company.id} predecessor ${predecessor.name} must reuse a source already verified on a Golden Event`);
    }
  }
});

test('canonical public Company display names stay intentional', async () => {
  const corpus = await loadRecords();
  const byId = new Map(corpus.companies.map(({ id, name }) => [id, name]));

  for (const [id, name] of Object.entries(CANONICAL_DISPLAY_NAMES)) {
    assert.equal(byId.get(id), name, `${id} must keep its canonical public display name`);
  }
});

test('retired unreferenced Company records stay out of the Golden corpus', async () => {
  const corpus = await loadRecords();
  const companyIds = new Set(corpus.companies.map(({ id }) => id));
  const referencedCompanyIds = new Set(corpus.events.flatMap(({ companies }) => companies));
  for (const id of ['tcs', 'microsoft', 'impinj', 'thine-electronics', 'omnivision']) {
    // A supported new Event can restore a canonical group; an empty record cannot.
    assert.ok(!companyIds.has(id) || referencedCompanyIds.has(id), `${id} must not remain as an empty Company record`);
  }
});

test('historical predecessor Events keep their canonical successor associations', async () => {
  const corpus = await loadRecords();

  for (const [id, association] of CANONICAL_ASSOCIATIONS) {
    const event = eventById(corpus, id);
    assert.deepEqual(event.companies, association.companies, `${id} company association`);
    assert.deepEqual(event.people, association.people, `${id} person association`);
  }
});

test('knowing rejected Event identities stay out of the factual corpus', async () => {
  const corpus = await loadRecords();
  const ids = new Set(corpus.events.map(({ id }) => id));

  for (const rejectedId of REJECTED_EVENT_IDS) {
    assert.equal(ids.has(rejectedId), false, `${rejectedId} must not be published as a factual Event`);
  }
});

test('every Event company reference resolves to a canonical Company', async () => {
  const corpus = await loadRecords();
  const companyIds = new Set(corpus.companies.map(({ id }) => id));

  for (const event of corpus.events) {
    for (const companyId of event.companies) {
      assert.ok(companyIds.has(companyId), `${event.id} references unknown Company ${companyId}`);
    }
  }
});

// Canonical grouping preserves the source-era employer and stable Event identity.
test('Qorvo hiring keeps historical wording when grouped under Skyworks', async () => {
  const event = eventById(await loadRecords(), 'qorvo-2026-power-management-mixed-signal-verification-hiring');
  assert.deepEqual(event.companies, ['skyworks']);
  assert.match(event.headline, /^Qorvo posts /);
  assert.match(event.fact, /^Qorvo posted /);
});

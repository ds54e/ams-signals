import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

// Permanent guardrails for the deterministic Golden gates. Phase 1 proved these validators with
// throwaway fault injection; these tests keep the same negative checks under CI.
//
// They invoke the real tools against a synthetic throwaway corpus and must never grow a second
// copy of the validator logic, so a rule deleted from tools/ shows up here as a failure.
const validateScript = fileURLToPath(new URL('../../tools/validate.mjs', import.meta.url));
const factLintScript = fileURLToPath(new URL('../../tools/fact-lint.mjs', import.meta.url));

const run = (script: string, cwd: string) => spawnSync(process.execPath, [script], { cwd, encoding: 'utf8' });

const writeJson = (path: string, value: unknown) => writeFile(path, `${JSON.stringify(value, null, 2)}\n`, 'utf8');

/** Minimal valid Golden corpus in a throwaway directory: one Company and one Event. */
async function goldenFixture() {
  const root = await mkdtemp(join(tmpdir(), 'ams-signals-guardrail-'));
  const companies = join(root, 'src/data/companies');
  const people = join(root, 'src/data/people');
  const events = join(root, 'src/data/events');
  await Promise.all([
    mkdir(companies, { recursive: true }),
    mkdir(people, { recursive: true }),
    mkdir(events, { recursive: true }),
  ]);
  await writeJson(join(companies, 'acme.json'), { id: 'acme', name: 'Acme' });

  const event = {
    id: 'acme-2026-rnm-demo',
    when: { start: '2026', precision: 'year' },
    kind: 'technical',
    companies: ['acme'],
    people: [],
    headline: 'Acme authors present an RNM verification demonstration',
    fact: 'An Acme-authored presentation describes a SystemVerilog RNM verification demonstration.',
    sources: [{
      title: 'Acme presentation',
      url: 'https://example.org/acme-rnm',
      kind: 'proceedings',
      dateBasis: 'presented',
      checkedAt: '2026-09-21',
      summary: 'Public presentation describing an RNM verification demonstration.',
    }],
    addedAt: '2026-09-22',
  };
  const eventPath = join(events, `${event.id}.json`);
  await writeJson(eventPath, event);
  return { root, eventPath, event };
}

async function withFixture(body: (fixture: Awaited<ReturnType<typeof goldenFixture>>) => Promise<void>) {
  const fixture = await goldenFixture();
  try {
    await body(fixture);
  } finally {
    await rm(fixture.root, { recursive: true, force: true });
  }
}

test('Golden validator rejects an Event that references an unknown Company', async () => {
  await withFixture(async ({ root, eventPath, event }) => {
    // The pristine fixture passes, so the rejection below is caused by the dangling reference.
    const baseline = run(validateScript, root);
    assert.equal(baseline.status, 0, baseline.stderr);

    await writeJson(eventPath, { ...event, companies: ['missing-company'] });
    const rejected = run(validateScript, root);
    assert.notEqual(rejected.status, 0);
    assert.match(rejected.stderr, /unknown company id missing-company/i);
  });
});

test('Golden CLI enforces precision, calendar dates and ordered ranges', async () => {
  await withFixture(async ({ root, eventPath, event }) => {
    for (const when of [
      { start: '2024-02-29', precision: 'day' },
      { start: '2025-12', end: '2026-01', precision: 'month' },
      { start: '2025', end: '2026', precision: 'year' },
    ]) {
      await writeJson(eventPath, { ...event, when });
      const accepted = run(validateScript, root);
      assert.equal(accepted.status, 0, accepted.stderr);
    }
    for (const when of [
      { start: '2026-02-30', precision: 'day' }, { start: '2026-13', precision: 'month' },
      { start: '2026-01-01', precision: 'year' }, { start: '2026', end: '2025', precision: 'year' },
    ]) {
      await writeJson(eventPath, { ...event, when });
      const rejected = run(validateScript, root);
      assert.notEqual(rejected.status, 0);
      assert.match(rejected.stderr, /when must use valid calendar dates matching precision/);
    }
    await writeJson(eventPath, { ...event, sources: [{ ...event.sources[0], checkedAt: '2026-02-30' }] });
    const source = run(validateScript, root);
    assert.notEqual(source.status, 0);
    assert.match(source.stderr, /source checkedAt must be a valid/);
    await writeJson(eventPath, event);
    await writeJson(join(root, 'src/data/companies/acme.json'), { id: 'acme', name: 'Acme', lastReviewed: '2026-02-30' });
    const company = run(validateScript, root);
    assert.notEqual(company.status, 0);
    assert.match(company.stderr, /lastReviewed must be a valid/);
  });
});

test('Golden CLI rejects nested JSON in each collection instead of skipping it', async () => {
  for (const collection of ['events', 'companies', 'people']) {
    await withFixture(async ({ root, event }) => {
      assert.equal(run(validateScript, root).status, 0);
      const nested = join(root, 'src/data', collection, 'nested', 'deeper');
      await mkdir(nested, { recursive: true });
      await writeJson(join(nested, `${event.id}.json`), event);
      const rejected = run(validateScript, root);
      assert.notEqual(rejected.status, 0);
      assert.match(rejected.stderr, /Golden JSON records must be directly inside/);
    });
  }
});

test('Golden fact lint rejects hiring facts that erase job-posting source modality', async () => {
  await withFixture(async ({ root, eventPath, event }) => {
    const baseline = run(factLintScript, root);
    assert.equal(baseline.status, 0, baseline.stderr);

    // The structured kind decides, even when URL and text carry no hiring vocabulary.
    const structured = {
      ...event,
      kind: 'organizational',
      headline: 'Acme AMS verification mandate',
      fact: 'Acme uses SystemVerilog RNM across mixed-signal verification.',
      sources: [{ ...event.sources[0], kind: 'job-posting', dateBasis: 'posted', url: 'https://example.org/acme/opening-17' }],
    };
    await writeJson(eventPath, structured);
    assert.equal(run(validateScript, root).status, 0);
    const structuredRejected = run(factLintScript, root);
    assert.notEqual(structuredRejected.status, 0);
    assert.match(structuredRejected.stderr, /hiring facts should preserve source modality/i);

    // Records without kind keep the legacy URL/text fallback.
    const hiring = {
      ...event,
      kind: 'organizational',
      headline: 'Acme posts a Senior AMS Verification Engineer role',
      fact: 'Acme uses SystemVerilog RNM across mixed-signal verification.',
      sources: [{
        title: 'Acme careers: Senior AMS Verification Engineer',
        url: 'https://jobs.example.org/acme/senior-ams-verification-engineer',
        checkedAt: '2026-09-21',
        summary: 'Acme posted a verification role whose description includes SystemVerilog RNM.',
      }],
    };
    await writeJson(eventPath, hiring);
    const rejected = run(factLintScript, root);
    assert.notEqual(rejected.status, 0);
    assert.match(rejected.stderr, /hiring facts should preserve source modality/i);

    // Naming the posting as what the source supports is accepted again.
    await writeJson(eventPath, {
      ...hiring,
      fact: 'Acme posted a role whose description includes SystemVerilog RNM for mixed-signal verification.',
    });
    const accepted = run(factLintScript, root);
    assert.equal(accepted.status, 0, accepted.stderr);
  });
});

test('Golden fact lint rejects inference wording in a factual Event', async () => {
  await withFixture(async ({ root, eventPath, event }) => {
    const baseline = run(factLintScript, root);
    assert.equal(baseline.status, 0, baseline.stderr);

    await writeJson(eventPath, {
      ...event,
      fact: 'This likely demonstrates a company-wide RNM verification strategy.',
    });
    const rejected = run(factLintScript, root);
    assert.notEqual(rejected.status, 0);
    assert.match(rejected.stderr, /inference-like wording/i);
  });
});

test('Golden CLI accepts one through five sources and rejects zero or six', async () => {
  await withFixture(async ({ root, eventPath, event }) => {
    for (const count of [0, 1, 3, 4, 5, 6]) {
      const sources = Array.from({ length: count }, (_, index) => ({ ...event.sources[0], url: `https://example.org/source-${index}` }));
      await writeJson(eventPath, { ...event, sources });
      const result = run(validateScript, root);
      if (count >= 1 && count <= 5) assert.equal(result.status, 0, result.stderr);
      else {
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, /sources must contain 1-5 entries/);
      }
    }
  });
});

test('Golden CLI shares the content schema: kind, unknown fields, URL protocols and affiliation references', async () => {
  await withFixture(async ({ root, eventPath, event }) => {
    const cases: [Record<string, unknown>, RegExp][] = [
      [{ kind: 'editorial' }, /unsupported kind/],
      [{ unexpected: true }, /unrecognized key/i],
      [{ headline: 'x'.repeat(161) }, /headline/],
      [{ sources: [{ ...event.sources[0], url: 'ftp://example.org/acme' }] }, /source URL must use http or https/],
      [{ sources: [{ ...event.sources[0], archiveUrl: 'javascript:alert(1)' }] }, /archive URL must use http or https/],
      [{ affiliationChange: { person: 'nobody', from: null, to: 'missing-company' } }, /unknown affiliationChange person nobody/],
      [{ affiliationChange: { person: 'nobody', from: null, to: 'missing-company' } }, /unknown affiliationChange company missing-company/],
      [{ people: ['nobody'] }, /unknown person id nobody/],
      [{ sources: [{ ...event.sources[0], kind: 'blog' }] }, /source kind must be one of the Golden source kinds/],
      [{ sources: [{ ...event.sources[0], kind: undefined }] }, /source kind must be one of the Golden source kinds|kind/],
      [{ sources: [{ ...event.sources[0], dateBasis: 'crawled' }] }, /source dateBasis must be one of the Golden date bases/],
    ];
    for (const [change, message] of cases) {
      await writeJson(eventPath, { ...event, ...change });
      const rejected = run(validateScript, root);
      assert.notEqual(rejected.status, 0, JSON.stringify(change));
      assert.match(rejected.stderr, message);
    }
    await writeJson(eventPath, { ...event, id: 'other-id' });
    assert.match(run(validateScript, root).stderr, /id must match the filename/);
  });
});

test('Astro collections and the Golden CLI import one Golden schema owner', async () => {
  const [config, cli] = await Promise.all([
    readFile(new URL('../../src/content.config.ts', import.meta.url), 'utf8'),
    readFile(validateScript, 'utf8'),
  ]);
  assert.match(config, /from '\.\/lib\/golden-schema\.mjs'/);
  assert.match(cli, /from '\.\.\/src\/lib\/golden-schema\.mjs'/);
  for (const source of [config, cli]) assert.doesNotMatch(source, /golden-dates|z\.object|isValidWhen|isCalendarDate/);
});

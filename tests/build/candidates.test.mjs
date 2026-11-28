import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  CandidateError,
  buildArxivUrl,
  normalizeUrl,
  parseFeedJson,
  parseFeedXml,
  resolveResearchOutput,
  runCandidates,
} from '../../tools/lib/candidates.mjs';

// Fully offline: fixtures live in disposable temp roots; fetch is injected.

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const NOW = new Date('2026-11-28T10:00:00Z');

const EVENT = {
  id: 'acme-2026-09-rnm-verification',
  when: { start: '2026-09-21', precision: 'day' },
  kind: 'organizational',
  companies: ['acme'],
  people: [],
  headline: 'Acme lists power-IC verification roles covering startup checks and RNM models',
  fact: 'An Acme recruiting posting describes top-level AMS testbenches, Verilog-AMS RNM wreal models, and checks of brownouts, POR and UVLO over voltage and temperature corners.',
  sources: [{ title: 'Acme job', url: 'https://careers.example.com/jobs/rnm-verification', checkedAt: '2026-10-05', summary: 'Job.' }],
  addedAt: '2026-10-05',
};

function makeRoot() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'candidates-test-'));
  fs.mkdirSync(path.join(root, 'src/data/events'), { recursive: true });
  fs.mkdirSync(path.join(root, 'src/data/companies'), { recursive: true });
  fs.writeFileSync(path.join(root, 'src/data/events', `${EVENT.id}.json`), JSON.stringify(EVENT));
  fs.writeFileSync(path.join(root, 'src/data/companies/acme.json'), JSON.stringify({ id: 'acme', name: 'Acme', lastReviewed: '2026-09-02' }));
  fs.writeFileSync(path.join(root, 'src/data/companies/cadence.json'), JSON.stringify({ id: 'cadence', name: 'Cadence', lastReviewed: '2026-09-02' }));
  fs.mkdirSync(path.join(root, 'src/data/people'), { recursive: true });
  return root;
}

const withRoot = (fn) => async () => {
  const root = makeRoot();
  try { await fn(root); } finally { fs.rmSync(root, { recursive: true, force: true }); }
};

const sink = () => ({ text: '', write(chunk) { this.text += chunk; } });

const writeJson = (root, name, data) => {
  const file = path.join(root, name);
  fs.writeFileSync(file, JSON.stringify(data));
  return name;
};

const ATOM = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Example Atom</title>
  <entry>
    <title>Cadence &amp; friends ship &lt;b&gt;AMS&lt;/b&gt; flow</title>
    <link rel="alternate" href="https://news.example.com/a?utm_source=x"/>
    <link rel="related" title="pdf" href="https://news.example.com/a.pdf"/>
    <published>2026-11-20T08:00:00Z</published>
    <summary>New mixed-signal verification flow.</summary>
  </entry>
  <entry>
    <title>No link entry uses id</title>
    <id>https://news.example.com/b</id>
    <updated>2026-11-21T00:00:00Z</updated>
  </entry>
</feed>`;

const RSS = `<?xml version="1.0"?>
<rss version="2.0"><channel><title>Example RSS</title>
  <item><title><![CDATA[CDATA title]]></title><link>https://rss.example.com/1</link><description><![CDATA[<p>Body &amp; text</p>]]></description><pubDate>Fri, 20 Nov 2026 08:00:00 GMT</pubDate></item>
</channel></rss>`;

test('normalizeUrl strips tracking, trailing slash, fragment and host case', () => {
  assert.equal(
    normalizeUrl('HTTP://Careers.Example.com/jobs/rnm-verification/?utm_source=a&UTM_medium=b&fbclid=1#top'),
    'https://careers.example.com/jobs/rnm-verification',
  );
  assert.equal(normalizeUrl('https://x.com/p?b=2&a=1'), normalizeUrl('https://x.com/p/?a=1&b=2&utm_campaign=z'));
  assert.equal(normalizeUrl('https://x.com/'), normalizeUrl('https://X.com'));
  assert.equal(normalizeUrl('ftp://x.com/a'), null);
  assert.equal(normalizeUrl('not a url'), null);
});

test('parsers read Atom, RSS and JSON arrays', () => {
  const atom = parseFeedXml(ATOM);
  assert.equal(atom.length, 2);
  assert.deepEqual(atom[0], {
    title: 'Cadence & friends ship AMS flow',
    url: 'https://news.example.com/a?utm_source=x',
    summary: 'New mixed-signal verification flow.',
    publishedAt: '2026-11-20',
    source: 'Example Atom',
  });
  assert.equal(atom[1].url, 'https://news.example.com/b');
  const rss = parseFeedXml(RSS);
  assert.deepEqual(rss.map(({ title, url, summary, publishedAt }) => ({ title, url, summary, publishedAt })), [
    { title: 'CDATA title', url: 'https://rss.example.com/1', summary: 'Body & text', publishedAt: '2026-11-20' },
  ]);
  const json = parseFeedJson(JSON.stringify([{ title: 'T', url: 'https://j.example.com/1' }, { nope: true }]), 'local.json');
  assert.deepEqual(json, [{ title: 'T', url: 'https://j.example.com/1', summary: '', publishedAt: undefined, source: 'local.json' }]);
  assert.throws(() => parseFeedJson('{}', 'x'), CandidateError);
});

test('arXiv URL is built only from the explicit query', () => {
  const url = new URL(buildArxivUrl('all:"mixed-signal" AND all:verification', 5));
  assert.equal(url.origin + url.pathname, 'https://export.arxiv.org/api/query');
  assert.equal(url.searchParams.get('search_query'), 'all:"mixed-signal" AND all:verification');
  assert.equal(url.searchParams.get('max_results'), '5');
});

test('output guard accepts only paths inside .research/', () => {
  const root = makeRoot();
  try {
    const ok = resolveResearchOutput(root, '.research/candidates-2026-11-28.md');
    assert.equal(ok, path.join(root, '.research/candidates-2026-11-28.md'));
    for (const bad of [
      'src/data/candidates.md',
      '.research/../src/data/events/x.json',
      '../escape.md',
      '.research',
      '.research/../.research-evil/x.md',
      path.join(os.tmpdir(), 'abs.md'),
    ]) {
      assert.throws(() => resolveResearchOutput(root, bad), CandidateError, bad);
    }
    // A symlinked .research pointing out of the repo is rejected.
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), 'candidates-outside-'));
    try {
      fs.symlinkSync(outside, path.join(root, '.research'));
      assert.throws(() => resolveResearchOutput(root, '.research/x.md'), /symlink/);
    } finally { fs.rmSync(outside, { recursive: true, force: true }); }
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('--write with an outside path fails before reading inputs or writing', withRoot(async (root) => {
  const feed = writeJson(root, 'feed.json', [{ title: 'T', url: 'https://j.example.com/1' }]);
  for (const out of ['src/data/leak.md', '.research/../src/data/leak.md', '../leak.md']) {
    await assert.rejects(
      runCandidates([`--feed=${feed}`, '--write', `--out=${out}`], { root, now: NOW, stdout: sink() }),
      CandidateError,
    );
  }
  assert.equal(fs.existsSync(path.join(root, 'src/data/leak.md')), false);
  assert.equal(fs.existsSync(path.join(root, '.research')), false);
  // Missing feed file is not reached because the guard runs first.
  await assert.rejects(
    runCandidates(['--feed=missing.json', '--write', '--out=src/x.md'], { root, now: NOW, stdout: sink() }),
    /Refusing to write outside/,
  );
}));

test('CLI process exits non-zero for traversal and creates nothing', withRoot(async (root) => {
  const feed = writeJson(root, 'feed.json', [{ title: 'T', url: 'https://j.example.com/1' }]);
  const run = spawnSync(process.execPath, [path.join(repoRoot, 'tools/candidates.mjs'), `--feed=${path.join(root, feed)}`, '--write', '--out=../../traversal-test.md'], { encoding: 'utf8', cwd: root });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /Refusing to write outside \.research\//);
  assert.equal(fs.existsSync(path.join(repoRoot, '.research/traversal-test.md')), false);
  assert.equal(fs.existsSync(path.join(root, '.research')), false);
}));

test('dry run is the default and writes no file; --write creates the dated file', withRoot(async (root) => {
  const feed = writeJson(root, 'feed.json', [{ title: 'Fresh lead', url: 'https://j.example.com/1', publishedAt: '2026-11-01' }]);
  const dry = sink();
  const result = await runCandidates([`--feed=${feed}`], { root, now: NOW, stdout: dry });
  assert.equal(result.outputPath, null);
  assert.match(dry.text, /# Candidate triage 2026-11-28/);
  assert.match(dry.text, /- \[ \] \[Fresh lead\]\(https:\/\/j\.example\.com\/1\)/);
  assert.equal(fs.existsSync(path.join(root, '.research')), false);

  const explicitDry = sink();
  await runCandidates([`--feed=${feed}`, '--dry-run'], { root, now: NOW, stdout: explicitDry });
  assert.equal(fs.existsSync(path.join(root, '.research')), false);

  const out = sink();
  await runCandidates([`--feed=${feed}`, '--write'], { root, now: NOW, stdout: out });
  const file = path.join(root, '.research/candidates-2026-11-28.md');
  assert.equal(fs.readFileSync(file, 'utf8'), dry.text);
  assert.match(out.text, /Wrote \.research\/candidates-2026-11-28\.md/);
  assert.deepEqual(fs.readdirSync(path.join(root, '.research')), ['candidates-2026-11-28.md']);
  // Golden data is untouched.
  assert.deepEqual(fs.readdirSync(path.join(root, 'src/data/events')), [`${EVENT.id}.json`]);
}));

test('URLs already cited by an Event are excluded after normalization', withRoot(async (root) => {
  const feed = writeJson(root, 'feed.json', [
    { title: 'Same job, tracking noise', url: 'HTTPS://Careers.Example.com/jobs/rnm-verification/?utm_source=feed&utm_medium=rss' },
    { title: 'Other', url: 'https://other.example.com/x' },
    { title: 'Other again', url: 'https://other.example.com/x/?utm_campaign=2' },
    { title: 'Broken', url: 'javascript:alert(1)' },
  ]);
  const { result, report } = await runCandidates([`--feed=${feed}`], { root, now: NOW, stdout: sink() });
  assert.deepEqual(result.candidates.map((c) => c.title), ['Other']);
  assert.equal(result.excludedCited.length, 1);
  assert.equal(result.excludedCited[0].citedBy, EVENT.id);
  assert.equal(result.excludedInput.length, 1);
  assert.equal(result.invalid.length, 1);
  assert.match(report, /Items read: 4/);
  assert.match(report, /URL already cited in Golden: 1/);
  assert.match(report, /Candidates: 1 \(possible duplicates: 0\)/);
}));

test('high-similarity candidates are flagged, and company mentions are hints only', withRoot(async (root) => {
  const feed = writeJson(root, 'feed.json', [
    {
      title: 'Acme lists power-IC verification roles covering startup checks and RNM models',
      url: 'https://blog.example.com/acme-roles',
      summary: 'Postings describe AMS testbenches, Verilog-AMS RNM wreal models and brownout, POR and UVLO checks over corners.',
    },
    { title: 'Cadence announces a quantum bakery', url: 'https://blog.example.com/bakery', summary: 'Unrelated.' },
  ]);
  const { result, report } = await runCandidates([`--feed=${feed}`], { root, now: NOW, stdout: sink() });
  const [dup, other] = result.candidates;
  assert.equal(dup.possibleDuplicateOf.id, EVENT.id);
  assert.ok(dup.possibleDuplicateOf.similarity >= 0.4);
  assert.deepEqual(dup.mentionedCompanies, ['acme']);
  assert.equal(other.possibleDuplicateOf, null);
  assert.deepEqual(other.mentionedCompanies, ['cadence']);
  assert.match(report, /Possible duplicate of event `acme-2026-09-rnm-verification`/);
  assert.match(report, /Mentioned companies \(hint only\): cadence/);
  assert.match(report, /possible duplicates: 1/);
  assert.equal(fs.readFileSync(path.join(root, 'src/data/companies/acme.json'), 'utf8').includes('mentioned'), false);
}));

test('local Atom file, local RSS file and injected fetch run fully offline', withRoot(async (root) => {
  fs.writeFileSync(path.join(root, 'atom.xml'), ATOM);
  fs.writeFileSync(path.join(root, 'rss.xml'), RSS);
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(String(url));
    const body = String(url).startsWith('https://export.arxiv.org/')
      ? `<feed xmlns="http://www.w3.org/2005/Atom"><title>arXiv Query</title><entry><id>http://arxiv.org/abs/2611.00001v1</id><title>AMS surrogate verification</title><link href="http://arxiv.org/abs/2611.00001v1" rel="alternate" type="text/html"/><link title="pdf" href="http://arxiv.org/pdf/2611.00001v1" rel="related" type="application/pdf"/><published>2026-11-25T00:00:00Z</published><summary>Paper.</summary></entry></feed>`
      : ATOM.replace('news.example.com/a', 'remote.example.com/a');
    return { ok: true, status: 200, text: async () => body };
  };
  const { result } = await runCandidates(
    ['--feed=atom.xml', '--feed=rss.xml', '--feed=https://remote.example.com/feed.xml', '--arxiv-query=all:ams', '--arxiv-max=3'],
    { root, now: NOW, stdout: sink(), fetchImpl },
  );
  assert.equal(calls.length, 2);
  assert.ok(calls[1].startsWith('https://export.arxiv.org/api/query?') && calls[1].includes('max_results=3'));
  const urls = result.candidates.map((c) => c.url);
  assert.ok(urls.includes('https://news.example.com/a?utm_source=x'));
  assert.ok(urls.includes('https://remote.example.com/a?utm_source=x'));
  assert.ok(urls.includes('https://rss.example.com/1'));
  assert.ok(urls.includes('http://arxiv.org/abs/2611.00001v1'));
  assert.equal(result.candidates.find((c) => c.title.startsWith('AMS surrogate')).source, 'arXiv Query');
}));

test('network use requires an explicit URL/query and failures surface', withRoot(async (root) => {
  const feed = writeJson(root, 'feed.json', []);
  const forbidden = async () => { throw new Error('network must not be used'); };
  await runCandidates([`--feed=${feed}`], { root, now: NOW, stdout: sink(), fetchImpl: forbidden });
  await assert.rejects(runCandidates([], { root, now: NOW, stdout: sink() }), /No input/);
  await assert.rejects(runCandidates(['--feed=https://x.example.com/f'], { root, now: NOW, stdout: sink(), fetchImpl: async () => ({ ok: false, status: 503, text: async () => '' }) }), /HTTP 503/);
  await assert.rejects(runCandidates(['--feed=ftp://x.example.com/f'], { root, now: NOW, stdout: sink() }), /Unsupported feed scheme/);
  await assert.rejects(runCandidates([`--feed=${feed}`, '--write', '--dry-run'], { root, now: NOW, stdout: sink() }), /mutually exclusive/);
  await assert.rejects(runCandidates([`--feed=${feed}`, '--out=.research/x.md'], { root, now: NOW, stdout: sink() }), /requires --write/);
}));

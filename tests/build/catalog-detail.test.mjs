import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { auditCatalogDetailHtml, auditCatalogDetails } from '../../tools/lib/catalog-detail-audit.mjs';

function sampleRecord({ runtimeAi = true, assisted = true } = {}) {
  return {
    domain: 'analog',
    slug: 'sample-tool',
    data: {
      name: 'Sample Tool',
      aliases: ['ST'],
      description: 'Sample analog design & simulation utility.',
      scope: {
        design: { ai: runtimeAi },
        simulation: { ai: false },
        ...(assisted ? { aiDevelopment: 'assisted' } : {}),
      },
      ...(assisted ? {
        developmentEvidence: {
          summary: 'Credited AI assistance implemented the CLI parser & netlist writer.',
          sources: ['dev'],
          reviewedAt: '2026-11-20',
        },
      } : {}),
      access: 'Public Apache-2.0 source; requires a SPICE solver & Python 3.11+.',
      addedAt: '2026-11-01',
      reviewedAt: '2026-11-25',
      sources: [
        { id: 'code', title: 'Canonical repository', url: 'https://github.com/org/sample-tool', purpose: 'code' },
        { id: 'docs', title: 'Reference guide & CLI', url: 'https://example.edu/docs?a=1&b=2', purpose: 'official' },
        ...(assisted ? [{ id: 'dev', title: 'Credited commit', url: 'https://github.com/org/sample-tool/commit/abc123' }] : []),
      ],
    },
    body: '### Implementation\n\nImplemented in Python [Canonical repository](#source-code) · [Reference guide](#source-docs).\n',
  };
}

function renderHtml(record, { origin = 'https://example.com', siteBase = '/', runtimeAi = true, assisted = true } = {}) {
  const { domain, slug, data } = record;
  const canonical = `${origin}${siteBase}${domain}/${slug}/`;
  const sourcesHtml = data.sources.map((s) => `<li id="source-${s.id}"><a href="${s.url.replaceAll('&', '&amp;')}">${s.title.replaceAll('&', '&amp;')}</a></li>`).join('');
  return `<!doctype html><html lang="en"><head>
    <link rel="canonical" href="${canonical}">
    <title>${data.name}</title>
  </head><body><main><article class="document-page">
    <header>
      <nav aria-label="Breadcrumb"><a href="${siteBase}${domain}/">← All Analog projects</a></nav>
      <h1>${data.name}</h1>
    </header>
    <dl>
      <div><dt>Scope</dt><dd>${runtimeAi ? '<p data-runtime-ai-note>Runtime AI in Design.</p>' : ''}</dd></div>
      <div><dt>Access</dt><dd>${data.access.replaceAll('&', '&amp;')}</dd></div>
    </dl>
    ${assisted ? `<section aria-labelledby="development-provenance-heading"><h2 id="development-provenance-heading">Development provenance</h2><p>${data.developmentEvidence.summary.replaceAll('&', '&amp;')}</p></section>` : ''}
    <section aria-labelledby="notes-heading"><h2 id="notes-heading">Review notes</h2>
      <h3 id="implementation">Implementation</h3>
      <p>Implemented in Python <a href="#source-code">Canonical repository</a> · <a href="#source-docs">Reference guide</a>.</p>
    </section>
    <section aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
      <ol>${sourcesHtml}</ol>
    </section>
  </article></main></body></html>`;
}

for (const siteBase of ['/', '/ams-signals/', '/a+b/']) {
  test(`catalog detail audit accepts valid rendered HTML at ${siteBase}`, () => {
    const record = sampleRecord();
    const html = renderHtml(record, { siteBase });
    const result = auditCatalogDetailHtml(html, { ...record, origin: 'https://example.com', siteBase });
    assert.deepEqual(result.errors, []);
    assert.equal(result.sourceAnchors, 2);
    assert.equal(result.sources, 3);
  });
}

test('catalog detail audit accepts a conventional project without runtime AI or development provenance', () => {
  const record = sampleRecord({ runtimeAi: false, assisted: false });
  const html = renderHtml(record, { runtimeAi: false, assisted: false });
  const result = auditCatalogDetailHtml(html, { ...record, origin: 'https://example.com', siteBase: '/' });
  assert.deepEqual(result.errors, []);
});

test('catalog detail audit catches unresolved and dropped #source-* anchors', () => {
  const record = sampleRecord();
  const missingTarget = renderHtml(record).replace('id="source-docs"', 'id="other-docs"');
  const res1 = auditCatalogDetailHtml(missingTarget, { ...record, origin: 'https://example.com', siteBase: '/' });
  assert(res1.errors.some((e) => e.includes('missing source anchor target id="source-docs"')));
  assert(res1.errors.some((e) => e.includes('unresolved in-page source anchor #source-docs')));

  const droppedAnchor = renderHtml(record).replace('<a href="#source-docs">Reference guide</a>', 'Reference guide');
  const res2 = auditCatalogDetailHtml(droppedAnchor, { ...record, origin: 'https://example.com', siteBase: '/' });
  assert(res2.errors.some((e) => e.includes('fewer than 2 in Markdown body')));
});

test('catalog detail audit catches heading hierarchy violations and duplicate IDs', () => {
  const record = sampleRecord();
  const skippedLevel = renderHtml(record)
    .replace(/<h2[^>]*>.*?<\/h2>/g, '');
  const res1 = auditCatalogDetailHtml(skippedLevel, { ...record, origin: 'https://example.com', siteBase: '/' });
  assert(res1.errors.some((e) => e.includes('skipped heading level from <h1> to <h3>')));

  const extraH1 = renderHtml(record).replace('<h2 id="notes-heading">', '<h1 id="notes-heading">');
  const res2 = auditCatalogDetailHtml(extraH1, { ...record, origin: 'https://example.com', siteBase: '/' });
  assert(res2.errors.some((e) => e.includes('expected exactly 1 <h1>')));

  const duplicateId = renderHtml(record).replace('<h3 id="implementation">', '<h3 id="source-code">');
  const res3 = auditCatalogDetailHtml(duplicateId, { ...record, origin: 'https://example.com', siteBase: '/' });
  assert(res3.errors.some((e) => e.includes('duplicate id "source-code"')));
});

test('catalog detail audit catches missing canonical, back link, access, sources and runtime AI mismatches', () => {
  const record = sampleRecord();
  const broken = renderHtml(record)
    .replace('https://example.com/analog/sample-tool/', 'https://example.com/analog/')
    .replace('href="/analog/"', 'href="/digital/"')
    .replace(record.data.access.replaceAll('&', '&amp;'), 'Omitted')
    .replace('Runtime AI in Design.', 'No note here');
  const res = auditCatalogDetailHtml(broken, { ...record, origin: 'https://example.com', siteBase: '/' });
  assert(res.errors.some((e) => e.includes('canonical is')));
  assert(res.errors.some((e) => e.includes('missing catalog index link /analog/')));
  assert(res.errors.some((e) => e.includes('missing access text')));
  assert(res.errors.some((e) => e.includes('missing factual runtime AI note')));

  const conventional = sampleRecord({ runtimeAi: false, assisted: false });
  const strayRuntimeAi = renderHtml(conventional, { runtimeAi: true, assisted: false });
  const res2 = auditCatalogDetailHtml(strayRuntimeAi, { ...conventional, origin: 'https://example.com', siteBase: '/' });
  assert(res2.errors.some((e) => e.includes('unexpected runtime AI note')));
});

test('auditCatalogDetails reads catalog Markdown sources and reports missing built detail pages', async (t) => {
  const projectRoot = await mkdtemp(path.join(tmpdir(), 'ams-signals-catalog-detail-test-'));
  t.after(() => rm(projectRoot, { recursive: true, force: true }));
  const outputRoot = path.join(projectRoot, 'dist');
  const record = sampleRecord({ runtimeAi: false, assisted: false });
  await mkdir(path.join(projectRoot, 'src/content/analog'), { recursive: true });
  await writeFile(
    path.join(projectRoot, 'src/content/analog/sample-tool.md'),
    `---\nname: "Sample Tool"\ndescription: "Sample analog design & simulation utility."\nscope:\n  design:\n    ai: false\n  simulation:\n    ai: false\naccess: "Public Apache-2.0 source; requires a SPICE solver & Python 3.11+."\naddedAt: "2026-11-01"\nreviewedAt: "2026-11-25"\nsources:\n  - id: "code"\n    title: "Canonical repository"\n    url: "https://github.com/org/sample-tool"\n    purpose: "code"\n  - id: "docs"\n    title: "Reference guide & CLI"\n    url: "https://example.edu/docs?a=1&b=2"\n    purpose: "official"\n---\n\n${record.body}`,
  );

  const missing = await auditCatalogDetails({ projectRoot, outputRoot, origin: 'https://example.com', siteBase: '/' });
  assert(missing.errors.some((e) => e.includes('analog/sample-tool: missing built detail page')));

  await mkdir(path.join(outputRoot, 'analog/sample-tool'), { recursive: true });
  await writeFile(
    path.join(outputRoot, 'analog/sample-tool/index.html'),
    renderHtml(record, { runtimeAi: false, assisted: false }),
  );
  const ok = await auditCatalogDetails({ projectRoot, outputRoot, origin: 'https://example.com', siteBase: '/' });
  assert.deepEqual(ok.errors, []);
  assert.equal(ok.stats.pages, 1);
  assert.equal(ok.stats.sourceAnchors, 2);
});

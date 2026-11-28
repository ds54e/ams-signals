// Deterministic Node audit for generated per-project catalog detail pages.
// Audits every /<domain>/<slug>/ page in dist/: #source-* anchor resolution,
// canonical URL, heading hierarchy (single H1, no skipped levels), unique IDs,
// access text, rendered sources, development provenance and runtime AI notes.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { exists } from './built-site.mjs';
import { readCatalogProjects } from './catalog-input.mjs';
import { scopeStageLabels as analogStages } from '../../src/lib/analog/catalog.ts';
import { scopeStageLabels as digitalStages } from '../../src/lib/digital/catalog.ts';
import { scopeStageLabels as labStages } from '../../src/lib/lab/catalog.ts';

const STAGE_LABELS = {
  analog: analogStages,
  digital: digitalStages,
  lab: labStages,
};

const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
};

export function decodeHtml(value) {
  return value.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (match, entity) => {
    if (entity.startsWith('#x') || entity.startsWith('#X')) {
      const code = Number.parseInt(entity.slice(2), 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    if (entity.startsWith('#')) {
      const code = Number.parseInt(entity.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

function normalizeText(value) {
  return decodeHtml(value).replace(/\s+/g, ' ').trim();
}

function stripTags(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
}

function allIds(html) {
  const counts = new Map();
  for (const match of html.matchAll(/\bid\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
    const id = decodeHtml(match[1] ?? match[2] ?? '');
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return counts;
}

function allAnchorHrefs(html) {
  return [...html.matchAll(/<a\b[^>]*?\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi)]
    .map((match) => decodeHtml(match[1] ?? match[2] ?? ''));
}

function headingLevels(html) {
  return [...html.matchAll(/<h([1-6])\b[^>]*>/gi)].map((match) => Number(match[1]));
}

/**
 * Audits one rendered catalog detail HTML document against its source record.
 */
export function auditCatalogDetailHtml(html, {
  domain,
  slug,
  data,
  body = '',
  origin,
  siteBase,
  stageLabels = STAGE_LABELS[domain] ?? {},
}) {
  const errors = [];
  const label = `${domain}/${slug}`;
  const expectedCanonical = `${origin}${siteBase}${domain}/${slug}/`;
  const expectedBackHref = `${siteBase}${domain}/`;

  // 1. Canonical URL
  const canonicals = [...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]*)"/gi)]
    .map((match) => decodeHtml(match[1]));
  if (canonicals.length !== 1 || canonicals[0] !== expectedCanonical) {
    errors.push(`${label}: canonical is ${JSON.stringify(canonicals)}, expected [${JSON.stringify(expectedCanonical)}]`);
  }

  // 2. Back link to domain catalog index
  const hrefs = allAnchorHrefs(html);
  if (!hrefs.includes(expectedBackHref)) {
    errors.push(`${label}: missing catalog index link ${expectedBackHref}`);
  }

  // 3. Heading hierarchy: exactly one H1, starts with H1, no skipped levels
  const levels = headingLevels(html);
  const h1Count = levels.filter((level) => level === 1).length;
  if (h1Count !== 1) {
    errors.push(`${label}: expected exactly 1 <h1>, found ${h1Count}`);
  }
  if (levels.length === 0 || levels[0] !== 1) {
    errors.push(`${label}: heading outline must begin with <h1>, found [${levels.join(', ')}]`);
  }
  for (let index = 1; index < levels.length; index++) {
    if (levels[index] > levels[index - 1] + 1) {
      errors.push(`${label}: skipped heading level from <h${levels[index - 1]}> to <h${levels[index]}>`);
      break;
    }
  }

  // 4. Unique IDs
  const ids = allIds(html);
  for (const [id, count] of ids) {
    if (count > 1) errors.push(`${label}: duplicate id ${JSON.stringify(id)} (${count} occurrences)`);
  }

  // 5. All declared sources rendered with id="source-<id>" and their href
  const declaredSourceIds = new Set();
  const hrefSet = new Set(hrefs);
  for (const source of data.sources ?? []) {
    declaredSourceIds.add(source.id);
    const targetId = `source-${source.id}`;
    if (!ids.has(targetId)) {
      errors.push(`${label}: missing source anchor target id="${targetId}"`);
    }
    if (!hrefSet.has(source.url)) {
      errors.push(`${label}: missing source link ${source.url}`);
    }
  }

  // 6. All in-page #source-* anchors resolve to an existing id="source-*" and declared source
  const sourceAnchors = hrefs.filter((href) => href.startsWith('#source-'));
  for (const href of sourceAnchors) {
    const targetId = href.slice(1);
    const sourceId = targetId.slice('source-'.length);
    if (!ids.has(targetId)) {
      errors.push(`${label}: unresolved in-page source anchor ${href}`);
    }
    if (!declaredSourceIds.has(sourceId)) {
      errors.push(`${label}: in-page anchor ${href} is not in frontmatter sources`);
    }
  }
  const markdownSourceAnchors = [...body.matchAll(/\]\(#source-([^)]+)\)/g)].length;
  if (sourceAnchors.length < markdownSourceAnchors) {
    errors.push(`${label}: rendered ${sourceAnchors.length} #source-* anchor(s), fewer than ${markdownSourceAnchors} in Markdown body`);
  }

  // 7. Rendered text contains access, source titles, developmentEvidence, and runtime AI note when applicable
  const plainText = normalizeText(stripTags(html));
  const accessText = normalizeText(data.access ?? '');
  if (accessText && !plainText.includes(accessText)) {
    errors.push(`${label}: rendered page is missing access text`);
  }
  for (const source of data.sources ?? []) {
    const titleText = normalizeText(source.title ?? '');
    if (titleText && !plainText.includes(titleText)) {
      errors.push(`${label}: rendered page is missing source title ${JSON.stringify(source.title)}`);
    }
  }
  if (data.developmentEvidence) {
    const summaryText = normalizeText(data.developmentEvidence.summary ?? '');
    if (summaryText && !plainText.includes(summaryText)) {
      errors.push(`${label}: rendered page is missing developmentEvidence summary`);
    }
  }
  const runtimeAiLabels = Object.entries(stageLabels)
    .filter(([stageId]) => data.scope?.[stageId]?.ai === true)
    .map(([, stageLabel]) => stageLabel);
  const hasRuntimeAiNote = /\bdata-runtime-ai-note\b/i.test(html);
  if (runtimeAiLabels.length > 0) {
    const expectedNote = `Runtime AI in ${runtimeAiLabels.join(', ')}.`;
    if (!hasRuntimeAiNote || !plainText.includes(expectedNote)) {
      errors.push(`${label}: missing factual runtime AI note ${JSON.stringify(expectedNote)}`);
    }
  } else if (hasRuntimeAiNote) {
    errors.push(`${label}: unexpected runtime AI note on a project with no ai:true stage`);
  }

  return {
    errors,
    sourceAnchors: sourceAnchors.length,
    sources: (data.sources ?? []).length,
  };
}

/**
 * Audits all generated catalog detail pages across analog, digital and lab.
 */
export async function auditCatalogDetails({ projectRoot, outputRoot, origin, siteBase }) {
  const errors = [];
  let pages = 0;
  let sourceAnchors = 0;
  let sources = 0;

  for (const domain of ['analog', 'digital', 'lab']) {
    const contentDir = path.join(projectRoot, 'src/content', domain);
    if (!(await exists(contentDir))) continue;
    const projects = await readCatalogProjects(pathToFileURL(`${contentDir}${path.sep}`), {
      recursive: domain === 'analog',
    });
    for (const project of projects) {
      const file = path.join(outputRoot, domain, project.id, 'index.html');
      if (!(await exists(file))) {
        errors.push(`${domain}/${project.id}: missing built detail page ${file}`);
        continue;
      }
      const html = await readFile(file, 'utf8');
      const result = auditCatalogDetailHtml(html, {
        domain,
        slug: project.id,
        data: project.data,
        body: project.body,
        origin,
        siteBase,
      });
      pages += 1;
      sourceAnchors += result.sourceAnchors;
      sources += result.sources;
      errors.push(...result.errors);
    }
  }

  return {
    errors,
    stats: { pages, sourceAnchors, sources },
  };
}

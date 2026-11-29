// Deterministic zero-dependency documentation integrity check for docs-only CI and local edits.
// Verifies Markdown local links, heading anchors, conflict markers and trailing whitespace
// across non-catalog documentation and agent guidance files.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { docsOnly } from './ci-impact.mjs';

const projectRoot = process.cwd();

function githubSlug(heading, counts) {
  const base = heading
    .trim()
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-');
  const seen = counts.get(base) ?? 0;
  counts.set(base, seen + 1);
  return seen === 0 ? base : `${base}-${seen}`;
}

export function extractAnchors(markdown) {
  const anchors = new Set();
  const counts = new Map();
  let inFence = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*(?:```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/);
    if (match) anchors.add(githubSlug(match[1], counts));
  }
  return anchors;
}

export function extractLocalLinks(markdown) {
  const links = [];
  let inFence = false;
  for (const [index, line] of markdown.split(/\r?\n/).entries()) {
    if (/^\s*(?:```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const stripped = line.replace(/`[^`]*`/g, '');
    for (const match of stripped.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const target = match[1];
      if (/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(target)) continue;
      links.push({ line: index + 1, target });
    }
  }
  return links;
}

export function auditDocs(root = projectRoot, files = null) {
  const docFiles = files ?? execFileSync('git', ['ls-files', '-z', '*.md'], { cwd: root, encoding: 'utf8' })
    .split('\0')
    .filter((file) => file && docsOnly([file]))
    .sort();
  const errors = [];
  const anchorCache = new Map();
  const anchorsFor = (absPath) => {
    if (!anchorCache.has(absPath)) anchorCache.set(absPath, extractAnchors(readFileSync(absPath, 'utf8')));
    return anchorCache.get(absPath);
  };

  for (const rel of docFiles) {
    const abs = path.join(root, rel);
    const content = readFileSync(abs, 'utf8');
    if (content.trim().length === 0) {
      errors.push(`${rel}: empty documentation file`);
      continue;
    }
    for (const [idx, line] of content.split(/\r?\n/).entries()) {
      if (/^(?:<{7}|={7}|>{7})(?:\s|$)/.test(line)) {
        errors.push(`${rel}:${idx + 1}: unresolved merge conflict marker`);
      }
      if (/[ \t]+$/.test(line) && !line.endsWith('  ')) {
        errors.push(`${rel}:${idx + 1}: trailing whitespace`);
      }
    }
    for (const { line, target } of extractLocalLinks(content)) {
      const [rawPath, rawAnchor] = target.split('#');
      const targetPath = rawPath ? path.resolve(path.dirname(abs), decodeURIComponent(rawPath)) : abs;
      if (!existsSync(targetPath)) {
        errors.push(`${rel}:${line}: broken local link "${target}"`);
        continue;
      }
      if (rawAnchor && statSync(targetPath).isFile() && targetPath.endsWith('.md')) {
        const anchors = anchorsFor(targetPath);
        if (!anchors.has(rawAnchor.toLowerCase())) {
          errors.push(`${rel}:${line}: missing heading anchor "#${rawAnchor}" in "${rawPath || rel}"`);
        }
      }
    }
  }

  return { files: docFiles, errors };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { files, errors } = auditDocs(projectRoot);
  if (errors.length > 0) {
    console.error(`Documentation audit failed with ${errors.length} issue(s):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
  }
  console.log(`Validated ${files.length} documentation file(s): local links, heading anchors and whitespace clean.`);
}

// Shared text search for the Golden viewer (Timeline/Events) and the independent catalogs.
// Pure and dependency-free so the same rules run at build time, in the browser and in Node tests.
//
// Text is NFKC-normalized and lowercased in English. Runs of letters/digits joined by a single
// hyphen or slash form one compound token (`verilog-a`, `systemc-ams`, `gm/id`); every other
// punctuation/symbol is a separator, except a `++`/`#` word suffix (`c++`, `c#`). Compound parts
// of two or more characters are also indexed (`verilog`, `ams`, `gm`, `id`), as are
// slash-separated hyphen compounds (`verilog-a` in `verilog-a/ams`) and the separator-free
// spelling (`veriloga`). A one-character part such as the `a` in `verilog-a` is never indexed on
// its own, so it cannot collide with the article "a" (nor does `C/C++` index a lone `c`).
//
// Query terms use the same tokenizer and all terms must match:
// - a one/two-character term matches a whole token (`ai` never matches inside `maintains`);
// - a longer term matches inside any token (`spice` finds `hspice`, `ngspice`, `ltspice`);
// - a compound term matches a compound containing its parts in order, or its exact joined
//   spelling. Inner parts and one/two-character outer parts match whole parts; a longer first
//   part may end a part and a longer last part may begin one, mirroring substring matching
//   (`verilog-ams` finds `SystemVerilog-AMS`, `s-parameter` finds `S-parameters`, while
//   `verilog-a` never finds `Verilog-AMS`). When every part has two or more characters, the
//   parts may also be consecutive words of one field (`systemc-ams` finds `SystemC AMS`).

// A word may keep a `++` or `#` suffix so `C++` and `C#` stay distinct, indexable terms.
const WORD = '[\\p{L}\\p{M}\\p{N}]+(?:\\+\\+|#)?';
const HYPHENS = /[\u2010\u2011]/gu;
const PRIMARY_TOKEN = new RegExp(`${WORD}(?:[-/]${WORD})*`, 'gu');
const COMPOUND_SEPARATOR = /[-/]/;

export interface SearchIndex {
  /** Every indexed token: primary tokens, compound parts, slash parts and joined spellings. */
  readonly tokens: ReadonlySet<string>;
  /** The parts of each compound token, in order. */
  readonly compounds: readonly (readonly string[])[];
  /** The primary tokens of each indexed value, in order; phrases never cross values. */
  readonly sequences: readonly (readonly string[])[];
}

export interface SearchField {
  readonly value: string;
}

/** NFKC, English lowercase and unified hyphen characters; separators are resolved by tokenizing. */
const fold = (value: unknown) => String(value ?? '')
  .normalize('NFKC')
  .toLocaleLowerCase('en')
  .replace(HYPHENS, '-');

const primaryTokens = (folded: string) => folded.match(PRIMARY_TOKEN) ?? [];

const isCompound = (token: string) => COMPOUND_SEPARATOR.test(token);

const compoundParts = (token: string) => token.split(COMPOUND_SEPARATOR);

/**
 * Canonical searchable text: the primary tokens joined by single spaces. Compounds keep their
 * separator; all other punctuation, symbols and whitespace collapse. Tokenizing it again yields
 * the same tokens.
 */
export function normalizeSearchText(value: unknown): string {
  return primaryTokens(fold(value)).join(' ');
}

/** Query terms in input order, without duplicates. */
export function searchTerms(query: unknown): string[] {
  return [...new Set(primaryTokens(fold(query)))];
}

const addCompound = (tokens: Set<string>, compounds: string[][], token: string) => {
  const parts = compoundParts(token);
  compounds.push(parts);
  tokens.add(parts.join(''));
  for (const part of parts) {
    if (part.length >= 2) tokens.add(part);
  }
  if (token.includes('/')) {
    for (const piece of token.split('/')) {
      if (isCompound(piece)) {
        tokens.add(piece);
        tokens.add(compoundParts(piece).join(''));
      }
    }
  }
};

/** Index one value, or several values (such as separate fields) that phrases must not cross. */
export function createSearchIndex(value: unknown): SearchIndex {
  const tokens = new Set<string>();
  const compounds: string[][] = [];
  const sequences: string[][] = [];
  for (const item of Array.isArray(value) ? value : [value]) {
    const sequence = primaryTokens(fold(item));
    sequences.push(sequence);
    for (const token of sequence) {
      tokens.add(token);
      if (isCompound(token)) addCompound(tokens, compounds, token);
    }
  }
  return { tokens, compounds, sequences };
}

const partMatches = (candidate: string, part: string, first: boolean, last: boolean) => {
  if (part.length >= 3 && (first || last)) {
    return (first && candidate.endsWith(part)) || (last && candidate.startsWith(part));
  }
  return candidate === part;
};

const runAt = (candidates: readonly string[], start: number, parts: readonly string[]) => (
  start + parts.length <= candidates.length
  && parts.every((part, offset) => partMatches(
    candidates[start + offset],
    part,
    offset === 0,
    offset === parts.length - 1,
  ))
);

const containsRun = (candidates: readonly string[], parts: readonly string[]) => {
  for (let start = 0; start + parts.length <= candidates.length; start += 1) {
    if (runAt(candidates, start, parts)) return true;
  }
  return false;
};

/** Consecutive words may stand in for a compound only when no part is a single character. */
const allowsPhrase = (parts: readonly string[]) => parts.every((part) => part.length >= 2);

/** Whether one normalized query term (from `searchTerms`) matches an index. */
export function searchIndexHasTerm(index: SearchIndex, term: string): boolean {
  if (isCompound(term)) {
    const parts = compoundParts(term);
    return index.tokens.has(parts.join(''))
      || index.compounds.some((compound) => containsRun(compound, parts))
      || (allowsPhrase(parts) && index.sequences.some((sequence) => containsRun(sequence, parts)));
  }
  if (term.length <= 2) return index.tokens.has(term);
  for (const token of index.tokens) {
    if (token.includes(term)) return true;
  }
  return false;
}

/** Whether every term matches; an empty term list matches everything. */
export function searchIndexMatches(index: SearchIndex, terms: readonly string[]): boolean {
  return terms.every((term) => searchIndexHasTerm(index, term));
}

/** Convenience for one-off checks: tokenizes both sides with the shared rules. */
export function matchesSearch(value: unknown, query: unknown): boolean {
  return searchIndexMatches(createSearchIndex(value), searchTerms(query));
}

/** Fields in which at least one term matches, in their original order. */
export function matchingSearchFields<T extends SearchField>(fields: readonly T[], terms: readonly string[]): T[] {
  if (!terms.length) return [];
  return fields.filter((field) => {
    const index = createSearchIndex(field.value);
    return terms.some((term) => searchIndexHasTerm(index, term));
  });
}

/** Offset in the folded text where the first match of any term begins, or -1. */
const firstMatchOffset = (folded: string, terms: readonly string[]) => {
  const matches = [...folded.matchAll(PRIMARY_TOKEN)];
  const sequence = matches.map((match) => match[0]);
  for (const [position, match] of matches.entries()) {
    const token = match[0];
    const index = createSearchIndex(token);
    for (const term of terms) {
      const parts = compoundParts(term);
      const phrase = isCompound(term) && allowsPhrase(parts) && runAt(sequence, position, parts);
      if (!phrase && !searchIndexHasTerm(index, term)) continue;
      const inner = !isCompound(term) && term.length > 2 ? token.indexOf(term) : -1;
      return (match.index ?? 0) + Math.max(inner, 0);
    }
  }
  return -1;
};

export interface SnippetOptions {
  /** Values up to this length are returned whole. */
  maxLength?: number;
  /** Characters kept before the match. */
  lead?: number;
  /** Length of the excerpt window. */
  window?: number;
}

/**
 * Whitespace-collapsed excerpt of `value` around the first match, using the same matching rule
 * as filtering. Short values, and values without a match, are returned whole, never empty.
 */
export function searchSnippet(
  value: unknown,
  terms: readonly string[],
  { maxLength = 170, lead = 62, window = 154 }: SnippetOptions = {},
): string {
  const clean = String(value ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const folded = fold(clean);
  const offset = firstMatchOffset(folded, terms);
  if (offset < 0) return clean;
  // NFKC can change lengths; map proportionally back onto the displayed text.
  const center = folded.length === clean.length
    ? offset
    : Math.round(clean.length * (offset / Math.max(folded.length, 1)));
  const start = Math.max(center - lead, 0);
  const end = Math.min(start + window, clean.length);
  return `${start > 0 ? '…' : ''}${clean.slice(start, end).trim()}${end < clean.length ? '…' : ''}`;
}

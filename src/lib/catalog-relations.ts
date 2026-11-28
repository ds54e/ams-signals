import type { CatalogDomain } from './catalog-domains.ts';
import { catalogDomains } from './catalog-domains.ts';

/**
 * Source-grounded, one-way links from a catalog project to a canonical Golden Company.
 * A relation records only what the project's own sources state about its organization. It never
 * links to an Event and never implies adoption, causation or internal capability, and an absent
 * relation does not mean "unrelated".
 */
export const relationKinds = ['developed-by', 'maintained-by', 'organization-named-in-source'] as const;
export type RelationKind = typeof relationKinds[number];

export const relationKindLabels: Record<RelationKind, string> = {
  'developed-by': 'Developed by',
  'maintained-by': 'Maintained by',
  'organization-named-in-source': 'Organization named in source',
};

export const relationDisclaimer = "This link records what the project's sources state about its organization. It does not indicate company adoption, Event causation, or internal capability.";
export const maxRelationsPerProject = 5;

export interface CatalogRelation { company: string; kind: RelationKind; source: string }

export interface RelationProject {
  id: string;
  data: { name: string; relations?: readonly CatalogRelation[]; sources: readonly { id: string; title: string }[] };
}

const compareText = (left: string, right: string) => left.localeCompare(right, 'en');

/** Throws when a relation names a Company that is not a canonical Golden Company ID. */
export function validateCatalogRelations(
  domain: string,
  projects: readonly { id: string; data: unknown }[],
  companyIds: Iterable<string>,
): number {
  const known = new Set(companyIds);
  let count = 0;
  for (const project of projects) {
    const relations = (project.data as { relations?: readonly CatalogRelation[] }).relations ?? [];
    for (const relation of relations) {
      if (!known.has(relation.company)) {
        throw new Error(`${domain}/${project.id}: relation names unknown Golden Company ID ${relation.company}`);
      }
      count += 1;
    }
  }
  return count;
}

export interface CompanyCatalogLink {
  id: string;
  name: string;
  kind: RelationKind;
  label: string;
  source: string;
  sourceTitle: string;
}
export interface CompanyCatalogGroup { domain: CatalogDomain; items: CompanyCatalogLink[] }

/**
 * Projects naming one Company, grouped by catalog domain. Items are ordered by project name
 * (then id), never by count or activity, so the list cannot be read as a ranking.
 */
export function companyCatalogLinks(
  companyId: string,
  catalogs: Readonly<Record<CatalogDomain, readonly RelationProject[]>>,
): CompanyCatalogGroup[] {
  return catalogDomains.flatMap((domain) => {
    const items = catalogs[domain].flatMap((project): CompanyCatalogLink[] =>
      (project.data.relations ?? []).filter((relation) => relation.company === companyId).map((relation) => ({
        id: project.id,
        name: project.data.name,
        kind: relation.kind,
        label: relationKindLabels[relation.kind],
        source: relation.source,
        sourceTitle: project.data.sources.find((source) => source.id === relation.source)?.title ?? relation.source,
      })));
    items.sort((left, right) => compareText(left.name, right.name) || compareText(left.id, right.id) || compareText(left.kind, right.kind));
    return items.length ? [{ domain, items }] : [];
  });
}

export interface ProjectRelationView { company: string; companyName: string; kind: RelationKind; label: string; source: string; sourceTitle: string }

/** A project's own relations with Company names, ordered by Company name then kind. */
export function projectRelationViews(
  relations: readonly CatalogRelation[] | undefined,
  companies: readonly { data: { id: string; name: string } }[],
  sources: readonly { id: string; title: string }[],
): ProjectRelationView[] {
  const names = new Map(companies.map(({ data }) => [data.id, data.name]));
  return (relations ?? []).map((relation) => ({
    company: relation.company,
    companyName: names.get(relation.company) ?? relation.company,
    kind: relation.kind,
    label: relationKindLabels[relation.kind],
    source: relation.source,
    sourceTitle: sources.find((source) => source.id === relation.source)?.title ?? relation.source,
  })).sort((left, right) => compareText(left.companyName, right.companyName) || compareText(left.kind, right.kind));
}

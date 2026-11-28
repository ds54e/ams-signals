import { activityBand } from './catalog-activity-band.ts';
import { scopeItems, type DevelopmentEvidence } from './catalog-scope.ts';

type ActivityRecord = Parameters<typeof activityBand>[0];
type Scope<T extends string> = Parameters<typeof scopeItems<T>>[0];

/** Minimal shape of a validated catalog entry that the shared view reads. */
export interface CatalogEntryLike<T extends string = string> {
  id: string;
  data: {
    name: string;
    aliases: readonly string[];
    description: string;
    sources: readonly { id: string; title: string }[];
    scope: Scope<T>;
    developmentEvidence?: DevelopmentEvidence;
  };
}

/** Validated public-activity snapshot (the output of a domain's validateActivity). */
export interface CatalogActivityLike {
  months: readonly string[];
  projects: Readonly<Record<string, ActivityRecord & { kind: string }>>;
}

/**
 * Render-only projection of one catalog project. Shared by the domain index
 * pages and per-project pages so both read the same activity band and scope
 * items from validated records.
 */
export function catalogProjectView<T extends string>(
  entry: CatalogEntryLike<T>,
  activity: CatalogActivityLike,
  stageLabels: Record<T, string>,
) {
  const { data, id } = entry;
  const record = activity.projects[id];
  const band = activityBand(record, activity.months, data.sources);
  return {
    id,
    name: data.name,
    aliases: data.aliases,
    description: data.description,
    sources: data.sources,
    scope: scopeItems(data.scope, stageLabels),
    developmentEvidence: data.developmentEvidence,
    activity: { ...band, kind: record.kind },
  };
}

export type CatalogProjectView = ReturnType<typeof catalogProjectView>;

/**
 * Orders validated entries with the domain's own `sortProjects` (Analog,
 * Digital and Lab keep independent catalog semantics) and projects each one
 * for rendering.
 */
export function catalogView<T extends string, E extends CatalogEntryLike<T>>({
  entries, activity, stageLabels, sortProjects,
}: {
  entries: readonly E[];
  activity: CatalogActivityLike;
  stageLabels: Record<T, string>;
  sortProjects: (entries: readonly E[], activity: CatalogActivityLike['projects']) => E[];
}) {
  return {
    months: activity.months,
    projects: sortProjects(entries, activity.projects).map((entry) => catalogProjectView(entry, activity, stageLabels)),
  };
}

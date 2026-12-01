import * as contract from '../src/lib/analog/schema.ts';
import { refreshStrictCatalog } from './refresh-strict-catalog-activity.mjs';

await refreshStrictCatalog({
  ...contract, domain: 'analog',
  // Reviewed canonical implementations whose GitHub identity is fork-marked.
  reviewedFork: (id, repo, repositoryId) => [
    ['pybis2spice', 'Jamanaman/pybis2spice', 1039079194],
  ].some(([slug, repository, numericId]) => id === slug && repo === repository && repositoryId === numericId),
});

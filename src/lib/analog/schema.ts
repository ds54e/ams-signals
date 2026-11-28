import { strictCatalogContract } from '../strict-catalog-contract.ts';
import { scopeStageIds } from './catalog.ts';
export { catalogSlug } from '../strict-catalog-contract.ts';

// Lcapy's verified canonical GitHub owner is spelled with a trailing hyphen (`mph-`).
// The exact repository is allowed explicitly; the general owner rule is unchanged.
export const { schema: analogSchema, activitySchema, validateCatalog, validateActivity } =
  strictCatalogContract('Analog', scopeStageIds, { allowedRepositories: ['mph-/lcapy'] });

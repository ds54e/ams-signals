import * as contract from '../src/lib/analog/schema.ts';
import { refreshStrictCatalog } from './refresh-strict-catalog-activity.mjs';

await refreshStrictCatalog({ ...contract, domain: 'analog' });

import type { APIRoute, GetStaticPaths } from 'astro';
import { explorerDataset } from '../lib/explorer-dataset';

// Emits the one content-hashed Event Explorer corpus asset referenced by
// `data-events-src`. It lives beside Astro's hashed build assets, outside every page route.
export const getStaticPaths = (async () => {
  const { route } = await explorerDataset();
  return [{ params: { explorerAsset: route } }];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async () => new Response((await explorerDataset()).body, {
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
});

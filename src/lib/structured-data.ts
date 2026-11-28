// Deliberately limited schema.org vocabulary (see docs/TESTING.md): WebSite for the Home page,
// SoftwareSourceCode for catalog projects and BreadcrumbList for navigation context. Golden Events,
// Companies and People are never described as schema.org Event/Organization/Person: the
// types would overstate dated observations and publish a roster of named individuals.

const CONTEXT = 'https://schema.org';

export interface Breadcrumb { name: string; href?: string }

export function websiteJsonLd({ name, description, url }: { name: string; description: string; url: string }) {
  return { '@context': CONTEXT, '@type': 'WebSite', name, description, url };
}

export function softwareSourceCodeJsonLd({ name, description, url, codeRepository, aliases = [] }: {
  name: string; description: string; url: string; codeRepository?: string; aliases?: readonly string[];
}) {
  return {
    '@context': CONTEXT,
    '@type': 'SoftwareSourceCode',
    name,
    ...(aliases.length ? { alternateName: [...aliases] } : {}),
    description,
    url,
    ...(codeRepository ? { codeRepository } : {}),
  };
}

/** `resolve` turns a site path into an absolute URL; the final crumb defaults to `current`. */
export function breadcrumbListJsonLd(crumbs: readonly Breadcrumb[], resolve: (href: string) => string, current: string) {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.href === undefined ? current : resolve(crumb.href),
    })),
  };
}

/** JSON safe to embed inside a `<script>` element. */
export const serializeJsonLd = (value: unknown): string => JSON.stringify(value)
  .replace(/</g, '\\u003c')
  .replace(/\u2028/g, '\\u2028')
  .replace(/\u2029/g, '\\u2029');

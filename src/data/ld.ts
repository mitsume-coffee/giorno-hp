import { site } from './site';

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'トップ', path: '/' }, ...items].map((it, i, arr) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      ...(i < arr.length - 1 ? { item: new URL(it.path, site.url).href } : {}),
    })),
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a.replace(/<[^>]+>/g, '') },
    })),
  };
}

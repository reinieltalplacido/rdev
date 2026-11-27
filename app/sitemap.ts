import type { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { getSiteUrl } from '@/lib/site-url';

const LAST_MODIFIED = new Date('2026-11-27T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  const docsEntries: MetadataRoute.Sitemap = source.getPages().map((page) => ({
    url: `${baseUrl}${page.url}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: page.url.endsWith('/public-apis') ? 'weekly' : 'monthly',
    priority:
      page.url === '/docs/libraries' || page.url === '/docs/resources'
        ? 0.9
        : 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/llms.txt`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    ...docsEntries,
  ];
}

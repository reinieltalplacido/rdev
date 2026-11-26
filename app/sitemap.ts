import type { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { getSiteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const lastModified = new Date();

  const docsEntries: MetadataRoute.Sitemap = source.getPages().map((page) => ({
    url: `${baseUrl}${page.url}`,
    lastModified,
    changeFrequency: page.url.endsWith('/public-apis') ? 'weekly' : 'monthly',
    priority:
      page.url === '/docs/libraries' || page.url === '/docs/resources'
        ? 0.9
        : 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...docsEntries,
  ];
}

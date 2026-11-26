import { source } from '@/lib/source';
import { PUBLIC_APIS } from '@/lib/public-apis';
import {
  createSearchAPI,
  type AdvancedIndex,
} from 'fumadocs-core/search/server';

function slugifyId(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

async function buildCombinedIndexes(): Promise<AdvancedIndex[]> {
  const docIndexes = await Promise.all(
    source.getPages().map(async (page): Promise<AdvancedIndex> => {
      const data = page.data as {
        title?: string;
        description?: string;
        structuredData?: AdvancedIndex['structuredData'] | (() => Promise<AdvancedIndex['structuredData']>);
        load?: () => Promise<{ structuredData: AdvancedIndex['structuredData'] }>;
      };

      const structuredData =
        typeof data.structuredData === 'function'
          ? await data.structuredData()
          : data.structuredData ?? (data.load ? (await data.load()).structuredData : undefined);

      if (!structuredData) {
        throw new Error(`Missing structuredData for page ${page.url}`);
      }

      const breadcrumbs: string[] = [];
      if (page.url.startsWith('/docs/libraries')) breadcrumbs.push('Libraries');
      else if (page.url.startsWith('/docs/resources')) breadcrumbs.push('Resources');

      return {
        id: page.url,
        title: data.title ?? page.url,
        description: data.description,
        breadcrumbs,
        url: page.url,
        structuredData,
      };
    })
  );

  const apiIndexes: AdvancedIndex[] = PUBLIC_APIS.map((api, index) => {
    const slug = `${slugifyId(api.name)}-${index}`;
    return {
      id: `public-api:${index}:${slug}`,
      title: api.name,
      description: `${api.category} | Auth: ${api.auth} | ${api.description}`,
      breadcrumbs: ['Libraries', 'Public APIs', api.category],
      url: `/docs/libraries/public-apis?q=${encodeURIComponent(api.name)}`,
      structuredData: {
        headings: [{ id: slug, content: api.name }],
        contents: [
          {
            heading: slug,
            content: `${api.name} — ${api.description} Category: ${api.category}. Auth: ${api.auth}. CORS: ${api.cors}.`,
          },
        ],
      },
    };
  });

  return [...docIndexes, ...apiIndexes];
}

export const { GET } = createSearchAPI('advanced', {
  indexes: buildCombinedIndexes,
});

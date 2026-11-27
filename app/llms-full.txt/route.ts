import { source } from '@/lib/source';
import { getSiteUrl } from '@/lib/site-url';
import { PUBLIC_API_CATEGORIES, PUBLIC_APIS } from '@/lib/public-apis';

export async function GET() {
  const baseUrl = getSiteUrl();
  const pages = source.getPages();

  const sections: string[] = [
    '# Rdev — Full Catalog',
    '',
    `Site: ${baseUrl}`,
    '',
  ];

  for (const page of pages) {
    const data = page.data as {
      title?: string;
      description?: string;
      structuredData?: {
        contents?: Array<{ heading?: string; content: string }>;
      } | (() => Promise<{ contents?: Array<{ heading?: string; content: string }> }>);
    };

    sections.push(`## ${data.title ?? page.url}`);
    sections.push(`URL: ${baseUrl}${page.url}`);
    if (data.description) sections.push(data.description);
    sections.push('');

    const structured =
      typeof data.structuredData === 'function'
        ? await data.structuredData()
        : data.structuredData;

    if (structured?.contents) {
      for (const item of structured.contents) {
        if (item.content.trim()) {
          sections.push(item.content.trim());
        }
      }
      sections.push('');
    }
  }

  sections.push(`## Public APIs Directory (${PUBLIC_APIS.length} entries)`);
  sections.push(`URL: ${baseUrl}/docs/libraries/public-apis`);
  sections.push('');

  for (const category of PUBLIC_API_CATEGORIES) {
    sections.push(`### ${category}`);
    for (const api of PUBLIC_APIS.filter((a) => a.category === category)) {
      sections.push(
        `- ${api.name} (${api.url}) — ${api.description} [Auth: ${api.auth}, CORS: ${api.cors}]`
      );
    }
    sections.push('');
  }

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}

import { source } from '@/lib/source';
import { getSiteUrl } from '@/lib/site-url';
import { PUBLIC_API_CATEGORIES, PUBLIC_APIS } from '@/lib/public-apis';

export function GET() {
  const baseUrl = getSiteUrl();
  const pages = source.getPages();
  const libraries = pages.filter((p) => p.url.startsWith('/docs/libraries'));
  const resources = pages.filter((p) => p.url.startsWith('/docs/resources'));

  const lines: string[] = [
    '# Rdev — Developer Knowledge Base & Resources',
    '',
    `> Curated web libraries, AI skills, MCP servers, design resources, and ${PUBLIC_APIS.length} filterable public APIs.`,
    '',
    `- Full documentation dump: ${baseUrl}/llms-full.txt`,
    `- Web portal: ${baseUrl}`,
    '',
    '## Libraries',
    ...libraries.map(
      (page) =>
        `- [${page.data.title}](${baseUrl}${page.url}): ${page.data.description ?? ''}`
    ),
    '',
    '## Resources',
    ...resources.map(
      (page) =>
        `- [${page.data.title}](${baseUrl}${page.url}): ${page.data.description ?? ''}`
    ),
    '',
    `## Public APIs (${PUBLIC_APIS.length} APIs across ${PUBLIC_API_CATEGORIES.length} categories)`,
    `- Interactive directory: ${baseUrl}/docs/libraries/public-apis`,
    ...PUBLIC_API_CATEGORIES.map((category) => `- ${category}`),
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}

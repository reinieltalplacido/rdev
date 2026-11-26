import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Rdev — Developer Knowledge Base & Resources',
    short_name: 'Rdev',
    description:
      'Curated web engineering libraries, design resources, AI skills, and public APIs.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      {
        src: '/Favicon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}

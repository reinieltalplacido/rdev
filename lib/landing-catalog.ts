import { PUBLIC_APIS } from '@/lib/public-apis';

export type DirectoryIconKey =
  | 'layers'
  | 'paintbrush'
  | 'wand'
  | 'palette'
  | 'boxes'
  | 'database'
  | 'shield'
  | 'bot'
  | 'globe'
  | 'wrench'
  | 'check'
  | 'cloud'
  | 'creditCard'
  | 'layoutTemplate'
  | 'plug'
  | 'workflow'
  | 'shapes'
  | 'type'
  | 'book'
  | 'map'
  | 'fileText'
  | 'award'
  | 'newspaper'
  | 'headphones';

export interface DirectorySectionLink {
  title: string;
  description: string;
  href: string;
  count: number;
  icon: DirectoryIconKey;
}

export interface DirectoryGroup {
  label: string;
  items: DirectorySectionLink[];
}

export const LIBRARIES_DIRECTORY: DirectoryGroup[] = [
  {
    label: 'Frontend',
    items: [
      {
        title: 'UI Libraries',
        description: 'shadcn/ui, Radix, Base UI, React Aria, Ark UI, React Bits',
        href: '/docs/libraries/ui-libraries',
        count: 10,
        icon: 'layers',
      },
      {
        title: 'Styling & CSS',
        description: 'Tailwind CSS v4, CVA, Panda CSS, UnoCSS, StyleX, Vanilla Extract',
        href: '/docs/libraries/styling',
        count: 6,
        icon: 'paintbrush',
      },
      {
        title: 'Animation',
        description: 'Motion, GSAP, AutoAnimate, Anime.js',
        href: '/docs/libraries/animation',
        count: 4,
        icon: 'wand',
      },
      {
        title: 'Icons & Assets',
        description: 'Lucide, Tabler, Simple Icons, Heroicons, SVGL, unDraw',
        href: '/docs/libraries/icons-and-assets',
        count: 6,
        icon: 'palette',
      },
      {
        title: 'State Management',
        description: 'TanStack Query, Zustand, Jotai, SWR',
        href: '/docs/libraries/state-management',
        count: 4,
        icon: 'boxes',
      },
    ],
  },
  {
    label: 'Backend',
    items: [
      {
        title: 'Databases',
        description: 'Neon, Supabase, Drizzle ORM, Prisma',
        href: '/docs/libraries/databases',
        count: 4,
        icon: 'database',
      },
      {
        title: 'Authentication',
        description: 'Better Auth, Clerk, Auth.js, WorkOS',
        href: '/docs/libraries/auth',
        count: 4,
        icon: 'shield',
      },
      {
        title: 'AI & LLMs',
        description: 'Neon AI Gateway, Vercel AI SDK, Ollama, OpenRouter',
        href: '/docs/libraries/ai-tools',
        count: 4,
        icon: 'bot',
      },
      {
        title: 'Payments & Email',
        description: 'Stripe, Polar, Lemon Squeezy, Resend, React Email, Loops',
        href: '/docs/libraries/payments-and-email',
        count: 6,
        icon: 'creditCard',
      },
      {
        title: 'Public APIs',
        description: '16 categories searchable by auth, CORS status, and endpoint domain',
        href: '/docs/libraries/public-apis',
        count: PUBLIC_APIS.length,
        icon: 'globe',
      },
    ],
  },
  {
    label: 'Tooling',
    items: [
      {
        title: 'Utilities',
        description: 'Hoppscotch, Bruno, MSW, Biome, Zod, nuqs',
        href: '/docs/libraries/utilities',
        count: 6,
        icon: 'wrench',
      },
      {
        title: 'Testing & QA',
        description: 'Vitest, Playwright, Testing Library, Storybook',
        href: '/docs/libraries/testing',
        count: 4,
        icon: 'check',
      },
      {
        title: 'Hosting',
        description: 'Vercel, Cloudflare Workers & Pages, Netlify, Railway',
        href: '/docs/libraries/hosting',
        count: 4,
        icon: 'cloud',
      },
      {
        title: 'AI Skills',
        description: 'skills.sh, Agent Skills, Impeccable, Superpowers, UI/UX Pro Max',
        href: '/docs/libraries/ai-skills',
        count: 6,
        icon: 'workflow',
      },
      {
        title: 'MCP Servers',
        description: 'Context7, Model Context Protocol, Playwright MCP, Neon MCP',
        href: '/docs/libraries/mcp-servers',
        count: 6,
        icon: 'plug',
      },
    ],
  },
];

export const RESOURCES_DIRECTORY: DirectoryGroup[] = [
  {
    label: 'Design',
    items: [
      {
        title: 'Design Inspiration',
        description: 'Godly Website, Mobbin, Minimal Gallery, BentoGrids, Awwwards',
        href: '/docs/resources/design-inspiration',
        count: 6,
        icon: 'shapes',
      },
      {
        title: 'Colors & Palettes',
        description: 'Coolors, Realtime Colors, Happy Hues, OKLCH Picker, Radix Colors',
        href: '/docs/resources/colors-and-palettes',
        count: 6,
        icon: 'palette',
      },
      {
        title: 'Typography & Fonts',
        description: 'Fontshare, Google Fonts, Velvetyne, Typewolf, Modern Font Stacks',
        href: '/docs/resources/typography-and-fonts',
        count: 6,
        icon: 'type',
      },
      {
        title: 'Starter Templates',
        description: 'Vercel Templates, shadcn/ui Blocks, Create T3 App, SaaS Starter',
        href: '/docs/resources/templates',
        count: 6,
        icon: 'layoutTemplate',
      },
    ],
  },
  {
    label: 'Guides',
    items: [
      {
        title: 'Cheat Sheets',
        description: 'Devhints, QuickRef, DevDocs, React TS, Flexbox & Grid guides',
        href: '/docs/resources/cheatsheets',
        count: 8,
        icon: 'book',
      },
      {
        title: 'Roadmaps',
        description: 'roadmap.sh, JavaScript.info, web.dev, MDN Curriculum',
        href: '/docs/resources/developer-roadmaps',
        count: 4,
        icon: 'map',
      },
      {
        title: 'Official Docs',
        description: 'React 19, Next.js, Tailwind CSS v4, TypeScript, MDN, WCAG',
        href: '/docs/resources/official-docs',
        count: 8,
        icon: 'fileText',
      },
      {
        title: 'Certifications',
        description: 'freeCodeCamp, Harvard CS50, Full Stack Open, Microsoft, Kaggle',
        href: '/docs/resources/certifications',
        count: 8,
        icon: 'award',
      },
    ],
  },
  {
    label: 'Media',
    items: [
      {
        title: 'Blogs & Newsletters',
        description: 'Josh Comeau, Lee Robinson, Overreacted, Bytes.dev, JS Weekly',
        href: '/docs/resources/blogs-and-newsletters',
        count: 8,
        icon: 'newspaper',
      },
      {
        title: 'Podcasts',
        description: 'Syntax.fm, The Changelog, Software Engineering Daily',
        href: '/docs/resources/podcasts',
        count: 4,
        icon: 'headphones',
      },
    ],
  },
];

export const CATALOG_TOTALS = {
  librariesVisualCount: 74,
  resourcesVisualCount: 64,
  publicApiCount: PUBLIC_APIS.length,
  visualPreviewCount: 138,
  guidePagesCount: 25,
  totalEntriesCount: 74 + 64 + PUBLIC_APIS.length,
} as const;

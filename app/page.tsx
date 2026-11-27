import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { LandingDirectoryIndex } from '@/components/LandingDirectoryIndex';
import { LandingHeroActions } from '@/components/LandingHeroActions';
import { LandingNavbar } from '@/components/LandingNavbar';
import { LandingShowcase } from '@/components/LandingShowcase';

export const metadata: Metadata = {
  title: 'Rdev — Web Libraries, Developer Resources & Public APIs',
  description:
    'A clean collection of web libraries, design resources, documentation links, and free public APIs.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950 dark:bg-black dark:text-[#ededed]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:bg-white dark:focus:text-black"
      >
        Skip to content
      </a>

      <LandingNavbar />

      <main id="main-content" className="flex-1">
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
          <section
            aria-labelledby="hero-heading"
            className="mx-auto max-w-3xl text-center"
          >
            <h1
              id="hero-heading"
              className="rdev-enter mx-auto text-[clamp(2.15rem,4.8vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-balance text-zinc-950 dark:text-white"
            >
              All your dev tools in one place.
            </h1>

            <p className="rdev-enter rdev-enter-delay-1 mx-auto mt-4 max-w-xl text-base leading-relaxed text-pretty text-zinc-600 sm:text-lg dark:text-zinc-300">
              Libraries, design inspiration, and free APIs, organized cleanly
              so you can build faster.
            </p>

            <div className="rdev-enter rdev-enter-delay-2">
              <LandingHeroActions />
            </div>
          </section>

          <LandingShowcase />

          <LandingDirectoryIndex />
        </div>
      </main>

      <footer className="border-t border-zinc-200/80 py-8 dark:border-white/[0.08]">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              aria-label="Rdev Home"
              className="inline-flex h-7 w-[92px] items-center overflow-hidden rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white"
            >
              <Image
                src="/Rdev.png"
                alt="Rdev"
                width={2172}
                height={724}
                className="h-[44px] w-[132px] max-w-none shrink-0 -ml-[22px] translate-y-[1px] select-none invert dark:invert-0"
              />
            </Link>
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              Built with Next.js 16 and Fumadocs.
            </span>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-600 dark:text-zinc-400"
          >
            <Link
              href="/docs/libraries"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:hover:text-white dark:focus-visible:outline-white"
            >
              Libraries
            </Link>
            <Link
              href="/docs/resources"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:hover:text-white dark:focus-visible:outline-white"
            >
              Resources
            </Link>
            <Link
              href="/docs/libraries/public-apis"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:hover:text-white dark:focus-visible:outline-white"
            >
              Public APIs
            </Link>
            <Link
              href="/llms.txt"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:hover:text-white dark:focus-visible:outline-white"
            >
              llms.txt
            </Link>
            <a
              href="https://github.com/reinieltalplacido/rdev/issues/new?template=submit-resource.yml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:hover:text-white dark:focus-visible:outline-white"
            >
              Submit resource
            </a>
            <a
              href="https://github.com/reinieltalplacido/rdev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:hover:text-white dark:focus-visible:outline-white"
            >
              GitHub
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

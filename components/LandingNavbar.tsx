'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, Search, X } from 'lucide-react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch';

const NAV_LINKS = [
  { label: 'Libraries', href: '/docs/libraries' },
  { label: 'Resources', href: '/docs/resources' },
  { label: 'Public APIs', href: '/docs/libraries/public-apis' },
] as const;

const GITHUB_URL = 'https://github.com/reinieltalplacido/rdev';

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/** Sticky top navigation for `/` reusing Fumadocs search dialog and theme switcher. */
export function LandingNavbar() {
  const { setOpenSearch } = useSearchContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md dark:border-white/[0.08] dark:bg-black/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-7">
          <Link
            href="/"
            aria-label="Rdev Home"
            className="inline-flex min-h-[44px] items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white"
          >
            <span className="inline-flex h-7 w-[104px] items-center overflow-hidden">
              <Image
                src="/Rdev.png"
                alt="Rdev"
                width={2172}
                height={724}
                priority
                className="h-[50px] w-[150px] max-w-none shrink-0 -ml-[25px] translate-y-[1.5px] select-none invert dark:invert-0"
              />
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[40px] items-center rounded-lg px-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white dark:focus-visible:outline-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpenSearch(true)}
            aria-label="Search documentation and APIs"
            className="hidden min-h-[40px] items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 sm:inline-flex dark:border-white/[0.1] dark:bg-[#080808] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:bg-[#111111] dark:hover:text-white dark:focus-visible:outline-white"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Search</span>
            <kbd className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/12 dark:bg-black dark:text-zinc-300">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setOpenSearch(true)}
            aria-label="Open search"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 sm:hidden dark:border-white/[0.1] dark:bg-[#080808] dark:text-zinc-300 dark:hover:bg-[#111111] dark:hover:text-white dark:focus-visible:outline-white"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <ThemeSwitch
            mode="light-dark"
            className="min-h-[38px] border-zinc-200 bg-zinc-50 dark:border-white/[0.1] dark:bg-[#080808]"
          />

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rdev repository on GitHub"
            className="hidden h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 sm:inline-flex dark:border-white/[0.1] dark:bg-[#080808] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:bg-[#111111] dark:hover:text-white dark:focus-visible:outline-white"
          >
            <GitHubMark className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="landing-mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 md:hidden dark:border-white/[0.1] dark:bg-[#080808] dark:text-zinc-300 dark:hover:bg-[#111111] dark:hover:text-white dark:focus-visible:outline-white"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="landing-mobile-menu"
          aria-label="Mobile Navigation"
          className="border-t border-zinc-200/80 bg-white px-4 py-3 md:hidden dark:border-white/[0.08] dark:bg-black"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-200 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center gap-2.5 rounded-lg px-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-200 dark:hover:bg-white/[0.06] dark:hover:text-white"
            >
              <GitHubMark className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

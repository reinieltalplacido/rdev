'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface WorkspaceScreen {
  id: 'libraries' | 'ui' | 'apis' | 'resources';
  label: string;
  routeLabel: string;
  href: string;
  alt: string;
  darkSrc: string;
  lightSrc: string;
}

const WORKSPACE_SCREENS: WorkspaceScreen[] = [
  {
    id: 'libraries',
    label: 'Overview',
    routeLabel: '/docs/libraries',
    href: '/docs/libraries',
    alt: 'Rdev Libraries overview workspace showing the sidebar navigation, category cards, and entry counts',
    darkSrc: '/showcase/rdev-libraries-dark.png',
    lightSrc: '/showcase/rdev-libraries-light.png',
  },
  {
    id: 'ui',
    label: 'UI Cards',
    routeLabel: '/docs/libraries/ui-libraries',
    href: '/docs/libraries/ui-libraries',
    alt: 'Rdev UI Libraries page displaying visual website preview cards and tags',
    darkSrc: '/showcase/rdev-ui-dark.png',
    lightSrc: '/showcase/rdev-ui-light.png',
  },
  {
    id: 'apis',
    label: 'Public APIs',
    routeLabel: '/docs/libraries/public-apis',
    href: '/docs/libraries/public-apis',
    alt: 'Rdev Public APIs searchable directory showing 168 APIs with category and auth filters',
    darkSrc: '/showcase/rdev-apis-dark.png',
    lightSrc: '/showcase/rdev-apis-light.png',
  },
  {
    id: 'resources',
    label: 'Resources',
    routeLabel: '/docs/resources',
    href: '/docs/resources',
    alt: 'Rdev Resources Hub overview covering design inspiration, colors, fonts, and guides',
    darkSrc: '/showcase/rdev-resources-dark.png',
    lightSrc: '/showcase/rdev-resources-light.png',
  },
];

/** Centered app-window showcase displaying real Rdev workspace screenshots in dark and light themes. */
export function LandingShowcase() {
  const [activeId, setActiveId] = useState<WorkspaceScreen['id']>('libraries');
  const current =
    WORKSPACE_SCREENS.find((s) => s.id === activeId) ?? WORKSPACE_SCREENS[0];

  return (
    <section
      aria-label="Rdev workspace preview"
      className="mt-10 sm:mt-12"
    >
      <div className="mb-4 flex justify-center">
        <div
          role="tablist"
          aria-label="Rdev workspace views"
          className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 dark:border-white/[0.1] dark:bg-[#080808]"
        >
          {WORKSPACE_SCREENS.map((screen) => {
            const active = screen.id === current.id;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(screen.id)}
                className={`inline-flex min-h-[38px] shrink-0 items-center rounded-lg px-3.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 sm:text-sm dark:focus-visible:outline-white ${
                  active
                    ? 'bg-zinc-950 text-white shadow-xs dark:bg-white dark:text-black'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
                }`}
              >
                {screen.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_28px_80px_-28px_rgba(0,0,0,0.16)] dark:border-white/[0.12] dark:bg-[#050505] dark:shadow-[0_32px_100px_-24px_rgba(0,0,0,0.95)]">
        <div className="flex items-center justify-between gap-3 border-b border-zinc-200/80 bg-zinc-50/90 px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#080808]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
              aria-hidden="true"
            />
            <span className="truncate font-mono text-xs text-zinc-600 dark:text-zinc-300">
              rdev{current.routeLabel}
            </span>
          </div>

          <Link
            href={current.href}
            className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md px-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-zinc-300 dark:hover:bg-white/[0.08] dark:hover:text-white dark:focus-visible:outline-white"
          >
            <span>Open page</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <Link
          href={current.href}
          aria-label={`Open ${current.label} inside Rdev`}
          className="block bg-zinc-100 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-zinc-900 dark:bg-black dark:focus-visible:outline-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.darkSrc}
            alt={current.alt}
            width={1440}
            height={900}
            loading="eager"
            className="hidden aspect-[16/10] w-full object-cover object-top dark:block"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.lightSrc}
            alt={current.alt}
            width={1440}
            height={900}
            loading="eager"
            className="block aspect-[16/10] w-full object-cover object-top dark:hidden"
          />
        </Link>
      </div>
    </section>
  );
}

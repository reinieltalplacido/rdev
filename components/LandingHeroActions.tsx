'use client';

import React from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { CATALOG_TOTALS } from '@/lib/landing-catalog';

/** Centered hero actions paired with Fumadocs global command search launcher. */
export function LandingHeroActions() {
  const { setOpenSearch } = useSearchContext();

  return (
    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
      <Link
        href="/docs/libraries"
        className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:outline-white"
      >
        Browse Libraries
      </Link>

      <Link
        href="/docs/resources"
        className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-white/[0.14] dark:bg-[#080808] dark:text-zinc-100 dark:hover:border-white/25 dark:hover:bg-[#111111] dark:focus-visible:outline-white"
      >
        Explore Resources
      </Link>

      <button
        type="button"
        onClick={() => setOpenSearch(true)}
        className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-zinc-200 bg-zinc-50/90 px-4 text-sm text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-white/[0.1] dark:bg-[#050505] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:bg-[#0d0d0d] dark:hover:text-white dark:focus-visible:outline-white"
      >
        <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Search {CATALOG_TOTALS.totalEntriesCount} entries</span>
      </button>
    </div>
  );
}

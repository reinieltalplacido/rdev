import React from 'react';
import Link from 'next/link';

/** Simple centered hero call-to-action buttons. */
export function LandingHeroActions() {
  return (
    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
      <Link
        href="/docs/libraries"
        className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-zinc-950 px-5 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-zinc-800 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:outline-white"
      >
        Start Exploring
      </Link>

      <Link
        href="/docs/resources"
        className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition-[background-color,border-color,transform] duration-150 hover:border-zinc-400 hover:bg-zinc-50 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-white/[0.14] dark:bg-[#080808] dark:text-zinc-100 dark:hover:border-white/25 dark:hover:bg-[#111111] dark:focus-visible:outline-white"
      >
        Browse Resources
      </Link>
    </div>
  );
}

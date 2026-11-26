import Link from 'next/link';
import { LandingNavbar } from '@/components/LandingNavbar';

function SadRobotZero() {
  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="0"
      role="img"
      className="inline-block h-[0.88em] w-[0.88em] -translate-y-[0.03em] align-middle text-zinc-950 dark:text-white"
    >
      {/* Drooped antenna */}
      <path
        d="M44 17V10.5C44 7.5 47.5 6 51 8L54 10"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="56" cy="11.5" r="3" fill="currentColor" opacity="0.55" />

      {/* Ears */}
      <path
        d="M11 39V53M77 39V53"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Robot head acting as the "0" */}
      <rect
        x="17"
        y="19"
        width="54"
        height="56"
        rx="20"
        stroke="currentColor"
        strokeWidth="6"
      />

      {/* Sad eyes */}
      <path
        d="M32 39L38 43M32 43L38 39"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M50 39L56 43M50 43L56 39"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Sad frown */}
      <path
        d="M35 58C38.5 52.5 49.5 52.5 53 58"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950 dark:bg-black dark:text-[#ededed]">
      <LandingNavbar />

      <main className="flex flex-1 items-center justify-center px-4 py-20">
        <div className="mx-auto max-w-md text-center">
          <div
            aria-label="404"
            className="inline-flex items-center justify-center gap-1.5 text-[clamp(4.25rem,11vw,6.25rem)] font-semibold leading-none tracking-[-0.04em] text-zinc-950 select-none dark:text-white"
          >
            <span>4</span>
            <SadRobotZero />
            <span>4</span>
          </div>

          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            Page not found
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-pretty text-zinc-600 sm:text-base dark:text-zinc-300">
            The page you tried to open does not exist or moved to another section
            in Rdev.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:outline-white"
            >
              Back Home
            </Link>
            <Link
              href="/docs/libraries"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-white/[0.14] dark:bg-[#080808] dark:text-zinc-100 dark:hover:border-white/25 dark:hover:bg-[#111111] dark:focus-visible:outline-white"
            >
              Browse Libraries
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

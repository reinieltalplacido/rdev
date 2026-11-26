import React from 'react';
import Link from 'next/link';

/** Framed Rdev workspace screenshot adapting automatically to light and dark themes. */
export function LandingShowcase() {
  return (
    <section aria-label="Rdev workspace preview" className="mt-10 sm:mt-12">
      <div className="rdev-enter rdev-enter-delay-3">
        <div className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_28px_80px_-28px_rgba(0,0,0,0.16)] transition-[border-color,box-shadow] duration-300 hover:border-zinc-300 dark:border-white/[0.12] dark:bg-black dark:shadow-[0_32px_100px_-24px_rgba(0,0,0,0.95)] dark:hover:border-white/[0.2]">
          <Link
            href="/docs/libraries"
            aria-label="Open Rdev Libraries workspace"
            className="block bg-zinc-100 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-zinc-900 dark:bg-black dark:focus-visible:outline-white"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/showcase/rdev-libraries-dark.png"
              alt="Rdev Libraries workspace showing categorized frontend, backend, and tooling guides"
              width={1440}
              height={900}
              loading="eager"
              className="hidden aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.008] motion-reduce:transition-none motion-reduce:group-hover:scale-100 dark:block"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/showcase/rdev-libraries-light.png"
              alt="Rdev Libraries workspace showing categorized frontend, backend, and tooling guides"
              width={1440}
              height={900}
              loading="eager"
              className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.008] motion-reduce:transition-none motion-reduce:group-hover:scale-100 dark:hidden"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

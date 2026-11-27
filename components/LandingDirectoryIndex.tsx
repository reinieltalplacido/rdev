import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Bot,
  Boxes,
  CheckCheck,
  Cloud,
  Compass,
  CreditCard,
  Database,
  FileText,
  Globe,
  Headphones,
  Layers,
  LayoutTemplate,
  Map,
  Newspaper,
  Package,
  Paintbrush,
  Palette,
  Plug,
  Shapes,
  ShieldCheck,
  Type,
  Wand2,
  Workflow,
  Wrench,
} from 'lucide-react';
import {
  LIBRARIES_DIRECTORY,
  RESOURCES_DIRECTORY,
  type DirectoryGroup,
  type DirectoryIconKey,
} from '@/lib/landing-catalog';
import { ScrollPopup } from '@/components/ScrollPopup';

const ICON_COMPONENTS: Record<
  DirectoryIconKey,
  React.ComponentType<{ className?: string }>
> = {
  layers: Layers,
  paintbrush: Paintbrush,
  wand: Wand2,
  palette: Palette,
  boxes: Boxes,
  database: Database,
  shield: ShieldCheck,
  bot: Bot,
  globe: Globe,
  wrench: Wrench,
  check: CheckCheck,
  cloud: Cloud,
  creditCard: CreditCard,
  layoutTemplate: LayoutTemplate,
  plug: Plug,
  workflow: Workflow,
  shapes: Shapes,
  type: Type,
  book: BookOpen,
  map: Map,
  fileText: FileText,
  award: Award,
  newspaper: Newspaper,
  headphones: Headphones,
};

function DirectoryColumn({
  title,
  summary,
  href,
  icon,
  groups,
}: {
  title: string;
  summary: string;
  href: string;
  icon: React.ReactNode;
  groups: DirectoryGroup[];
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-white/[0.09] dark:bg-[#050505]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-4 sm:px-6 dark:border-white/[0.08]">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-white/[0.1] dark:bg-[#0c0c0c] dark:text-white">
            {icon}
          </span>
          <div>
            <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
              {title}
            </h3>
            <p className="text-xs text-pretty text-zinc-600 dark:text-zinc-400">{summary}</p>
          </div>
        </div>

        <Link
          href={href}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-white/[0.1] dark:bg-[#0c0c0c] dark:text-zinc-100 dark:hover:border-white/20 dark:hover:bg-[#141414] dark:focus-visible:outline-white"
        >
          <span>Overview</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="divide-y divide-zinc-200/80 dark:divide-white/[0.07]">
        {groups.map((group) => (
          <div key={group.label} className="px-5 py-4 sm:px-6">
            <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              {group.label}
            </h4>

            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = ICON_COMPONENTS[item.icon];
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex min-h-[48px] items-center justify-between gap-3 rounded-lg px-2.5 py-2 transition-colors hover:bg-zinc-100/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:hover:bg-white/[0.05] dark:focus-visible:outline-white"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon
                          className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-zinc-950 dark:text-zinc-400 dark:group-hover:text-white"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
                            {item.title}
                          </div>
                          <p className="truncate text-xs text-zinc-600 dark:text-zinc-400">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-xs tabular-nums text-zinc-700 dark:border-white/[0.08] dark:bg-black dark:text-zinc-300">
                        {item.count}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Architectural directory index mapping directly to Rdev's Libraries and Resources trees. */
export function LandingDirectoryIndex() {
  return (
    <section aria-labelledby="directory-index-heading" className="mt-20">
      <div className="mx-auto max-w-2xl text-center">
        <ScrollPopup delayMs={0}>
          <h2
            id="directory-index-heading"
            className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
          >
            Explore
          </h2>
        </ScrollPopup>

        <ScrollPopup delayMs={130}>
          <p className="mt-2.5 text-sm leading-relaxed text-pretty text-zinc-600 sm:text-base dark:text-zinc-300">
            Pick a category to jump straight into the tools and guides you need.
          </p>
        </ScrollPopup>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ScrollPopup delayMs={240}>
          <DirectoryColumn
            title="Libraries"
            summary="UI kits, styling, databases, auth, hosting, and APIs"
            href="/docs/libraries"
            icon={<Package className="h-4 w-4" aria-hidden="true" />}
            groups={LIBRARIES_DIRECTORY}
          />
        </ScrollPopup>

        <ScrollPopup delayMs={360}>
          <DirectoryColumn
            title="Resources"
            summary="Design inspiration, colors, fonts, docs, and learning paths"
            href="/docs/resources"
            icon={<Compass className="h-4 w-4" aria-hidden="true" />}
            groups={RESOURCES_DIRECTORY}
          />
        </ScrollPopup>
      </div>
    </section>
  );
}

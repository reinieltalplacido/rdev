import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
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
  Sparkles,
  Type,
  Wand2,
  Workflow,
  Wrench,
} from 'lucide-react';

export type CategoryIconName =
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
  | 'compass'
  | 'creditCard'
  | 'layoutTemplate'
  | 'package'
  | 'plug'
  | 'workflow'
  | 'shapes'
  | 'sparkles'
  | 'type'
  | 'book'
  | 'map'
  | 'fileText'
  | 'award'
  | 'newspaper'
  | 'headphones';

const CATEGORY_ICONS: Record<
  CategoryIconName,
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
  compass: Compass,
  creditCard: CreditCard,
  layoutTemplate: LayoutTemplate,
  package: Package,
  plug: Plug,
  workflow: Workflow,
  shapes: Shapes,
  sparkles: Sparkles,
  type: Type,
  book: BookOpen,
  map: Map,
  fileText: FileText,
  award: Award,
  newspaper: Newspaper,
  headphones: Headphones,
};

export interface CategoryGridProps {
  columns?: 2 | 3;
  children: React.ReactNode;
}

export interface CategoryCardProps {
  title: string;
  href: string;
  description: string;
  icon: CategoryIconName;
  count?: number;
  featured?: boolean;
  highlights?: string;
}

/** Responsive grid for library and resource category cards on overview pages. */
export function CategoryGrid({ columns = 2, children }: CategoryGridProps) {
  const colsClass =
    columns === 3 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2';

  return (
    <div className={`not-prose my-5 grid gap-4 ${colsClass}`}>{children}</div>
  );
}

/** Category navigation card linking directly to a documentation section. */
export function CategoryCard({
  title,
  href,
  description,
  icon,
  count,
  featured = false,
  highlights,
}: CategoryCardProps) {
  const Icon = CATEGORY_ICONS[icon];

  return (
    <Link
      href={href}
      className={`group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-colors duration-150 hover:border-zinc-300 hover:bg-zinc-50/70 focus-visible:outline-2 focus-visible:outline-zinc-900 dark:border-white/[0.08] dark:bg-[#050505] dark:hover:border-white/[0.18] dark:hover:bg-[#0a0a0c] dark:focus-visible:outline-white ${
        featured ? 'md:col-span-2 md:flex-row md:items-center md:gap-6 md:p-5' : ''
      }`}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors group-hover:border-zinc-300 group-hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:group-hover:border-white/20 dark:group-hover:text-white">
              <Icon className="h-4 w-4" />
            </div>
            <h3 className="text-[14.5px] font-semibold tracking-tight text-zinc-900 dark:text-white">
              {title}
            </h3>
          </div>

          {!featured && (
            <div className="flex shrink-0 items-center gap-2">
              {typeof count === 'number' && (
                <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                  {count}
                </span>
              )}
              <ArrowRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-200" />
            </div>
          )}
        </div>

        <p className="mt-2.5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>

        {highlights && (
          <p className="mt-2.5 truncate font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
            {highlights}
          </p>
        )}
      </div>

      {featured && (
        <div className="mt-3 flex shrink-0 items-center gap-2.5 md:mt-0">
          {typeof count === 'number' && (
            <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
              {count} libraries
            </span>
          )}
          <ArrowRight className="h-4 w-4 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:text-zinc-500 dark:group-hover:text-white" />
        </div>
      )}
    </Link>
  );
}

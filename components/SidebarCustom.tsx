'use client';

import React, { createContext, useContext, useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type * as PageTree from 'fumadocs-core/page-tree';
import {
  Package,
  Compass,
  Layers,
  Wand2,
  Palette,
  Database,
  ShieldCheck,
  Wrench,
  Cloud,
  FileCode2,
  ExternalLink,
  Paintbrush,
  Boxes,
  Bot,
  CheckCheck,
  Shapes,
  Type,
  BookOpen,
  Map,
  FileText,
  Newspaper,
  Headphones,
  Award,
  Globe,
  Workflow,
  CreditCard,
  Plug,
  LayoutTemplate,
} from 'lucide-react';
import { PUBLIC_APIS } from '@/lib/public-apis';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  // Libraries
  '/docs/libraries': Package,
  '/docs/libraries/ui-libraries': Layers,
  '/docs/libraries/styling': Paintbrush,
  '/docs/libraries/animation': Wand2,
  '/docs/libraries/icons-and-assets': Palette,
  '/docs/libraries/state-management': Boxes,
  '/docs/libraries/databases': Database,
  '/docs/libraries/auth': ShieldCheck,
  '/docs/libraries/ai-tools': Bot,
  '/docs/libraries/payments-and-email': CreditCard,
  '/docs/libraries/public-apis': Globe,
  '/docs/libraries/utilities': Wrench,
  '/docs/libraries/testing': CheckCheck,
  '/docs/libraries/hosting': Cloud,
  '/docs/libraries/ai-skills': Workflow,
  '/docs/libraries/mcp-servers': Plug,

  // Resources
  '/docs/resources': Compass,
  '/docs/resources/design-inspiration': Shapes,
  '/docs/resources/colors-and-palettes': Palette,
  '/docs/resources/typography-and-fonts': Type,
  '/docs/resources/templates': LayoutTemplate,
  '/docs/resources/cheatsheets': BookOpen,
  '/docs/resources/developer-roadmaps': Map,
  '/docs/resources/official-docs': FileText,
  '/docs/resources/certifications': Award,
  '/docs/resources/blogs-and-newsletters': Newspaper,
  '/docs/resources/podcasts': Headphones,
};

const COUNT_MAP: Record<string, string> = {
  // Libraries counts
  '/docs/libraries/ui-libraries': '10',
  '/docs/libraries/styling': '6',
  '/docs/libraries/animation': '4',
  '/docs/libraries/icons-and-assets': '6',
  '/docs/libraries/state-management': '4',
  '/docs/libraries/databases': '4',
  '/docs/libraries/auth': '4',
  '/docs/libraries/ai-tools': '4',
  '/docs/libraries/payments-and-email': '6',
  '/docs/libraries/public-apis': String(PUBLIC_APIS.length),
  '/docs/libraries/utilities': '6',
  '/docs/libraries/testing': '4',
  '/docs/libraries/hosting': '4',
  '/docs/libraries/ai-skills': '6',
  '/docs/libraries/mcp-servers': '6',

  // Resources counts
  '/docs/resources/design-inspiration': '6',
  '/docs/resources/colors-and-palettes': '6',
  '/docs/resources/typography-and-fonts': '6',
  '/docs/resources/templates': '6',
  '/docs/resources/cheatsheets': '8',
  '/docs/resources/developer-roadmaps': '4',
  '/docs/resources/official-docs': '8',
  '/docs/resources/certifications': '8',
  '/docs/resources/blogs-and-newsletters': '8',
  '/docs/resources/podcasts': '4',
};

interface ActiveMotionState {
  url: string;
  section: string;
  linkEl: HTMLElement;
  fromDeltaY: number;
  startTime: number;
  duration: number;
}

interface SidebarNavMotionContextValue {
  getActive: () => ActiveMotionState | null;
  setActive: (next: ActiveMotionState) => void;
}

const SidebarNavMotionContext =
  createContext<SidebarNavMotionContextValue | null>(null);

function getSection(url: string): string {
  if (url.startsWith('/docs/resources')) return 'resources';
  if (url.startsWith('/docs/libraries')) return 'libraries';
  return 'root';
}

/** Provides shared layout coordinates for smoothly sliding the active sidebar pill up and down. */
export function SidebarNavMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const activeStateRef = useRef<ActiveMotionState | null>(null);
  const value = React.useMemo<SidebarNavMotionContextValue>(
    () => ({
      getActive: () => activeStateRef.current,
      setActive: (next) => {
        activeStateRef.current = next;
      },
    }),
    []
  );
  return (
    <SidebarNavMotionContext.Provider value={value}>
      {children}
    </SidebarNavMotionContext.Provider>
  );
}

export function CustomSidebarItem({ item }: { item: PageTree.Item }) {
  const pathname = usePathname();
  const motionCtx = useContext(SidebarNavMotionContext);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  const isActive =
    pathname === item.url ||
    (item.url !== '/docs' &&
      item.url !== '/docs/libraries' &&
      item.url !== '/docs/resources' &&
      pathname.startsWith(`${item.url}/`));

  const IconComponent = ICON_MAP[item.url] || FileCode2;
  const count = COUNT_MAP[item.url];

  useLayoutEffect(() => {
    if (!isActive || !motionCtx) return;
    const currLink = linkRef.current;
    const currPill = pillRef.current;
    if (!currLink || !currPill) return;

    const prev = motionCtx.getActive();
    const currSection = getSection(item.url);
    const now = performance.now();
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prev) {
      motionCtx.setActive({
        url: item.url,
        section: currSection,
        linkEl: currLink,
        fromDeltaY: 0,
        startTime: now,
        duration: 0,
      });
      return;
    }

    if (prev.url === item.url) {
      motionCtx.setActive({ ...prev, linkEl: currLink });
      return;
    }

    if (prev.section !== currSection || !prev.linkEl.isConnected) {
      currPill.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 140,
        easing: 'ease-out',
      });
      motionCtx.setActive({
        url: item.url,
        section: currSection,
        linkEl: currLink,
        fromDeltaY: 0,
        startTime: now,
        duration: 0,
      });
      return;
    }

    const prevRect = prev.linkEl.getBoundingClientRect();
    const currRect = currLink.getBoundingClientRect();
    const elapsed = now - prev.startTime;
    let prevOffset = 0;

    if (elapsed < prev.duration && prev.fromDeltaY !== 0) {
      const progress = Math.min(1, Math.max(0, elapsed / prev.duration));
      const eased = 1 - Math.pow(1 - progress, 4);
      prevOffset = prev.fromDeltaY * (1 - eased);
    }

    const deltaY = prevRect.top + prevOffset - currRect.top;

    if (prefersReduced) {
      currPill.animate([{ opacity: 0.4 }, { opacity: 1 }], {
        duration: 140,
        easing: 'ease-out',
      });
      motionCtx.setActive({
        url: item.url,
        section: currSection,
        linkEl: currLink,
        fromDeltaY: 0,
        startTime: now,
        duration: 0,
      });
      return;
    }

    if (Math.abs(deltaY) > 0.5) {
      const duration = Math.min(300, Math.max(200, 180 + Math.abs(deltaY) * 0.22));
      currPill.style.willChange = 'transform';
      const anim = currPill.animate(
        [
          { transform: `translate3d(0, ${deltaY}px, 0)` },
          { transform: 'translate3d(0, 0, 0)' },
        ],
        {
          duration,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }
      );
      anim.onfinish = () => {
        currPill.style.willChange = 'auto';
      };

      dotRef.current?.animate(
        [
          { opacity: 0, transform: 'scale(0.5)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        {
          duration: 180,
          delay: 60,
          fill: 'both',
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }
      );

      motionCtx.setActive({
        url: item.url,
        section: currSection,
        linkEl: currLink,
        fromDeltaY: deltaY,
        startTime: now,
        duration,
      });
    } else {
      motionCtx.setActive({
        url: item.url,
        section: currSection,
        linkEl: currLink,
        fromDeltaY: 0,
        startTime: now,
        duration: 0,
      });
    }
  }, [isActive, item.url, motionCtx]);

  return (
    <Link
      ref={linkRef}
      href={item.url}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noopener noreferrer' : undefined}
      className={`group relative flex items-center justify-between gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
        isActive
          ? 'font-semibold text-white delay-[35ms] dark:text-black'
          : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-white'
      }`}
    >
      {isActive && (
        <span
          ref={pillRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-lg bg-zinc-900 shadow-xs dark:bg-white"
        />
      )}

      <div className="relative z-10 flex min-w-0 items-center gap-2.5">
        <IconComponent
          className={`h-4 w-4 shrink-0 transition-colors duration-150 ${
            isActive
              ? 'text-white delay-[35ms] dark:text-black'
              : 'text-zinc-400 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-300'
          }`}
        />
        <span className="truncate">{item.name}</span>
      </div>

      <div className="relative z-10 flex shrink-0 items-center gap-1.5">
        {count && !isActive && (
          <span className="rounded px-1.5 py-0.2 font-mono text-[10px] text-zinc-400 group-hover:text-zinc-600 dark:text-zinc-600 dark:group-hover:text-zinc-400">
            {count}
          </span>
        )}
        {item.external ? (
          <ExternalLink className="h-3 w-3 shrink-0 opacity-40 group-hover:opacity-100" />
        ) : isActive ? (
          <span
            ref={dotRef}
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 ring-2 ring-emerald-400/30 dark:bg-emerald-600"
          />
        ) : null}
      </div>
    </Link>
  );
}

export function CustomSidebarSeparator({
  item,
}: {
  item: PageTree.Separator;
}) {
  const name =
    typeof item.name === 'string'
      ? item.name.replace(/^-+|-+$/g, '').trim()
      : item.name;

  return (
    <div className="px-2.5 pt-4 pb-1.5">
      <span className="select-none font-mono text-[10px] font-semibold tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
        {name}
      </span>
    </div>
  );
}

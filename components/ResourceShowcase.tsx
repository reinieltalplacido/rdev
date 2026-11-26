'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Bookmark, Check, Copy, Terminal } from 'lucide-react';
import { useSavedStack } from '@/components/SavedStackContext';

export type PreviewPreset = 'shadcn' | 'radix' | 'aceternity' | 'magicui';

export interface ResourceCardProps {
  id?: string;
  title: string;
  url: string;
  description: string;
  tags?: string[];
  image?: string;
  preview?: PreviewPreset;
  install?: string;
}

function slugifyTitle(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url.replace(/^https?:\/\//, '').split('/')[0] ?? url;
  }
}

function PreviewArtwork({
  preset,
  domain,
}: {
  preset?: PreviewPreset;
  domain: string;
}) {
  if (preset === 'shadcn') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-zinc-100 p-4 dark:bg-[#09090b]">
        <div className="w-full max-w-[230px] rounded-lg border border-zinc-200 bg-white p-3 shadow-xs dark:border-white/10 dark:bg-black">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-white/[0.07]">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-900 dark:bg-white" />
              <span className="h-2 w-16 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            </div>
            <span className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">
              v4
            </span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-2 w-3/4 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-2 w-1/2 rounded-full bg-zinc-100 dark:bg-zinc-900" />
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="h-6 flex-1 rounded-md border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950" />
            <div className="flex h-6 items-center rounded-md bg-zinc-900 px-2.5 text-[10px] font-medium text-white dark:bg-white dark:text-black">
              Deploy
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (preset === 'radix') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-zinc-100 p-4 dark:bg-[#09090b]">
        <div className="flex w-full max-w-[230px] flex-col gap-2">
          <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-black">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="font-mono text-[10px] text-zinc-700 dark:text-zinc-300">
                aria-expanded=&quot;true&quot;
              </span>
            </div>
            <div className="flex h-4 w-7 items-center justify-end rounded-full bg-zinc-900 p-0.5 dark:bg-white">
              <span className="h-3 w-3 rounded-full bg-white dark:bg-black" />
            </div>
          </div>
          <div className="rounded-lg border border-dashed border-zinc-300 bg-white/80 p-2.5 dark:border-white/15 dark:bg-black/80">
            <div className="flex items-center justify-between text-[10px] text-zinc-500 dark:text-zinc-400">
              <span className="font-mono">Dialog.Portal</span>
              <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[9px] dark:bg-zinc-900">
                WAI-ARIA
              </span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              <div className="h-5 rounded border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950" />
              <div className="h-5 rounded border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950" />
              <div className="h-5 rounded border border-zinc-900/30 bg-zinc-900/5 dark:border-white/30 dark:bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (preset === 'aceternity') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-zinc-100 p-4 dark:bg-[#09090b]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.16),transparent_60%)]"
        />
        <div className="relative w-full max-w-[230px] rounded-xl border border-zinc-200 bg-white p-3 dark:border-white/15 dark:bg-black">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
              Spotlight Card
            </span>
          </div>
          <div className="mt-2.5 h-10 rounded-lg border border-zinc-200/80 bg-[linear-gradient(120deg,rgba(56,189,248,0.14),rgba(168,85,247,0.12),transparent)] dark:border-white/10" />
          <div className="mt-2 flex gap-1.5">
            <span className="h-1.5 w-12 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            <span className="h-1.5 w-8 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
      </div>
    );
  }

  if (preset === 'magicui') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-zinc-100 p-4 dark:bg-[#09090b]">
        <div className="grid w-full max-w-[230px] grid-cols-3 gap-1.5">
          <div className="col-span-2 flex h-14 flex-col justify-between rounded-lg border border-zinc-200 bg-white p-2 dark:border-white/10 dark:bg-black">
            <span className="h-1.5 w-10 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="h-1.5 flex-1 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            </div>
          </div>
          <div className="flex h-14 items-center justify-center rounded-lg border border-zinc-200 bg-white dark:border-white/10 dark:bg-black">
            <span className="h-5 w-5 rounded-md border border-zinc-300 dark:border-white/20" />
          </div>
          <div className="flex h-10 items-center justify-center rounded-lg border border-zinc-200 bg-white dark:border-white/10 dark:bg-black">
            <span className="font-mono text-[9px] text-zinc-500 dark:text-zinc-400">
              Dock
            </span>
          </div>
          <div className="col-span-2 flex h-10 items-center justify-between rounded-lg border border-zinc-200 bg-white px-2.5 dark:border-white/10 dark:bg-black">
            <span className="h-1.5 w-16 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            <span className="h-3 w-3 rounded-full bg-zinc-900 dark:bg-white" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-zinc-100 p-4 dark:bg-[#09090b]">
      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
        {domain}
      </span>
    </div>
  );
}

/** Two-column showcase grid container for visual library and resource cards inside MDX. */
export function ResourceGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="not-prose my-6 grid grid-cols-1 gap-5 md:grid-cols-2">
      {children}
    </div>
  );
}

/** Visual resource showcase card with 16:9 image/preview stage, link header, description, tags, install snippet, and bookmark. */
export function ResourceCard({
  id,
  title,
  url,
  description,
  tags,
  image,
  preview,
  install,
}: ResourceCardProps) {
  const domain = getDomain(url);
  const cardId = id ?? slugifyTitle(title);
  const { isSaved, toggleItem } = useSavedStack();
  const [copied, setCopied] = useState(false);
  const saved = isSaved(`card:${url}`);

  const handleCopyInstall = async () => {
    if (!install) return;
    await navigator.clipboard.writeText(install);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <article
      id={cardId}
      className="group flex scroll-mt-20 flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors duration-150 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-[#050505] dark:hover:border-white/[0.18]"
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title} website`}
        className="relative block aspect-video w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 focus-visible:outline-2 focus-visible:outline-zinc-900 dark:border-white/[0.08] dark:bg-[#09090b] dark:focus-visible:outline-white"
      >
        <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transform-none">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={`${title} website preview`}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <PreviewArtwork preset={preview} domain={domain} />
          )}
        </div>
      </a>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold tracking-tight text-zinc-900 transition-colors hover:text-zinc-600 focus-visible:underline dark:text-white dark:hover:text-zinc-300"
          >
            <span>{title}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-zinc-500" />
          </a>

          <button
            type="button"
            onClick={() =>
              toggleItem({
                id: `card:${url}`,
                title,
                url,
                subtitle: domain,
                install,
              })
            }
            aria-pressed={saved}
            aria-label={saved ? `Remove ${title} from saved stack` : `Save ${title} to stack`}
            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors focus-visible:outline-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white ${
              saved
                ? 'border-emerald-600/30 bg-emerald-600/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-400'
                : 'border-transparent text-zinc-400 hover:border-zinc-200 hover:bg-zinc-50 hover:text-zinc-700 dark:text-zinc-500 dark:hover:border-white/10 dark:hover:bg-white/[0.04] dark:hover:text-zinc-200'
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <p className="mt-2 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>

        {install && (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1.5 dark:border-white/[0.08] dark:bg-black">
            <div className="flex min-w-0 items-center gap-2">
              <Terminal
                className="h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-zinc-500"
                aria-hidden="true"
              />
              <code className="truncate font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
                {install}
              </code>
            </div>
            <button
              type="button"
              onClick={handleCopyInstall}
              aria-label={`Copy command ${install}`}
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-white dark:focus-visible:outline-white"
            >
              {copied ? (
                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
            </button>
          </div>
        )}

        {tags && tags.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

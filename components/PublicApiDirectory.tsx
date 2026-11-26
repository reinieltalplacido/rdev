'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Bookmark, RotateCcw, Search, X } from 'lucide-react';
import {
  PUBLIC_APIS,
  PUBLIC_API_CATEGORIES,
  type PublicApiAuth,
  type PublicApiCategory,
} from '@/lib/public-apis';
import { useSavedStack } from '@/components/SavedStackContext';

type CategoryFilter = 'All' | PublicApiCategory;
type AuthFilter = 'All' | PublicApiAuth;

const AUTH_OPTIONS: ReadonlyArray<{ value: AuthFilter; label: string }> = [
  { value: 'All', label: 'All Auth' },
  { value: 'No', label: 'No Auth' },
  { value: 'apiKey', label: 'API Key' },
  { value: 'OAuth', label: 'OAuth' },
];

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url.replace(/^https?:\/\//, '').split('/')[0] ?? url;
  }
}

function getAuthBadge(auth: PublicApiAuth): {
  label: string;
  className: string;
} {
  if (auth === 'No') {
    return {
      label: 'No Auth',
      className:
        'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-400',
    };
  }
  if (auth === 'apiKey') {
    return {
      label: 'API Key',
      className:
        'border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300',
    };
  }
  return {
    label: 'OAuth',
    className:
      'border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300',
  };
}

/** Searchable, category-filterable directory of public REST/GraphQL APIs. */
export function PublicApiDirectory() {
  const [query, setQuery] = useState(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') ?? '';
  });
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedAuth, setSelectedAuth] = useState<AuthFilter>('All');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const { isSaved, toggleItem } = useSavedStack();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable;
      if (isEditable) return;

      event.preventDefault();
      searchInputRef.current?.focus();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = new Map<PublicApiCategory, number>();
    for (const api of PUBLIC_APIS) {
      counts.set(api.category, (counts.get(api.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const filteredApis = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return PUBLIC_APIS.filter((api) => {
      if (selectedCategory !== 'All' && api.category !== selectedCategory) {
        return false;
      }
      if (selectedAuth !== 'All' && api.auth !== selectedAuth) {
        return false;
      }
      if (!normalized) return true;

      return (
        api.name.toLowerCase().includes(normalized) ||
        api.description.toLowerCase().includes(normalized) ||
        api.category.toLowerCase().includes(normalized) ||
        api.url.toLowerCase().includes(normalized)
      );
    });
  }, [query, selectedCategory, selectedAuth]);

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedCategory !== 'All' ||
    selectedAuth !== 'All';

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedAuth('All');
  };

  return (
    <div className="not-prose my-6 space-y-5">
      {/* Search & Auth Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-white/[0.08] dark:bg-[#050505]">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && query) {
                  e.stopPropagation();
                  setQuery('');
                }
              }}
              aria-label="Search public APIs"
              placeholder="Search APIs by name, category, or use case..."
              className="h-11 w-full rounded-lg border border-zinc-200 bg-zinc-50/70 pr-10 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:border-zinc-400 focus-visible:outline-none dark:border-white/[0.08] dark:bg-black dark:text-white dark:placeholder:text-zinc-500 dark:focus-visible:border-white/25"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:outline-2 focus-visible:outline-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-200 dark:focus-visible:outline-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-500"
              >
                /
              </kbd>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter by authentication type"
            className="grid grid-cols-4 gap-1 rounded-lg border border-zinc-200 bg-zinc-50/70 p-1 sm:flex sm:items-center dark:border-white/[0.08] dark:bg-black"
          >
            {AUTH_OPTIONS.map((option) => {
              const active = selectedAuth === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedAuth(option.value)}
                  className={`inline-flex min-h-[36px] items-center justify-center rounded-md px-2.5 py-1 text-[12px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white ${
                    active
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-black'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Pills */}
        <div
          role="group"
          aria-label="Filter by API category"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[12px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white ${
              selectedCategory === 'All'
                ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-black'
                : 'border-zinc-200 bg-zinc-50/70 text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-black dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white'
            }`}
          >
            <span>All</span>
            <span
              className={`font-mono text-[10px] ${
                selectedCategory === 'All'
                  ? 'text-zinc-300 dark:text-zinc-600'
                  : 'text-zinc-400 dark:text-zinc-500'
              }`}
            >
              {PUBLIC_APIS.length}
            </span>
          </button>

          {PUBLIC_API_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count = categoryCounts.get(category) ?? 0;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[12px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white ${
                  active
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-black'
                    : 'border-zinc-200 bg-zinc-50/70 text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-black dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[10px] ${
                    active
                      ? 'text-zinc-300 dark:text-zinc-600'
                      : 'text-zinc-400 dark:text-zinc-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between gap-3 px-0.5 text-[12px] text-zinc-500 dark:text-zinc-400">
        <p className="font-mono">
          Showing {filteredApis.length} of {PUBLIC_APIS.length} APIs
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-white dark:focus-visible:outline-white"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* API Cards Grid */}
      {filteredApis.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200 bg-white px-6 py-12 text-center dark:border-white/[0.1] dark:bg-[#050505]">
          <p className="text-[14px] font-semibold text-zinc-900 dark:text-white">
            No matching APIs found
          </p>
          <p className="mt-1 max-w-sm text-[13px] text-zinc-500 dark:text-zinc-400">
            Try another keyword, switch categories, or clear your authentication filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-zinc-900 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:outline-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Show all APIs</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {filteredApis.map((api) => {
            const domain = getDomain(api.url);
            const authBadge = getAuthBadge(api.auth);
            const itemId = `api:${api.category}:${api.name}`;
            const saved = isSaved(itemId);
            return (
              <article
                key={`${api.category}-${api.name}`}
                className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-colors duration-150 hover:border-zinc-300 hover:bg-zinc-50/70 dark:border-white/[0.08] dark:bg-[#050505] dark:hover:border-white/[0.18] dark:hover:bg-[#0a0a0c]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <a
                        href={api.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex max-w-full items-center gap-1.5 text-[14.5px] font-semibold tracking-tight text-zinc-900 transition-colors hover:text-zinc-600 focus-visible:underline dark:text-white dark:hover:text-zinc-300"
                      >
                        <span className="truncate">{api.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-zinc-500" />
                      </a>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                        {domain}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        toggleItem({
                          id: itemId,
                          title: api.name,
                          url: api.url,
                          subtitle: `${api.category} · ${authBadge.label}`,
                        })
                      }
                      aria-pressed={saved}
                      aria-label={saved ? `Remove ${api.name} from saved stack` : `Save ${api.name} to stack`}
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors focus-visible:outline-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white ${
                        saved
                          ? 'border-emerald-600/30 bg-emerald-600/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-400'
                          : 'border-transparent text-zinc-400 hover:border-zinc-200 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-500 dark:hover:border-white/10 dark:hover:bg-white/[0.04] dark:hover:text-zinc-200'
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <p className="mt-2.5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {api.description}
                  </p>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-400">
                    {api.category}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-medium ${authBadge.className}`}
                  >
                    {authBadge.label}
                  </span>
                  {api.cors === 'Yes' && (
                    <span className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[10.5px] text-zinc-500 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-400">
                      CORS
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react';
import { Bookmark, Check, Copy, ExternalLink, Trash2, X } from 'lucide-react';

export interface SavedStackItem {
  id: string;
  title: string;
  url: string;
  subtitle?: string;
  install?: string;
}

const STORAGE_KEY = 'rdev-saved-items';
const CHANGE_EVENT = 'rdev-saved-change';

const EMPTY_ITEMS: SavedStackItem[] = [];
let cachedRaw: string | null | undefined;
let cachedParsed: SavedStackItem[] = EMPTY_ITEMS;

function readStorageSnapshot(): SavedStackItem[] {
  if (typeof window === 'undefined') return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_ITEMS;
      return EMPTY_ITEMS;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedParsed = Array.isArray(parsed) ? (parsed as SavedStackItem[]) : EMPTY_ITEMS;
    return cachedParsed;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerSnapshot(): SavedStackItem[] {
  return EMPTY_ITEMS;
}

function subscribeStorage(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function writeStorage(next: SavedStackItem[]) {
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedParsed = next;
  window.localStorage.setItem(STORAGE_KEY, raw);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

interface SavedStackContextValue {
  items: SavedStackItem[];
  isSaved: (id: string) => boolean;
  toggleItem: (item: SavedStackItem) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
}

const SavedStackContext = createContext<SavedStackContextValue>({
  items: EMPTY_ITEMS,
  isSaved: () => false,
  toggleItem: () => {},
  removeItem: () => {},
  clearAll: () => {},
});

export function SavedStackProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeStorage,
    readStorageSnapshot,
    getServerSnapshot
  );

  const isSaved = useCallback(
    (id: string) => items.some((entry) => entry.id === id),
    [items]
  );

  const toggleItem = useCallback((item: SavedStackItem) => {
    const current = readStorageSnapshot();
    const exists = current.some((entry) => entry.id === item.id);
    const next = exists
      ? current.filter((entry) => entry.id !== item.id)
      : [...current, item];
    writeStorage(next);
  }, []);

  const removeItem = useCallback((id: string) => {
    const current = readStorageSnapshot();
    writeStorage(current.filter((entry) => entry.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    writeStorage([]);
  }, []);

  return (
    <SavedStackContext.Provider
      value={{ items, isSaved, toggleItem, removeItem, clearAll }}
    >
      {children}
    </SavedStackContext.Provider>
  );
}

export function useSavedStack() {
  return useContext(SavedStackContext);
}

/** Floating Saved Stack drawer pill rendered only once the user saves at least one item. */
export function SavedStackDrawer() {
  const { items, removeItem, clearAll } = useSavedStack();
  const [open, setOpen] = useState(false);
  const [copiedMode, setCopiedMode] = useState<'markdown' | 'install' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (items.length === 0 && !open) return null;

  const installCommands = items
    .map((entry) => entry.install)
    .filter((cmd): cmd is string => Boolean(cmd));

  const handleCopyMarkdown = async () => {
    const md = items
      .map((entry) =>
        entry.install
          ? `- [${entry.title}](${entry.url}) — \`${entry.install}\``
          : `- [${entry.title}](${entry.url})`
      )
      .join('\n');
    await navigator.clipboard.writeText(md);
    setCopiedMode('markdown');
    setTimeout(() => setCopiedMode(null), 1600);
  };

  const handleCopyInstalls = async () => {
    if (installCommands.length === 0) return;
    await navigator.clipboard.writeText(installCommands.join('\n'));
    setCopiedMode('install');
    setTimeout(() => setCopiedMode(null), 1600);
  };

  return (
    <>
      {items.length > 0 && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open saved stack (${items.length} items)`}
          className="fixed right-4 bottom-4 z-40 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-zinc-300 bg-white/95 px-4 text-xs font-medium text-zinc-950 shadow-lg backdrop-blur-md transition-colors hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-white/[0.16] dark:bg-[#09090b]/95 dark:text-white dark:hover:border-white/30 dark:hover:bg-[#111114] dark:focus-visible:outline-white"
        >
          <Bookmark
            className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
          />
          <span>Saved</span>
          <span className="rounded-full bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-white dark:bg-white dark:text-black">
            {items.length}
          </span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Saved stack"
          className="fixed inset-0 z-50 flex items-end justify-end bg-black/55 backdrop-blur-xs sm:items-center sm:justify-center sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="flex max-h-[82vh] w-full flex-col overflow-hidden rounded-t-2xl border border-zinc-200 bg-white shadow-2xl sm:max-w-lg sm:rounded-2xl dark:border-white/[0.12] dark:bg-[#050505]">
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Bookmark
                  className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <h2 className="text-sm font-semibold text-zinc-950 dark:text-white">
                  Saved Stack ({items.length})
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close saved stack"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white dark:focus-visible:outline-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-zinc-200/80 dark:divide-white/[0.07]">
              {items.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
                  Your saved stack is empty.
                </p>
              ) : (
                items.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-start justify-between gap-3 px-5 py-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-950 hover:underline dark:text-white"
                      >
                        <span className="truncate">{entry.title}</span>
                        <ExternalLink className="h-3 w-3 shrink-0 text-zinc-400" />
                      </a>
                      {entry.subtitle && (
                        <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {entry.subtitle}
                        </p>
                      )}
                      {entry.install && (
                        <p className="mt-1.5 truncate rounded border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[11px] text-zinc-700 dark:border-white/[0.08] dark:bg-black dark:text-zinc-300">
                          {entry.install}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(entry.id)}
                      aria-label={`Remove ${entry.title}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/[0.06] dark:hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 bg-zinc-50/80 px-5 py-3 dark:border-white/[0.08] dark:bg-[#080808]">
                <button
                  type="button"
                  onClick={() => {
                    clearAll();
                    setOpen(false);
                  }}
                  className="inline-flex min-h-[36px] items-center rounded-md px-2.5 text-xs font-medium text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
                >
                  Clear all
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  {installCommands.length > 0 && (
                    <button
                      type="button"
                      onClick={handleCopyInstalls}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-900 hover:bg-zinc-100 dark:border-white/[0.14] dark:bg-black dark:text-zinc-100 dark:hover:bg-[#111111]"
                    >
                      {copiedMode === 'install' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {copiedMode === 'install' ? 'Copied' : 'Copy installs'}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyMarkdown}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                  >
                    {copiedMode === 'markdown' ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {copiedMode === 'markdown' ? 'Copied' : 'Copy Markdown'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

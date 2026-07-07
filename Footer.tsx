"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, CornerDownLeft, History, TrendingUp } from "lucide-react";
import { buildSearchIndex, searchEntries, POPULAR_SEARCHES, type SearchEntry } from "@/lib/search";
import { getSearchHistory, recordSearch } from "@/lib/storage";
import { track } from "@/lib/analytics";
import { Icon } from "@/components/Icon";

export function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const index = useMemo(() => buildSearchIndex(), []);
  const results = useMemo(() => searchEntries(index, query, 8), [index, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setHistory(getSearchHistory());
      setTimeout(() => inputRef.current?.focus(), 10);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
    if (query.trim().length > 2 && results.length === 0) {
      track("search_no_results", { query: query.trim() });
    }
  }, [query, results.length]);

  const go = useCallback(
    (entry: SearchEntry) => {
      if (query.trim()) recordSearch(query);
      track("search_query", { query: query.trim() || entry.name, result: entry.slug });
      onClose();
      router.push(entry.href);
    },
    [query, onClose, router]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, results.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      } else if (e.key === "Enter" && results[active]) {
        e.preventDefault();
        go(results[active]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, results, active, go, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/30 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search tools"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools, calculators, generators, and tests..."
            className="w-full bg-transparent py-3.5 text-[15px] outline-none placeholder:text-faint"
            aria-label="Search"
          />
          <kbd className="shrink-0">esc</kbd>
        </div>

        <div className="max-h-[50vh] overflow-y-auto p-2">
          {query.trim() === "" ? (
            <>
              {history.length > 0 && (
                <>
                  <p className="eyebrow px-3 pb-1 pt-2">Recent searches</p>
                  {history.slice(0, 4).map((h) => (
                    <button
                      key={h}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-ink-soft hover:bg-bg"
                      onClick={() => setQuery(h)}
                    >
                      <History className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
                      {h}
                    </button>
                  ))}
                </>
              )}
              <p className="eyebrow px-3 pb-1 pt-2">Popular searches</p>
              {POPULAR_SEARCHES.map((p) => (
                <button
                  key={p}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-ink-soft hover:bg-bg"
                  onClick={() => setQuery(p)}
                >
                  <TrendingUp className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
                  {p}
                </button>
              ))}
            </>
          ) : results.length === 0 ? (
            <div className="px-3 py-8 text-center">
              <p className="text-sm text-ink-soft">No tools match &ldquo;{query}&rdquo;</p>
              <p className="mt-1 text-xs text-muted">
                Try a different term, or{" "}
                <a href="/contact" className="text-accent underline underline-offset-2">suggest this tool</a> — we add new ones regularly.
              </p>
            </div>
          ) : (
            results.map((r, i) => (
              <button
                key={`${r.type}-${r.slug}`}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left ${i === active ? "bg-bg" : "hover:bg-bg"}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(r)}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-ink-soft">
                  <Icon name={r.icon} className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink">{r.name}</span>
                  <span className="block truncate text-xs text-muted">{r.description}</span>
                </span>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-faint">
                  {r.type === "category" ? "category" : ""}
                </span>
                {i === active && <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-faint" aria-hidden="true" />}
              </button>
            ))
          )}
        </div>

        <div className="flex items-center gap-4 border-t border-border px-4 py-2.5 text-xs text-muted">
          <span className="flex items-center gap-1.5"><kbd>↑↓</kbd> navigate</span>
          <span className="flex items-center gap-1.5"><kbd>↵</kbd> open</span>
          <span className="flex items-center gap-1.5"><kbd>esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}

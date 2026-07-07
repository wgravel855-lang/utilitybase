"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { buildSearchIndex, searchEntries } from "@/lib/search";
import { Icon } from "@/components/Icon";

export function SearchResults() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const index = useMemo(() => buildSearchIndex(), []);
  const results = useMemo(() => searchEntries(index, q, 20), [index, q]);

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">
        {q ? <>Search results for &ldquo;{q}&rdquo;</> : "Search"}
      </h1>
      {!q && <p className="mt-3 text-sm text-muted">Type in the search bar above (or press ⌘K) to find a tool.</p>}
      {q && results.length === 0 && (
        <div className="mt-6 rounded-xl border border-border bg-surface p-8 text-center">
          <p className="text-ink-soft">No tools match that search.</p>
          <p className="mt-1 text-sm text-muted">
            Try different keywords, or <Link href="/contact" className="text-accent underline underline-offset-2">suggest this tool</Link> — we add new ones regularly.
          </p>
        </div>
      )}
      <div className="mt-6 space-y-2">
        {results.map((r) => (
          <Link
            key={`${r.type}-${r.slug}`}
            href={r.href}
            className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg text-ink-soft">
              <Icon name={r.icon} className="h-4.5 w-4.5" />
            </span>
            <span className="min-w-0">
              <span className="block font-medium text-ink">{r.name}</span>
              <span className="block truncate text-sm text-muted">{r.description}</span>
            </span>
            {r.type === "category" && (
              <span className="ml-auto shrink-0 font-mono text-[10px] uppercase tracking-wider text-faint">category</span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}

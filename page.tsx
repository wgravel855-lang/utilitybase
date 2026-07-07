"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getRecentToolSlugs } from "@/lib/storage";
import { History } from "lucide-react";

export function RecentlyUsed({ names }: { names: Record<string, string> }) {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    const load = () => setSlugs(getRecentToolSlugs().filter((s) => names[s]).slice(0, 6));
    load();
    window.addEventListener("ub:storage", load);
    return () => window.removeEventListener("ub:storage", load);
  }, [names]);

  if (slugs.length === 0) return null;

  return (
    <div className="mx-auto mt-6 flex max-w-xl flex-wrap items-center justify-center gap-2">
      <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-faint">
        <History className="h-3 w-3" aria-hidden="true" /> Recent
      </span>
      {slugs.map((s) => (
        <Link
          key={s}
          href={`/tools/${s}`}
          className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-ink-soft transition-colors hover:border-border-strong hover:text-ink"
        >
          {names[s]}
        </Link>
      ))}
    </div>
  );
}

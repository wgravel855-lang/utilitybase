"use client";

import { Search } from "lucide-react";

export function HeroSearch() {
  const open = () => window.dispatchEvent(new CustomEvent("ub:open-search"));
  return (
    <button
      onClick={open}
      className="group mx-auto flex w-full max-w-xl items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 text-left shadow-sm transition-all hover:border-border-strong hover:shadow-md"
      aria-label="Search tools, calculators, generators, and tests"
    >
      <Search className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-accent" aria-hidden="true" />
      <span className="flex-1 truncate text-[15px] text-faint">
        Search tools, calculators, generators, and tests...
      </span>
      <kbd className="shrink-0">⌘K</kbd>
    </button>
  );
}

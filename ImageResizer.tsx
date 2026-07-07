"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X, LayoutGrid } from "lucide-react";
import { categories } from "@/data/categories";

export function Header({ onOpenSearch }: { onOpenSearch: () => void }) {
  const [open, setOpen] = useState(false);
  const [catsOpen, setCatsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-ink">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent text-white">
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          UtilityBase
        </Link>

        <nav className="ml-4 hidden items-center gap-1 md:flex" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={() => setCatsOpen(true)}
            onMouseLeave={() => setCatsOpen(false)}
          >
            <button
              className="rounded-md px-3 py-1.5 text-sm text-ink-soft hover:bg-surface hover:text-ink"
              aria-expanded={catsOpen}
              onClick={() => setCatsOpen((v) => !v)}
            >
              Categories
            </button>
            {catsOpen && (
              <div className="absolute left-0 top-full w-64 rounded-xl border border-border bg-surface p-2 shadow-lg">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/category/${c.slug}`}
                    className="block rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-bg hover:text-ink"
                    onClick={() => setCatsOpen(false)}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/#popular" className="rounded-md px-3 py-1.5 text-sm text-ink-soft hover:bg-surface hover:text-ink">
            Popular
          </Link>
          <Link href="/#new" className="rounded-md px-3 py-1.5 text-sm text-ink-soft hover:bg-surface hover:text-ink">
            New
          </Link>
          <Link href="/guides" className="rounded-md px-3 py-1.5 text-sm text-ink-soft hover:bg-surface hover:text-ink">
            Guides
          </Link>
          <Link href="/about" className="rounded-md px-3 py-1.5 text-sm text-ink-soft hover:bg-surface hover:text-ink">
            About
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-border-strong hover:text-ink"
            aria-label="Search tools"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Search tools...</span>
            <kbd className="hidden sm:inline">⌘K</kbd>
          </button>
          <button
            className="rounded-md p-2 text-ink-soft hover:bg-surface md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-surface px-4 py-3 md:hidden" aria-label="Mobile">
          <p className="eyebrow mb-2 mt-1">Categories</p>
          <div className="grid grid-cols-2 gap-1">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-bg"
                onClick={() => setOpen(false)}
              >
                {c.name}
              </Link>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1 border-t border-border pt-2">
            <Link href="/guides" className="rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-bg" onClick={() => setOpen(false)}>Guides</Link>
            <Link href="/about" className="rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-bg" onClick={() => setOpen(false)}>About</Link>
            <Link href="/favorites" className="rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-bg" onClick={() => setOpen(false)}>Favorites</Link>
            <Link href="/contact" className="rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-bg" onClick={() => setOpen(false)}>Contact</Link>
          </div>
        </nav>
      )}
    </header>
  );
}

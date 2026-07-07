import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { guides } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";
import { readingMinutes } from "@/lib/guides-utils";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = pageMetadata({
  title: "Guides — how to use browser tools effectively",
  description: "Step-by-step guides for testing your hardware, working with text, and getting the most out of free browser tools.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ name: "Guides" }]} />
      <h1 className="text-3xl font-semibold tracking-tight">Guides</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
        Practical, step-by-step walkthroughs for common tasks — from checking a used monitor for dead pixels to writing to a strict character limit.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="group rounded-xl border border-border bg-surface p-5 transition-all hover:border-border-strong hover:shadow-sm">
            <BookOpen className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 className="mt-3 font-medium text-ink">{g.title}</h2>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{g.description}</p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-faint">{readingMinutes(g)} min read</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

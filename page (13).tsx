import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchResults } from "./SearchResults";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Search tools",
  description: "Search every free browser tool on UtilityBase — screen tests, text utilities, calculators, generators, and more.",
  path: "/search",
});

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Suspense fallback={<p className="text-sm text-muted">Loading search…</p>}>
        <SearchResults />
      </Suspense>
    </div>
  );
}

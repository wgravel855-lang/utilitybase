import Link from "next/link";
import { getPopularTools } from "@/lib/tools";
import { ToolCard } from "@/components/ToolCard";

export default function NotFound() {
  const popular = getPopularTools(4);
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">This page doesn&apos;t exist</h1>
      <p className="mx-auto mt-3 max-w-md text-[15px] text-muted">
        The link may be outdated, or the tool may have moved. Try the search (⌘K) or one of these popular tools instead.
      </p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-ink-soft">
        Back to home
      </Link>
      <div className="mt-10 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
        {popular.map((t) => (
          <ToolCard key={t.slug} tool={t} showBadges={false} />
        ))}
      </div>
    </div>
  );
}

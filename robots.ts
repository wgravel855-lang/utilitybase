import Link from "next/link";
import { Icon } from "@/components/Icon";
import { getCategory } from "@/data/categories";
import { isNewTool } from "@/lib/tools";
import type { Tool } from "@/types";

export function ToolCard({ tool, showBadges = true }: { tool: Tool; showBadges?: boolean }) {
  const category = getCategory(tool.category);
  const isNew = isNewTool(tool);
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex flex-col rounded-xl border border-border bg-surface p-4 transition-all hover:border-border-strong hover:shadow-sm"
    >
      <div className="flex items-start justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-ink-soft transition-colors group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent">
          <Icon name={tool.icon} className="h-4.5 w-4.5" />
        </span>
        {showBadges && (
          <span className="flex gap-1.5">
            {tool.sponsored && (
              <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">Sponsored</span>
            )}
            {tool.popularityScore >= 85 && !tool.sponsored && (
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">Popular</span>
            )}
            {isNew && (
              <span className="rounded-full border border-accent-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">New</span>
            )}
          </span>
        )}
      </div>
      <h3 className="mt-3 font-medium text-ink">{tool.name}</h3>
      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{tool.shortDescription}</p>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-faint">{category?.name}</p>
    </Link>
  );
}

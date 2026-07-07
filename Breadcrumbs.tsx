"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { isFavorite, toggleFavorite } from "@/lib/storage";
import { track } from "@/lib/analytics";

export function FavoriteButton({ slug }: { slug: string }) {
  const [fav, setFav] = useState(false);
  useEffect(() => setFav(isFavorite(slug)), [slug]);

  return (
    <button
      onClick={() => {
        const added = toggleFavorite(slug);
        setFav(added);
        track(added ? "favorite_added" : "favorite_removed", { tool: slug });
      }}
      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm transition-colors ${
        fav
          ? "border-accent-border bg-accent-soft text-accent"
          : "border-border bg-surface text-ink-soft hover:border-border-strong"
      }`}
      aria-pressed={fav}
      aria-label={fav ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart className={`h-4 w-4 ${fav ? "fill-current" : ""}`} aria-hidden="true" />
      {fav ? "Saved" : "Save"}
    </button>
  );
}

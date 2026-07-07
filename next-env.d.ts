import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Favorites } from "./Favorites";

export const metadata: Metadata = pageMetadata({
  title: "Your favorite tools",
  description: "Quick access to the UtilityBase tools you've saved. Favorites are stored locally in your browser.",
  path: "/favorites",
});

export default function FavoritesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ name: "Favorites" }]} />
      <h1 className="text-3xl font-semibold tracking-tight">Favorites</h1>
      <p className="mt-2 text-sm text-muted">Saved in your browser — private to this device.</p>
      <div className="mt-8">
        <Favorites />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { categories } from "@/data/categories";
import { guides } from "@/data/guides";
import { getToolsByCategory } from "@/lib/tools";

export const metadata: Metadata = pageMetadata({
  title: "Sitemap — every page on UtilityBase",
  description: "A complete list of every tool, category, and guide on UtilityBase.",
  path: "/site-map",
});

export default function SiteMapPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ name: "Sitemap" }]} />
      <h1 className="text-3xl font-semibold tracking-tight">Sitemap</h1>

      <section className="mt-8">
        <h2 className="eyebrow">Pages</h2>
        <ul className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
          {[["/", "Home"], ["/guides", "Guides"], ["/about", "About"], ["/contact", "Contact"], ["/favorites", "Favorites"], ["/search", "Search"], ["/privacy", "Privacy Policy"], ["/terms", "Terms of Use"], ["/disclaimer", "Disclaimer"]].map(([href, name]) => (
            <li key={href}><Link href={href} className="text-ink-soft hover:text-accent">{name}</Link></li>
          ))}
        </ul>
      </section>

      {categories.map((c) => (
        <section key={c.slug} className="mt-8">
          <h2 className="eyebrow">
            <Link href={`/category/${c.slug}`} className="hover:text-accent">{c.name}</Link>
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
            {getToolsByCategory(c.slug).map((t) => (
              <li key={t.slug}><Link href={`/tools/${t.slug}`} className="text-ink-soft hover:text-accent">{t.name}</Link></li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-8">
        <h2 className="eyebrow">Guides</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {guides.map((g) => (
            <li key={g.slug}><Link href={`/guides/${g.slug}`} className="text-ink-soft hover:text-accent">{g.title}</Link></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

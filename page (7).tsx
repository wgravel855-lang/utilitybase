import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { categories, getCategory } from "@/data/categories";
import { getToolsByCategory, getPublishedTools } from "@/lib/tools";
import { getActiveSponsoredListings } from "@/data/sponsored";
import { pageMetadata, jsonLd, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolCard } from "@/components/ToolCard";
import { AdSlot } from "@/components/ads/AdSlot";
import { Icon } from "@/components/Icon";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return pageMetadata({
    title: category.seoTitle,
    description: category.seoDescription,
    path: `/category/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const tools = getToolsByCategory(category.slug);
  const popular = [...tools].sort((a, b) => b.popularityScore - a.popularityScore).slice(0, 3);
  const newest = [...tools].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3);
  const others = categories.filter((c) => c.slug !== category.slug).slice(0, 4);
  const sponsored = getActiveSponsoredListings("category", category.slug);
  const sponsoredTools = sponsored
    .map((s) => getPublishedTools().find((t) => t.slug === s.toolSlug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .map((t) => ({ ...t, sponsored: true }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: category.name, path: `/category/${category.slug}` },
            ])
          ),
        }}
      />
      {category.faq.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(category.faq)) }} />
      )}

      <Breadcrumbs items={[{ name: category.name }]} />

      <div className="max-w-3xl">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-accent">
          <Icon name={category.icon} className="h-5 w-5" />
        </span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">{category.name}</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{category.intro}</p>
      </div>

      {sponsoredTools.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sponsoredTools.map((t) => (
            <ToolCard key={`sp-${t.slug}`} tool={t} />
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <ToolCard key={t.slug} tool={t} />
        ))}
      </div>

      <div className="mt-10">
        <AdSlot variant="inline" />
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section>
          <p className="eyebrow">Most used</p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight">Popular in {category.name.toLowerCase()}</h2>
          <ul className="mt-3 space-y-2">
            {popular.map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="group flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm transition-colors hover:border-border-strong">
                  <span className="font-medium text-ink">{t.name}</span>
                  <ArrowRight className="ml-auto h-3.5 w-3.5 text-faint transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <p className="eyebrow">Fresh</p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight">Newest additions</h2>
          <ul className="mt-3 space-y-2">
            {newest.map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="group flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm transition-colors hover:border-border-strong">
                  <span className="font-medium text-ink">{t.name}</span>
                  <ArrowRight className="ml-auto h-3.5 w-3.5 text-faint transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {category.faq.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight">Frequently asked questions</h2>
          <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface">
            {category.faq.map((f, i) => (
              <details key={i} className="group px-5 py-4">
                <summary className="cursor-pointer list-none font-medium text-ink">{f.question}</summary>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Explore other categories</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="group rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-ink-soft group-hover:text-accent">
                <Icon name={c.icon} className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-sm font-medium">{c.name}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-muted">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

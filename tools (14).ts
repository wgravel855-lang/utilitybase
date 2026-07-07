import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { getPublishedTools, getToolBySlug, getRelatedTools } from "@/lib/tools";
import { getCategory } from "@/data/categories";
import { pageMetadata, jsonLd, breadcrumbSchema, faqSchema, webApplicationSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolLoader } from "@/components/tools/ToolLoader";
import { ToolCard } from "@/components/ToolCard";
import { FavoriteButton } from "@/components/FavoriteButton";
import { ShareButton } from "@/components/ShareButton";
import { FeedbackButtons } from "@/components/FeedbackButtons";
import { AdSlot } from "@/components/ads/AdSlot";

export function generateStaticParams() {
  return getPublishedTools().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return pageMetadata({
    title: tool.seoTitle,
    description: tool.seoDescription,
    path: `/tools/${tool.slug}`,
  });
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();
  const category = getCategory(tool.category);
  const related = getRelatedTools(tool, 6);
  const updated = new Date(tool.updatedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: category?.name ?? "Tools", path: `/category/${tool.category}` },
              { name: tool.name, path: `/tools/${tool.slug}` },
            ])
          ),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webApplicationSchema(tool)) }} />
      {tool.faq.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(tool.faq)) }} />
      )}

      <Breadcrumbs
        items={[
          { name: category?.name ?? "Tools", href: `/category/${tool.category}` },
          { name: tool.name },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="eyebrow">{category?.name}</p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight">{tool.name}</h1>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{tool.shortDescription}</p>
              <p className="mt-2 font-mono text-xs text-faint">Updated {updated}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <FavoriteButton slug={tool.slug} />
              <ShareButton title={tool.name} />
            </div>
          </div>

          {/* The tool itself */}
          <div className="mt-6">
            <ToolLoader slug={tool.slug} />
          </div>

          <div className="mt-8">
            <AdSlot variant="below-tool" />
          </div>

          {/* Instructions */}
          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">How to use the {tool.name.toLowerCase()}</h2>
            <ol className="mt-4 space-y-3">
              {tool.instructions.map((step, i) => (
                <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-xs font-semibold text-accent">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          {/* Use cases */}
          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">Common uses</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {tool.useCases.map((u, i) => (
                <li key={i} className="flex gap-2 text-[15px] leading-relaxed text-ink-soft">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {u}
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-10">
            <AdSlot variant="inline" />
          </div>

          {/* FAQ */}
          {tool.faq.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-semibold tracking-tight">Frequently asked questions</h2>
              <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface">
                {tool.faq.map((f, i) => (
                  <details key={i} className="group px-5 py-4">
                    <summary className="cursor-pointer list-none font-medium text-ink marker:hidden">
                      {f.question}
                    </summary>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* SEO section */}
          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">About this tool</h2>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-soft">
              <p>{tool.longDescription}</p>
              <p>
                Like everything on UtilityBase, the {tool.name.toLowerCase()} runs entirely in your browser — nothing you enter is uploaded or stored on a server. It&apos;s free to use with no account required. Browse more {category?.name.toLowerCase()}{" "}
                <Link href={`/category/${tool.category}`} className="text-accent underline underline-offset-2">here</Link>.
              </p>
            </div>
          </section>

          {/* Feedback */}
          <div className="mt-10">
            <FeedbackButtons slug={tool.slug} />
          </div>

          {/* Related */}
          {related.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-semibold tracking-tight">Related tools</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((t) => (
                  <ToolCard key={t.slug} tool={t} showBadges={false} />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-20">
            <AdSlot variant="sidebar" />
          </div>
        </aside>
      </div>
    </div>
  );
}

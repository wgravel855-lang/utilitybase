import Link from "next/link";
import { ArrowRight, Zap, Lock, MousePointerClick, BadgeCheck } from "lucide-react";
import { HeroSearch } from "@/components/HeroSearch";
import { RecentlyUsed } from "@/components/RecentlyUsed";
import { ToolCard } from "@/components/ToolCard";
import { AdSlot } from "@/components/ads/AdSlot";
import { Icon } from "@/components/Icon";
import { categories } from "@/data/categories";
import { getPopularTools, getRecentTools, getCategoryToolCount, getPublishedTools } from "@/lib/tools";

export default function HomePage() {
  const popular = getPopularTools(12);
  const recent = getRecentTools(4);
  const names = Object.fromEntries(getPublishedTools().map((t) => [t.slug, t.name]));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="dot-grid absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <p className="eyebrow">Free · No sign-up · Runs in your browser</p>
          <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Every tool you need, right in your browser.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
            Screen tests, device checks, text utilities, calculators, and generators — all free, all instant, and your data never leaves your device.
          </p>
          <div className="mt-8">
            <HeroSearch />
          </div>
          <RecentlyUsed names={names} />
        </div>
      </section>

      {/* Popular tools */}
      <section id="popular" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Most used</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">Popular tools</h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((t) => (
            <ToolCard key={t.slug} tool={t} />
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AdSlot variant="banner" />
      </div>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="eyebrow">Browse</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">Tools by category</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="group rounded-xl border border-border bg-surface p-5 transition-all hover:border-border-strong hover:shadow-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg text-ink-soft transition-colors group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent">
                <Icon name={c.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-3 flex items-center gap-1 font-medium text-ink">
                {c.name}
                <ArrowRight className="h-3.5 w-3.5 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{c.description}</p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-faint">{getCategoryToolCount(c.slug)} tools</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Recently added */}
      <section id="new" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
        <p className="eyebrow">Fresh</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">Recently added</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recent.map((t) => (
            <ToolCard key={t.slug} tool={t} />
          ))}
        </div>
      </section>

      {/* Why UtilityBase */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="eyebrow">Why UtilityBase</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">Simple tools, done right</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Zap className="h-5 w-5 text-accent" aria-hidden="true" />
              <h3 className="mt-3 font-medium">Instant</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">Every tool loads fast and works immediately. No installs, no waiting, no setup screens.</p>
            </div>
            <div>
              <Lock className="h-5 w-5 text-accent" aria-hidden="true" />
              <h3 className="mt-3 font-medium">Private by design</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">Tools run entirely in your browser. Your text, images, and mic or camera streams are never uploaded.</p>
            </div>
            <div>
              <MousePointerClick className="h-5 w-5 text-accent" aria-hidden="true" />
              <h3 className="mt-3 font-medium">No accounts</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">Nothing to sign up for and nothing to subscribe to. Open a tool, use it, close the tab.</p>
            </div>
            <div>
              <BadgeCheck className="h-5 w-5 text-accent" aria-hidden="true" />
              <h3 className="mt-3 font-medium">Actually useful</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">Each tool is built to solve a real task well — with clear instructions, sensible defaults, and no clutter.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h2 className="text-xl font-semibold tracking-tight">Free online tools that work in your browser</h2>
        <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-soft">
          <p>
            UtilityBase is a growing collection of free browser-based utilities for everyday tasks. Test your hardware with the <Link href="/tools/keyboard-tester" className="text-accent underline underline-offset-2">keyboard tester</Link>, <Link href="/tools/microphone-tester" className="text-accent underline underline-offset-2">microphone tester</Link>, or <Link href="/tools/dead-pixel-test" className="text-accent underline underline-offset-2">dead pixel test</Link>. Work with text using the <Link href="/tools/word-counter" className="text-accent underline underline-offset-2">word counter</Link> and case converter. Generate secure <Link href="/tools/password-generator" className="text-accent underline underline-offset-2">passwords</Link>, random numbers, and UUIDs, or handle quick math with the <Link href="/tools/percentage-calculator" className="text-accent underline underline-offset-2">percentage calculator</Link>.
          </p>
          <p>
            Everything here runs client-side using standard web APIs, which means your data stays on your device and the tools keep working even on a slow connection once the page loads. There&apos;s no account to create and no software to install — just open the tool you need and get on with your day.
          </p>
        </div>
      </section>
    </>
  );
}

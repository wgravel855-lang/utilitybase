import Link from "next/link";
import { categories } from "@/data/categories";
import { getPopularTools } from "@/lib/tools";
import { NewsletterField } from "@/components/NewsletterField";

export function Footer() {
  const popular = getPopularTools(6);
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <p className="font-semibold tracking-tight">UtilityBase</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              Everyday browser tools, all in one place. No downloads, accounts, or clutter — and your data never leaves your device.
            </p>
            <div className="mt-5">
              <p className="eyebrow mb-2">Stay updated</p>
              <NewsletterField />
            </div>
          </div>
          <div>
            <p className="eyebrow mb-3">Categories</p>
            <ul className="space-y-2 text-sm">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`} className="text-ink-soft hover:text-ink">{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-3">Popular tools</p>
            <ul className="space-y-2 text-sm">
              {popular.map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="text-ink-soft hover:text-ink">{t.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-3">Company</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-ink-soft hover:text-ink">About</Link></li>
              <li><Link href="/guides" className="text-ink-soft hover:text-ink">Guides</Link></li>
              <li><Link href="/contact" className="text-ink-soft hover:text-ink">Contact</Link></li>
              <li><Link href="/favorites" className="text-ink-soft hover:text-ink">Favorites</Link></li>
            </ul>
            <p className="eyebrow mb-3 mt-6">Legal</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="text-ink-soft hover:text-ink">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-ink-soft hover:text-ink">Terms of Use</Link></li>
              <li><Link href="/disclaimer" className="text-ink-soft hover:text-ink">Disclaimer</Link></li>
              <li><Link href="/site-map" className="text-ink-soft hover:text-ink">Sitemap</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} UtilityBase. All tools run locally in your browser.</p>
          <p className="font-mono">made for the everyday tab</p>
        </div>
      </div>
    </footer>
  );
}

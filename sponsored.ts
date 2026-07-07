import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: "The terms that govern your use of UtilityBase and its free browser tools.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ name: "Terms of Use" }]} />
      <h1 className="text-3xl font-semibold tracking-tight">Terms of Use</h1>
      <p className="mt-2 font-mono text-xs text-faint">Last updated: July 2026</p>
      <div className="mt-6 space-y-6 text-[15px] leading-relaxed text-ink-soft">
        <section>
          <h2 className="text-lg font-semibold text-ink">Acceptance</h2>
          <p className="mt-2">By using UtilityBase, you agree to these terms. If you don&apos;t agree, please don&apos;t use the site.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">Use of the tools</h2>
          <p className="mt-2">The tools are provided free of charge for personal and commercial use. You may not attempt to disrupt the site, scrape it at abusive volumes, or use it for unlawful purposes.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">No warranty</h2>
          <p className="mt-2">The tools are provided &ldquo;as is&rdquo; without warranties of any kind. While we work to keep results accurate, we don&apos;t guarantee that any tool is error-free or fit for a particular purpose. Verify results independently before relying on them for anything important.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">Limitation of liability</h2>
          <p className="mt-2">To the maximum extent permitted by law, UtilityBase is not liable for any damages arising from your use of, or inability to use, the site or its tools.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">Changes</h2>
          <p className="mt-2">We may update these terms from time to time. Continued use of the site after changes means you accept the updated terms.</p>
        </section>
      </div>
    </div>
  );
}

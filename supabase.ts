import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How UtilityBase handles data: tools run locally in your browser, and we collect only anonymous usage analytics.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ name: "Privacy Policy" }]} />
      <h1 className="text-3xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 font-mono text-xs text-faint">Last updated: July 2026</p>
      <div className="mt-6 space-y-6 text-[15px] leading-relaxed text-ink-soft">
        <section>
          <h2 className="text-lg font-semibold text-ink">Tool data stays on your device</h2>
          <p className="mt-2">All tools on UtilityBase run client-side in your browser. Text you paste, images you upload, numbers you enter, and audio or video streams from your microphone and camera are processed locally and are never transmitted to or stored on our servers. When you close the tab, that data is gone unless you chose to download a result.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">Local storage</h2>
          <p className="mt-2">To make the site more useful, we store a few things in your browser&apos;s localStorage: your favorited tools, recently used tools, recent searches, and whether you&apos;ve given feedback on a tool. This data never leaves your browser and you can clear it at any time through your browser settings.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">Analytics</h2>
          <p className="mt-2">We may use privacy-focused analytics to understand which tools are used and how often, in aggregate. This includes events like page views, tool usage, and search queries. We do not build individual profiles and we do not sell data.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">Advertising</h2>
          <p className="mt-2">The site may display advertising to keep the tools free. Ad networks may use cookies or similar technologies subject to their own privacy policies. Sponsored listings are always labeled as such.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">Feedback you submit</h2>
          <p className="mt-2">If you use the feedback buttons, suggest a tool, or report an issue, the text you submit (and your email, if you choose to include it) is stored so we can act on it. Don&apos;t include sensitive personal information in these forms.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">Contact</h2>
          <p className="mt-2">Questions about this policy? Reach out through the contact page.</p>
        </section>
      </div>
    </div>
  );
}

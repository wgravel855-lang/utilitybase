import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = pageMetadata({
  title: "Disclaimer",
  description: "Important notes on the accuracy and intended use of UtilityBase tools.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ name: "Disclaimer" }]} />
      <h1 className="text-3xl font-semibold tracking-tight">Disclaimer</h1>
      <div className="mt-6 space-y-6 text-[15px] leading-relaxed text-ink-soft">
        <p>The tools on UtilityBase are intended for general, everyday use. Results depend on your browser, operating system, and hardware, and may not be perfectly accurate in every environment.</p>
        <p>Hardware tests (such as the refresh rate test, dead pixel test, and microphone test) are diagnostic aids, not certified measurements. They can help you spot problems, but a passing result doesn&apos;t guarantee a device is fault-free, and a failing result is worth confirming with the manufacturer&apos;s own diagnostics before making warranty or purchase decisions.</p>
        <p>Calculators are provided for convenience and general information only. They are not professional, financial, medical, or legal advice. Double-check any calculation that matters.</p>
        <p>Generated values such as passwords and random numbers are produced with your browser&apos;s cryptographic APIs, but you are responsible for how you store and use them.</p>
        <p>Sponsored listings and advertisements on this site are always labeled. A sponsorship does not constitute an endorsement of the advertiser&apos;s products or services.</p>
      </div>
    </div>
  );
}

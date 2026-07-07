"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";

export function NewsletterField() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return <p className="text-sm text-accent">Thanks — you&apos;re on the list.</p>;
  }
  return (
    <div className="flex max-w-xs gap-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        aria-label="Email address"
        className="w-full rounded-lg border border-border bg-bg px-3 py-1.5 text-sm outline-none placeholder:text-faint focus:border-accent"
      />
      <button
        onClick={() => {
          if (!email.includes("@")) return;
          track("newsletter_signup");
          setDone(true);
        }}
        className="shrink-0 rounded-lg bg-ink px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-ink-soft"
      >
        Join
      </button>
    </div>
  );
}

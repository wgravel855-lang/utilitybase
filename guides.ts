"use client";

import { useState } from "react";
import { Lightbulb, Bug } from "lucide-react";
import { track } from "@/lib/analytics";
import { getSupabase } from "@/lib/supabase";

function Form({ kind, title, icon, placeholder }: { kind: "suggestion" | "issue"; title: string; icon: React.ReactNode; placeholder: string }) {
  const [text, setText] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (text.trim().length < 5) {
      setError("Please add a little more detail.");
      return;
    }
    setError("");
    track(kind === "suggestion" ? "tool_suggested" : "issue_reported", { length: text.length });
    const supabase = getSupabase();
    if (supabase) {
      await supabase
        .from("feedback")
        .insert({ tool_slug: null, value: kind, note: `${text}${email ? ` — contact: ${email}` : ""}` })
        .then(() => undefined, () => undefined);
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6">
        <p className="text-sm text-accent">Thanks — your message has been recorded.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <h2 className="flex items-center gap-2 font-medium text-ink">{icon}{title}</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        placeholder={placeholder}
        className="mt-3 w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm leading-relaxed outline-none placeholder:text-faint focus:border-accent"
        aria-label={title}
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email (optional, if you'd like a reply)"
        className="mt-2 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none placeholder:text-faint focus:border-accent"
        aria-label="Email (optional)"
      />
      {error && <p className="mt-2 text-sm text-danger">{error}</p>}
      <button onClick={submit} className="mt-3 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-ink-soft">
        Send
      </button>
    </div>
  );
}

export function ContactForms() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Form kind="suggestion" title="Suggest a tool" icon={<Lightbulb className="h-4 w-4 text-accent" aria-hidden="true" />} placeholder="What tool would you like to see? What would it do?" />
      <Form kind="issue" title="Report an issue" icon={<Bug className="h-4 w-4 text-accent" aria-hidden="true" />} placeholder="Which tool, what happened, and what browser are you using?" />
    </div>
  );
}

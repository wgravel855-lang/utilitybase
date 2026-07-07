"use client";

import { useEffect, useState } from "react";
import { ThumbsUp, ThumbsDown, Flag } from "lucide-react";
import { getFeedback, recordFeedback } from "@/lib/storage";
import { getSupabase } from "@/lib/supabase";
import { track } from "@/lib/analytics";

export function FeedbackButtons({ slug }: { slug: string }) {
  const [given, setGiven] = useState<string | null>(null);
  const [reporting, setReporting] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    setGiven(getFeedback(slug)?.value ?? null);
  }, [slug]);

  const submit = async (value: "helpful" | "not-helpful" | "issue", detail?: string) => {
    recordFeedback(slug, value, detail);
    setGiven(value);
    setReporting(false);
    track("feedback_submitted", { tool: slug, value });
    const supabase = getSupabase();
    if (supabase) {
      await supabase.from("feedback").insert({ tool_slug: slug, value, note: detail ?? null }).then(() => undefined, () => undefined);
    }
  };

  if (given) {
    return (
      <div className="rounded-xl border border-border bg-surface p-4 text-sm text-muted">
        Thanks for the feedback — it helps us improve this tool.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <p className="text-sm font-medium text-ink">Was this tool helpful?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={() => submit("helpful")} className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-ink-soft hover:border-accent-border hover:bg-accent-soft hover:text-accent">
          <ThumbsUp className="h-4 w-4" aria-hidden="true" /> Helpful
        </button>
        <button onClick={() => submit("not-helpful")} className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-ink-soft hover:border-border-strong">
          <ThumbsDown className="h-4 w-4" aria-hidden="true" /> Not helpful
        </button>
        <button onClick={() => setReporting((v) => !v)} className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-ink-soft hover:border-border-strong">
          <Flag className="h-4 w-4" aria-hidden="true" /> Report an issue
        </button>
      </div>
      {reporting && (
        <div className="mt-3 flex gap-2">
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What went wrong?"
            className="w-full rounded-lg border border-border bg-bg px-3 py-1.5 text-sm outline-none focus:border-accent"
            aria-label="Describe the issue"
          />
          <button onClick={() => submit("issue", note)} className="shrink-0 rounded-lg bg-ink px-3 py-1.5 text-sm font-medium text-white hover:bg-ink-soft">
            Send
          </button>
        </div>
      )}
    </div>
  );
}

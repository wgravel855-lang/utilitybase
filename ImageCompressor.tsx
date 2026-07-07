"use client";

import { useMemo, useState } from "react";
import { Panel, Stat, Btn, CopyBtn, textareaCls } from "./ui";

function analyze(text: string) {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, "").length;
  const sentences = trimmed ? (trimmed.match(/[.!?]+(\s|$)/g) || []).length || (trimmed ? 1 : 0) : 0;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter(Boolean).length : 0;
  const lines = text ? text.split("\n").length : 0;
  const readingMin = words / 225;
  const speakingMin = words / 150;
  const freq: Record<string, number> = {};
  if (trimmed) {
    for (const w of trimmed.toLowerCase().match(/[\p{L}\p{N}']{3,}/gu) || []) {
      freq[w] = (freq[w] || 0) + 1;
    }
  }
  const keywords = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8);
  return { words, chars, charsNoSpace, sentences, paragraphs, lines, readingMin, speakingMin, keywords };
}

function fmtTime(min: number) {
  if (min < 1 / 60) return "0 sec";
  if (min < 1) return `${Math.round(min * 60)} sec`;
  return `${Math.floor(min)} min ${Math.round((min % 1) * 60)} sec`;
}

const LIMITS = [
  { name: "X post", limit: 280 },
  { name: "Instagram bio", limit: 150 },
  { name: "SMS segment", limit: 160 },
  { name: "Meta description", limit: 160 },
  { name: "SEO title", limit: 60 },
];

function TextStatsCore({ mode }: { mode: "words" | "chars" }) {
  const [text, setText] = useState("");
  const s = useMemo(() => analyze(text), [text]);
  const summary = `Words: ${s.words} · Characters: ${s.chars} (${s.charsNoSpace} without spaces) · Sentences: ${s.sentences} · Paragraphs: ${s.paragraphs} · Reading time: ${fmtTime(s.readingMin)}`;

  return (
    <Panel>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {mode === "words" ? (
          <>
            <Stat label="Words" value={s.words.toLocaleString()} />
            <Stat label="Characters" value={s.chars.toLocaleString()} />
            <Stat label="Sentences" value={s.sentences.toLocaleString()} />
            <Stat label="Paragraphs" value={s.paragraphs.toLocaleString()} />
          </>
        ) : (
          <>
            <Stat label="Characters" value={s.chars.toLocaleString()} />
            <Stat label="No spaces" value={s.charsNoSpace.toLocaleString()} />
            <Stat label="Words" value={s.words.toLocaleString()} />
            <Stat label="Lines" value={s.lines.toLocaleString()} />
          </>
        )}
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={mode === "words" ? "Type or paste your text here — stats update live…" : "Type or paste text to count characters…"}
        rows={10}
        className={`${textareaCls} mt-4 !font-sans`}
        aria-label="Text to analyze"
      />

      {mode === "words" ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-bg p-3 text-sm">
            <p className="eyebrow mb-2">Time estimates</p>
            <p className="text-ink-soft">Reading: <span className="font-medium text-ink">{fmtTime(s.readingMin)}</span> · Speaking: <span className="font-medium text-ink">{fmtTime(s.speakingMin)}</span></p>
          </div>
          <div className="rounded-lg border border-border bg-bg p-3 text-sm">
            <p className="eyebrow mb-2">Top keywords</p>
            {s.keywords.length === 0 ? (
              <p className="text-muted">Appears once you write a little more.</p>
            ) : (
              <p className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-ink-soft">
                {s.keywords.map(([w, c]) => (
                  <span key={w}>{w} <span className="text-faint">×{c}</span></span>
                ))}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 rounded-lg border border-border bg-bg p-3">
          <p className="eyebrow mb-2">Platform limits</p>
          <div className="space-y-2">
            {LIMITS.map((l) => {
              const pct = Math.min(100, (s.chars / l.limit) * 100);
              const over = s.chars > l.limit;
              return (
                <div key={l.name} className="flex items-center gap-3 text-xs">
                  <span className="w-32 shrink-0 text-muted">{l.name}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
                    <div className={`h-full rounded-full ${over ? "bg-danger" : "bg-accent"}`} style={{ width: `${pct}%` }} />
                  </div>
                  <span className={`w-20 shrink-0 text-right font-mono tabular-nums ${over ? "text-danger" : "text-muted"}`}>
                    {s.chars}/{l.limit}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <CopyBtn text={summary} label="Copy stats" />
        <Btn onClick={() => setText("")}>Clear</Btn>
      </div>
    </Panel>
  );
}

export function WordCounter() {
  return <TextStatsCore mode="words" />;
}
export function CharacterCounter() {
  return <TextStatsCore mode="chars" />;
}

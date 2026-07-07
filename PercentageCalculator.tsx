"use client";

import { useState, type ReactNode } from "react";
import { Panel, Btn, CopyBtn, textareaCls } from "./ui";

function TwoPane({
  input, setInput, output, controls, placeholder,
}: {
  input: string;
  setInput: (v: string) => void;
  output: string;
  controls: ReactNode;
  placeholder: string;
}) {
  return (
    <Panel>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-1.5 block">Input</span>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder={placeholder} rows={10} className={textareaCls} />
        </label>
        <label className="block">
          <span className="eyebrow mb-1.5 block">Output</span>
          <textarea value={output} readOnly rows={10} className={`${textareaCls} bg-surface`} placeholder="Result appears here…" />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
        {controls}
        <CopyBtn text={output} label="Copy output" />
        <Btn onClick={() => setInput("")}>Clear</Btn>
      </div>
    </Panel>
  );
}

export function DedupeLines() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [trim, setTrim] = useState(true);
  const [dropEmpty, setDropEmpty] = useState(true);
  const [removed, setRemoved] = useState<number | null>(null);

  const run = () => {
    const seen = new Set<string>();
    const out: string[] = [];
    let dupes = 0;
    for (const raw of input.split("\n")) {
      let line = trim ? raw.trim() : raw;
      if (dropEmpty && line === "") continue;
      const key = ignoreCase ? line.toLowerCase() : line;
      if (seen.has(key)) {
        dupes += 1;
        continue;
      }
      seen.add(key);
      out.push(trim ? line : raw);
    }
    setOutput(out.join("\n"));
    setRemoved(dupes);
  };

  return (
    <TwoPane
      input={input}
      setInput={setInput}
      output={output}
      placeholder={"apple\nbanana\napple\ncherry"}
      controls={
        <>
          <Btn variant="primary" onClick={run}>Remove duplicates</Btn>
          <label className="flex items-center gap-1.5 text-sm text-ink-soft"><input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} /> Ignore case</label>
          <label className="flex items-center gap-1.5 text-sm text-ink-soft"><input type="checkbox" checked={trim} onChange={(e) => setTrim(e.target.checked)} /> Trim whitespace</label>
          <label className="flex items-center gap-1.5 text-sm text-ink-soft"><input type="checkbox" checked={dropEmpty} onChange={(e) => setDropEmpty(e.target.checked)} /> Remove empty lines</label>
          {removed !== null && <span className="font-mono text-xs text-accent">{removed} duplicate{removed === 1 ? "" : "s"} removed</span>}
        </>
      }
    />
  );
}

export function RemoveLineBreaks() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"all" | "paragraphs" | "custom">("all");
  const [sep, setSep] = useState(", ");

  const run = () => {
    let result: string;
    if (mode === "paragraphs") {
      result = input
        .split(/\n\s*\n/)
        .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
        .join("\n\n");
    } else if (mode === "custom") {
      result = input.split(/\r?\n/).filter((l) => l !== "").join(sep);
    } else {
      result = input.replace(/\s*\r?\n\s*/g, " ").trim();
    }
    setOutput(result.replace(/ {2,}/g, " "));
  };

  return (
    <TwoPane
      input={input}
      setInput={setInput}
      output={output}
      placeholder="Paste text with unwanted\nline breaks here…"
      controls={
        <>
          <Btn variant="primary" onClick={run}>Remove breaks</Btn>
          <select value={mode} onChange={(e) => setMode(e.target.value as typeof mode)} className="rounded-lg border border-border bg-bg px-2.5 py-2 text-sm outline-none focus:border-accent" aria-label="Mode">
            <option value="all">Remove all breaks</option>
            <option value="paragraphs">Keep paragraphs</option>
            <option value="custom">Custom separator</option>
          </select>
          {mode === "custom" && (
            <input value={sep} onChange={(e) => setSep(e.target.value)} className="w-24 rounded-lg border border-border bg-bg px-2.5 py-2 font-mono text-sm outline-none focus:border-accent" aria-label="Separator" />
          )}
        </>
      }
    />
  );
}

export function TextReverser() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const reverseChars = (t: string) => {
    // Segment by grapheme so emoji and accents survive.
    if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
      const seg = new Intl.Segmenter(undefined, { granularity: "grapheme" });
      return Array.from(seg.segment(t), (s) => s.segment).reverse().join("");
    }
    return Array.from(t).reverse().join("");
  };

  return (
    <TwoPane
      input={input}
      setInput={setInput}
      output={output}
      placeholder="Type something to reverse…"
      controls={
        <>
          <Btn variant="primary" onClick={() => setOutput(reverseChars(input))}>Reverse characters</Btn>
          <Btn onClick={() => setOutput(input.split(/(\s+)/).reverse().join(""))}>Reverse words</Btn>
          <Btn onClick={() => setOutput(input.split("\n").reverse().join("\n"))}>Reverse lines</Btn>
        </>
      }
    />
  );
}

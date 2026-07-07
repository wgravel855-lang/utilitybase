"use client";

import { useState } from "react";
import { Panel, Btn, CopyBtn, textareaCls } from "./ui";

export default function UrlEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"component" | "full">("component");
  const [error, setError] = useState("");

  const run = (dir: "encode" | "decode") => {
    setError("");
    try {
      if (dir === "encode") {
        setOutput(mode === "component" ? encodeURIComponent(input) : encodeURI(input));
      } else {
        setOutput(mode === "component" ? decodeURIComponent(input.replace(/\+/g, "%20")) : decodeURI(input));
      }
    } catch {
      setError("That string contains an invalid percent-encoding sequence.");
      setOutput("");
    }
  };

  return (
    <Panel>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-1.5 block">Input</span>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={8} placeholder="Text or URL…" className={textareaCls} spellCheck={false} />
        </label>
        <label className="block">
          <span className="eyebrow mb-1.5 block">Output</span>
          <textarea value={output} readOnly rows={8} className={`${textareaCls} bg-surface`} placeholder="Result appears here…" spellCheck={false} />
        </label>
      </div>
      {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
        <Btn variant="primary" onClick={() => run("encode")}>Encode</Btn>
        <Btn onClick={() => run("decode")}>Decode</Btn>
        <select value={mode} onChange={(e) => setMode(e.target.value as typeof mode)} className="rounded-lg border border-border bg-bg px-2.5 py-2 text-sm outline-none focus:border-accent" aria-label="Encoding mode">
          <option value="component">Component (values)</option>
          <option value="full">Full URL</option>
        </select>
        <CopyBtn text={output} label="Copy output" />
      </div>
      <p className="mt-3 text-xs text-muted">Component mode encodes every reserved character — use it for query values. Full URL mode preserves structure like :// and ?.</p>
    </Panel>
  );
}

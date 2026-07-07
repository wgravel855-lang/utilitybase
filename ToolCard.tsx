"use client";

import { useState } from "react";
import { Panel, Btn, CopyBtn, textareaCls } from "./ui";

// UTF-8 safe base64
const encode = (t: string) => {
  const bytes = new TextEncoder().encode(t);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
};
const decode = (t: string) => {
  const bin = atob(t.trim());
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};

export default function Base64Tool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const run = (dir: "encode" | "decode") => {
    setError("");
    try {
      setOutput(dir === "encode" ? encode(input) : decode(input));
    } catch {
      setError("That doesn't look like valid Base64 — check for stray characters or truncation.");
      setOutput("");
    }
  };

  return (
    <Panel>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-1.5 block">Input</span>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={10} placeholder="Text or Base64…" className={textareaCls} spellCheck={false} />
        </label>
        <label className="block">
          <span className="eyebrow mb-1.5 block">Output</span>
          <textarea value={output} readOnly rows={10} className={`${textareaCls} bg-surface`} placeholder="Result appears here…" spellCheck={false} />
        </label>
      </div>
      {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>}
      <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
        <Btn variant="primary" onClick={() => run("encode")}>Encode → Base64</Btn>
        <Btn onClick={() => run("decode")}>Decode → Text</Btn>
        <CopyBtn text={output} label="Copy output" />
        <Btn onClick={() => { setInput(""); setOutput(""); setError(""); }}>Clear</Btn>
      </div>
      <p className="mt-3 text-xs text-muted">Base64 is an encoding, not encryption — anyone can decode it. Unicode text is handled via UTF-8.</p>
    </Panel>
  );
}

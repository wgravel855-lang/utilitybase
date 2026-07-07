"use client";

import { useState } from "react";
import { Panel, Btn, CopyBtn, textareaCls } from "./ui";

function errorLocation(input: string, message: string) {
  const m = message.match(/position (\d+)/);
  if (!m) return "";
  const pos = Number(m[1]);
  const upTo = input.slice(0, pos);
  const line = upTo.split("\n").length;
  const col = pos - upTo.lastIndexOf("\n");
  return ` (line ${line}, column ${col})`;
}

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const run = (indent: number | null) => {
    try {
      const parsed = JSON.parse(input);
      setOutput(indent === null ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent));
      setStatus({ ok: true, msg: indent === null ? "Valid JSON — minified." : "Valid JSON — formatted." });
    } catch (e) {
      const msg = (e as Error).message;
      setStatus({ ok: false, msg: `Invalid JSON: ${msg}${errorLocation(input, msg)}` });
      setOutput("");
    }
  };

  return (
    <Panel>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-1.5 block">Input</span>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={14} placeholder='{"paste":"your JSON here"}' className={textareaCls} spellCheck={false} />
        </label>
        <label className="block">
          <span className="eyebrow mb-1.5 block">Output</span>
          <textarea value={output} readOnly rows={14} className={`${textareaCls} bg-surface`} placeholder="Formatted JSON appears here…" spellCheck={false} />
        </label>
      </div>
      {status && (
        <p className={`mt-3 rounded-lg px-3 py-2 text-sm ${status.ok ? "bg-accent-soft text-accent" : "bg-red-50 text-danger"}`} role="status">{status.msg}</p>
      )}
      <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
        <Btn variant="primary" onClick={() => run(2)}>Format (2 spaces)</Btn>
        <Btn onClick={() => run(4)}>Format (4 spaces)</Btn>
        <Btn onClick={() => run(null)}>Minify</Btn>
        <CopyBtn text={output} label="Copy output" />
        <Btn onClick={() => { setInput(""); setOutput(""); setStatus(null); }}>Clear</Btn>
      </div>
    </Panel>
  );
}

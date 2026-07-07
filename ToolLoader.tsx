"use client";

import { useState } from "react";
import { Panel, Btn, CopyBtn, textareaCls } from "./ui";
import { Download } from "lucide-react";

const SMALL = new Set(["a","an","the","and","but","or","nor","for","so","yet","of","on","in","to","at","by","up","as"]);

const CASES: { name: string; fn: (t: string) => string }[] = [
  { name: "UPPERCASE", fn: (t) => t.toUpperCase() },
  { name: "lowercase", fn: (t) => t.toLowerCase() },
  {
    name: "Title Case",
    fn: (t) =>
      t.toLowerCase().replace(/\S+/g, (w, i) => {
        const clean = w.replace(/[^a-z']/g, "");
        if (i !== 0 && SMALL.has(clean)) return w;
        return w.charAt(0).toUpperCase() + w.slice(1);
      }),
  },
  {
    name: "Sentence case",
    fn: (t) => t.toLowerCase().replace(/(^\s*\p{L}|[.!?]\s+\p{L})/gu, (c) => c.toUpperCase()),
  },
  { name: "Capitalized Case", fn: (t) => t.toLowerCase().replace(/\S+/g, (w) => w.charAt(0).toUpperCase() + w.slice(1)) },
  {
    name: "aLtErNaTiNg",
    fn: (t) => {
      let i = 0;
      return t.replace(/\p{L}/gu, (c) => (i++ % 2 === 0 ? c.toLowerCase() : c.toUpperCase()));
    },
  },
  { name: "iNVERSE", fn: (t) => t.replace(/\p{L}/gu, (c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())) },
];

export default function CaseConverter() {
  const [text, setText] = useState("");

  const download = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "converted-text.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <Panel>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste text, then pick a case below…"
        rows={8}
        className={`${textareaCls} !font-sans`}
        aria-label="Text to convert"
      />
      <div className="mt-4 flex flex-wrap gap-2">
        {CASES.map((c) => (
          <Btn key={c.name} onClick={() => setText((t) => c.fn(t))}>{c.name}</Btn>
        ))}
      </div>
      <div className="mt-4 flex gap-2 border-t border-border pt-4">
        <CopyBtn text={text} />
        <Btn onClick={download}><span className="flex items-center gap-1.5"><Download className="h-3.5 w-3.5" /> Download .txt</span></Btn>
        <Btn onClick={() => setText("")}>Clear</Btn>
      </div>
    </Panel>
  );
}

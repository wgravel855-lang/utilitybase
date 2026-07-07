"use client";

import { useState } from "react";
import { Panel, Field, inputCls } from "./ui";

type Mode = "of" | "isWhat" | "change";

function Result({ value, formula }: { value: string; formula: string }) {
  return (
    <div className="mt-4 rounded-xl border border-border bg-bg p-4">
      <p className="font-mono text-3xl font-semibold tabular-nums text-ink">{value}</p>
      <p className="mt-1.5 font-mono text-xs text-muted">{formula}</p>
    </div>
  );
}

const fmt = (n: number) => (Number.isFinite(n) ? Number(n.toFixed(4)).toLocaleString() : "—");

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("of");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const na = parseFloat(a);
  const nb = parseFloat(b);
  const valid = !isNaN(na) && !isNaN(nb);

  const tabs: { id: Mode; label: string }[] = [
    { id: "of", label: "What is X% of Y" },
    { id: "isWhat", label: "X is what % of Y" },
    { id: "change", label: "% change from A to B" },
  ];

  return (
    <Panel>
      <div className="flex flex-wrap gap-1 rounded-xl border border-border bg-bg p-1" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={mode === t.id}
            onClick={() => { setMode(t.id); setA(""); setB(""); }}
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${mode === t.id ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <Field label={mode === "of" ? "Percentage (X)" : mode === "isWhat" ? "Value (X)" : "Old value (A)"}>
          <input type="number" value={a} onChange={(e) => setA(e.target.value)} className={inputCls} placeholder="0" />
        </Field>
        <Field label={mode === "of" ? "Of number (Y)" : mode === "isWhat" ? "Of total (Y)" : "New value (B)"}>
          <input type="number" value={b} onChange={(e) => setB(e.target.value)} className={inputCls} placeholder="0" />
        </Field>
      </div>

      {valid && mode === "of" && <Result value={fmt((na / 100) * nb)} formula={`${na} ÷ 100 × ${nb} = ${fmt((na / 100) * nb)}`} />}
      {valid && mode === "isWhat" && (
        <Result value={nb === 0 ? "—" : `${fmt((na / nb) * 100)}%`} formula={`${na} ÷ ${nb} × 100 = ${nb === 0 ? "undefined (division by zero)" : fmt((na / nb) * 100) + "%"}`} />
      )}
      {valid && mode === "change" && (
        <Result
          value={na === 0 ? "—" : `${((nb - na) / na) * 100 >= 0 ? "+" : ""}${fmt(((nb - na) / na) * 100)}%`}
          formula={`(${nb} − ${na}) ÷ ${na} × 100 = ${na === 0 ? "undefined (division by zero)" : fmt(((nb - na) / na) * 100) + "%"}`}
        />
      )}
    </Panel>
  );
}

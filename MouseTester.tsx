"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Panel, Btn, CopyBtn } from "./ui";

const SETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?",
};
const AMBIGUOUS = new Set("Il1O0o|`'\"");

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [noAmbiguous, setNoAmbiguous] = useState(false);
  const [password, setPassword] = useState("");

  const generate = useCallback(() => {
    let pool = "";
    if (upper) pool += SETS.upper;
    if (lower) pool += SETS.lower;
    if (numbers) pool += SETS.numbers;
    if (symbols) pool += SETS.symbols;
    if (noAmbiguous) pool = [...pool].filter((c) => !AMBIGUOUS.has(c)).join("");
    if (!pool) return setPassword("");
    const buf = new Uint32Array(length);
    crypto.getRandomValues(buf);
    setPassword(Array.from(buf, (v) => pool[v % pool.length]).join(""));
  }, [length, upper, lower, numbers, symbols, noAmbiguous]);

  useEffect(() => {
    generate();
  }, [generate]);

  const poolSize =
    (upper ? 26 : 0) + (lower ? 26 : 0) + (numbers ? 10 : 0) + (symbols ? SETS.symbols.length : 0) - (noAmbiguous ? 6 : 0);
  const entropy = poolSize > 0 ? Math.round(length * Math.log2(Math.max(poolSize, 2))) : 0;
  const strength = entropy >= 100 ? "Very strong" : entropy >= 75 ? "Strong" : entropy >= 55 ? "Good" : entropy >= 40 ? "Fair" : "Weak";
  const strengthPct = Math.min(100, (entropy / 120) * 100);
  const strengthColor = entropy >= 75 ? "bg-accent" : entropy >= 55 ? "bg-amber-500" : "bg-danger";

  return (
    <Panel>
      <div className="flex items-center gap-2 rounded-xl border border-border bg-bg p-4">
        <p className="min-w-0 flex-1 break-all font-mono text-lg text-ink" aria-live="polite">{password || "Select at least one character set"}</p>
        <button onClick={generate} className="shrink-0 rounded-lg border border-border bg-surface p-2 text-ink-soft hover:border-border-strong" aria-label="Regenerate password">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3">
        <div className="h-1.5 overflow-hidden rounded-full bg-border">
          <div className={`h-full rounded-full transition-all ${strengthColor}`} style={{ width: `${strengthPct}%` }} />
        </div>
        <p className="mt-1.5 font-mono text-xs text-muted">{strength} · ~{entropy} bits of entropy</p>
      </div>

      <div className="mt-5">
        <label className="block">
          <span className="eyebrow mb-1.5 flex justify-between">Length <span className="font-mono normal-case tracking-normal">{length}</span></span>
          <input type="range" min={6} max={128} value={length} onChange={(e) => setLength(Number(e.target.value))} className="w-full" />
        </label>
        <div className="mt-3 flex flex-wrap gap-4">
          <label className="flex items-center gap-1.5 text-sm text-ink-soft"><input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} /> A–Z</label>
          <label className="flex items-center gap-1.5 text-sm text-ink-soft"><input type="checkbox" checked={lower} onChange={(e) => setLower(e.target.checked)} /> a–z</label>
          <label className="flex items-center gap-1.5 text-sm text-ink-soft"><input type="checkbox" checked={numbers} onChange={(e) => setNumbers(e.target.checked)} /> 0–9</label>
          <label className="flex items-center gap-1.5 text-sm text-ink-soft"><input type="checkbox" checked={symbols} onChange={(e) => setSymbols(e.target.checked)} /> !@#$</label>
          <label className="flex items-center gap-1.5 text-sm text-ink-soft"><input type="checkbox" checked={noAmbiguous} onChange={(e) => setNoAmbiguous(e.target.checked)} /> Exclude ambiguous (Il1O0)</label>
        </div>
      </div>

      <div className="mt-4 flex gap-2 border-t border-border pt-4">
        <CopyBtn text={password} label="Copy password" />
        <Btn onClick={generate}>Generate new</Btn>
      </div>
      <p className="mt-3 text-xs text-muted">Generated locally with the Web Crypto API — never transmitted or stored. Use a unique password per account.</p>
    </Panel>
  );
}

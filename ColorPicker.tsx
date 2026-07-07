"use client";

import { useState } from "react";
import { Panel, Btn, Field, inputCls, textareaCls } from "./ui";
import { Trophy, Shuffle } from "lucide-react";

function secureIndex(n: number) {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / n) * n;
  let x: number;
  do {
    crypto.getRandomValues(buf);
    x = buf[0];
  } while (x >= limit);
  return x % n;
}

export default function NamePicker() {
  const [text, setText] = useState("");
  const [winners, setWinners] = useState<string[]>([]);
  const [numWinners, setNumWinners] = useState(1);
  const [removeWinners, setRemoveWinners] = useState(false);
  const [error, setError] = useState("");

  const names = () => text.split("\n").map((l) => l.trim()).filter(Boolean);

  const pick = () => {
    setError("");
    const pool = names();
    const n = Math.max(1, numWinners);
    if (pool.length === 0) return setError("Add at least one name (one per line).");
    if (n > pool.length) return setError("Can't draw more winners than there are names.");
    const remaining = [...pool];
    const picked: string[] = [];
    for (let i = 0; i < n; i++) {
      const idx = secureIndex(remaining.length);
      picked.push(remaining.splice(idx, 1)[0]);
    }
    setWinners(picked);
    if (removeWinners) setText(remaining.join("\n"));
  };

  const shuffle = () => {
    const pool = names();
    // Fisher–Yates with a secure source
    for (let i = pool.length - 1; i > 0; i--) {
      const j = secureIndex(i + 1);
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    setText(pool.join("\n"));
    setWinners([]);
  };

  return (
    <Panel>
      <Field label={`Names — one per line (${names().length} entered)`}>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={8} placeholder={"Alice\nBen\nChris\nDana"} className={textareaCls} />
      </Field>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <Field label="Winners">
          <input type="number" min={1} value={numWinners} onChange={(e) => setNumWinners(Number(e.target.value))} className={inputCls + " w-24"} />
        </Field>
        <label className="flex items-center gap-1.5 pb-2 text-sm text-ink-soft">
          <input type="checkbox" checked={removeWinners} onChange={(e) => setRemoveWinners(e.target.checked)} /> Remove winners from list after draw
        </label>
      </div>
      {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>}
      <div className="mt-4 flex gap-2">
        <Btn variant="primary" onClick={pick}><span className="flex items-center gap-1.5"><Trophy className="h-4 w-4" /> Pick winner{numWinners > 1 ? "s" : ""}</span></Btn>
        <Btn onClick={shuffle}><span className="flex items-center gap-1.5"><Shuffle className="h-4 w-4" /> Shuffle list</span></Btn>
      </div>

      {winners.length > 0 && (
        <div className="mt-4 rounded-xl border border-accent-border bg-accent-soft p-5 text-center">
          <p className="eyebrow mb-2 !text-accent">Winner{winners.length > 1 ? "s" : ""}</p>
          {winners.map((w, i) => (
            <p key={i} className="text-2xl font-semibold text-ink">{w}</p>
          ))}
        </div>
      )}
    </Panel>
  );
}

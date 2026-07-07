"use client";

import { useState } from "react";
import { Panel, Btn, CopyBtn, Field, inputCls } from "./ui";

function secureInt(min: number, max: number) {
  const range = max - min + 1;
  const buf = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / range) * range;
  let x: number;
  do {
    crypto.getRandomValues(buf);
    x = buf[0];
  } while (x >= limit);
  return min + (x % range);
}

export default function RandomNumber() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(1);
  const [dupes, setDupes] = useState(true);
  const [sort, setSort] = useState(false);
  const [results, setResults] = useState<number[]>([]);
  const [error, setError] = useState("");

  const generate = () => {
    setError("");
    if (min > max) return setError("Minimum must be less than or equal to maximum.");
    const n = Math.min(Math.max(1, count), 10000);
    if (!dupes && n > max - min + 1) return setError("Without duplicates, the count can't exceed the range size.");
    let out: number[];
    if (dupes) {
      out = Array.from({ length: n }, () => secureInt(min, max));
    } else {
      const set = new Set<number>();
      while (set.size < n) set.add(secureInt(min, max));
      out = [...set];
    }
    if (sort) out.sort((a, b) => a - b);
    setResults(out);
  };

  return (
    <Panel>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Field label="Minimum"><input type="number" value={min} onChange={(e) => setMin(Number(e.target.value))} className={inputCls} /></Field>
        <Field label="Maximum"><input type="number" value={max} onChange={(e) => setMax(Number(e.target.value))} className={inputCls} /></Field>
        <Field label="How many"><input type="number" min={1} max={10000} value={count} onChange={(e) => setCount(Number(e.target.value))} className={inputCls} /></Field>
      </div>
      <div className="mt-3 flex flex-wrap gap-4">
        <label className="flex items-center gap-1.5 text-sm text-ink-soft"><input type="checkbox" checked={dupes} onChange={(e) => setDupes(e.target.checked)} /> Allow duplicates</label>
        <label className="flex items-center gap-1.5 text-sm text-ink-soft"><input type="checkbox" checked={sort} onChange={(e) => setSort(e.target.checked)} /> Sort results</label>
      </div>
      {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>}

      <div className="mt-4 flex gap-2">
        <Btn variant="primary" onClick={generate}>Generate</Btn>
        {results.length > 0 && <CopyBtn text={results.join(", ")} label="Copy results" />}
      </div>

      {results.length > 0 && (
        <div className="mt-4 rounded-xl border border-border bg-bg p-5">
          {results.length === 1 ? (
            <p className="text-center font-mono text-5xl font-semibold tabular-nums text-ink">{results[0]}</p>
          ) : (
            <p className="break-words font-mono text-sm leading-relaxed text-ink-soft">{results.join(", ")}</p>
          )}
        </div>
      )}
    </Panel>
  );
}

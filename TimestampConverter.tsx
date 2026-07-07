"use client";

import { useState } from "react";
import { Panel, Btn, CopyBtn, Field, inputCls } from "./ui";

export default function UuidGenerator() {
  const [count, setCount] = useState(1);
  const [upper, setUpper] = useState(false);
  const [uuids, setUuids] = useState<string[]>([]);

  const generate = () => {
    const n = Math.min(Math.max(1, count), 1000);
    const out = Array.from({ length: n }, () => {
      const u = crypto.randomUUID();
      return upper ? u.toUpperCase() : u;
    });
    setUuids(out);
  };

  return (
    <Panel>
      <div className="flex flex-wrap items-end gap-3">
        <Field label="How many (max 1000)">
          <input type="number" min={1} max={1000} value={count} onChange={(e) => setCount(Number(e.target.value))} className={inputCls + " w-32"} />
        </Field>
        <label className="flex items-center gap-1.5 pb-2 text-sm text-ink-soft"><input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} /> Uppercase</label>
        <Btn variant="primary" onClick={generate}>Generate</Btn>
        {uuids.length > 0 && <CopyBtn text={uuids.join("\n")} label={uuids.length > 1 ? "Copy all" : "Copy"} />}
      </div>

      {uuids.length > 0 && (
        <div className="mt-4 max-h-80 overflow-y-auto rounded-xl border border-border bg-bg p-4">
          {uuids.map((u, i) => (
            <p key={i} className="break-all py-0.5 font-mono text-sm text-ink-soft">{u}</p>
          ))}
        </div>
      )}
      <p className="mt-3 text-xs text-muted">RFC 4122 version 4 UUIDs via crypto.randomUUID — 122 random bits each, generated locally.</p>
    </Panel>
  );
}

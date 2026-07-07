"use client";

import { useEffect, useState } from "react";
import { Panel, Btn, CopyBtn, Field, inputCls, Stat } from "./ui";

export default function TimestampConverter() {
  const [now, setNow] = useState(Math.floor(Date.now() / 1000));
  const [tsInput, setTsInput] = useState("");
  const [dateInput, setDateInput] = useState("");

  useEffect(() => {
    const t = setInterval(() => setNow(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(t);
  }, []);

  const parsed = (() => {
    const raw = tsInput.trim();
    if (!/^\d{6,}$/.test(raw)) return null;
    const n = Number(raw);
    const isMs = raw.length >= 13;
    const d = new Date(isMs ? n : n * 1000);
    if (isNaN(d.getTime())) return null;
    return { d, unit: isMs ? "milliseconds" : "seconds" };
  })();

  const dateTs = (() => {
    if (!dateInput) return null;
    const d = new Date(dateInput);
    return isNaN(d.getTime()) ? null : Math.floor(d.getTime() / 1000);
  })();

  return (
    <Panel>
      <div className="flex items-center gap-3 rounded-xl border border-border bg-bg p-4">
        <div className="min-w-0 flex-1">
          <p className="eyebrow">Current Unix timestamp</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-ink">{now}</p>
        </div>
        <CopyBtn text={String(now)} label="Copy" />
      </div>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <div>
          <Field label="Timestamp → date">
            <input value={tsInput} onChange={(e) => setTsInput(e.target.value)} placeholder="e.g. 1782000000" className={inputCls + " font-mono"} />
          </Field>
          {tsInput.trim() !== "" && !parsed && <p className="mt-2 text-sm text-danger">Enter a numeric Unix timestamp (seconds or milliseconds).</p>}
          {parsed && (
            <div className="mt-3 space-y-2">
              <Stat label={`Local time (read as ${parsed.unit})`} value={parsed.d.toLocaleString()} />
              <Stat label="UTC" value={parsed.d.toUTCString()} />
            </div>
          )}
        </div>
        <div>
          <Field label="Date → timestamp">
            <input type="datetime-local" value={dateInput} onChange={(e) => setDateInput(e.target.value)} className={inputCls} />
          </Field>
          {dateTs !== null && (
            <div className="mt-3 flex items-center gap-2">
              <Stat label="Unix timestamp (seconds)" value={dateTs} />
              <CopyBtn text={String(dateTs)} label="Copy" />
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 border-t border-border pt-3">
        <Btn onClick={() => setTsInput(String(now))}>Use current timestamp</Btn>
      </div>
    </Panel>
  );
}

"use client";

import { useState } from "react";
import { Panel, Btn, Field, inputCls, Stat } from "./ui";

const PRESETS = [
  { name: "16:9", w: 16, h: 9 },
  { name: "4:3", w: 4, h: 3 },
  { name: "1:1", w: 1, h: 1 },
  { name: "9:16", w: 9, h: 16 },
  { name: "21:9", w: 21, h: 9 },
  { name: "3:2", w: 3, h: 2 },
];

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export default function AspectRatioCalculator() {
  const [mode, setMode] = useState<"solve" | "reverse">("solve");
  const [rw, setRw] = useState("16");
  const [rh, setRh] = useState("9");
  const [width, setWidth] = useState("1920");
  const [height, setHeight] = useState("");
  const [lastEdited, setLastEdited] = useState<"w" | "h">("w");

  const nrw = parseFloat(rw), nrh = parseFloat(rh);
  const nw = parseFloat(width), nh = parseFloat(height);
  const ratioValid = nrw > 0 && nrh > 0;

  const solvedH = ratioValid && !isNaN(nw) ? Math.round((nw * nrh) / nrw) : null;
  const solvedW = ratioValid && !isNaN(nh) ? Math.round((nh * nrw) / nrh) : null;

  const revRatio = (() => {
    if (isNaN(nw) || isNaN(nh) || nw <= 0 || nh <= 0) return null;
    const g = gcd(Math.round(nw), Math.round(nh));
    return `${Math.round(nw) / g}:${Math.round(nh) / g}`;
  })();

  return (
    <Panel>
      <div className="flex gap-1 rounded-xl border border-border bg-bg p-1" role="tablist">
        <button role="tab" aria-selected={mode === "solve"} onClick={() => setMode("solve")} className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium ${mode === "solve" ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"}`}>
          Solve a dimension
        </button>
        <button role="tab" aria-selected={mode === "reverse"} onClick={() => setMode("reverse")} className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium ${mode === "reverse" ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"}`}>
          Find a ratio
        </button>
      </div>

      {mode === "solve" ? (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <Btn key={p.name} onClick={() => { setRw(String(p.w)); setRh(String(p.h)); }} className={rw === String(p.w) && rh === String(p.h) ? "!border-accent !text-accent" : ""}>
                {p.name}
              </Btn>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Field label="Ratio width"><input type="number" value={rw} onChange={(e) => setRw(e.target.value)} className={inputCls} /></Field>
            <Field label="Ratio height"><input type="number" value={rh} onChange={(e) => setRh(e.target.value)} className={inputCls} /></Field>
            <Field label="Width (px)"><input type="number" value={width} onChange={(e) => { setWidth(e.target.value); setLastEdited("w"); }} className={inputCls} /></Field>
            <Field label="Height (px)"><input type="number" value={height} onChange={(e) => { setHeight(e.target.value); setLastEdited("h"); }} className={inputCls} /></Field>
          </div>
          {ratioValid && lastEdited === "w" && solvedH !== null && (
            <div className="mt-4"><Stat label={`At ${rw}:${rh}, a width of ${nw}px needs`} value={`height ${solvedH}px`} /></div>
          )}
          {ratioValid && lastEdited === "h" && solvedW !== null && (
            <div className="mt-4"><Stat label={`At ${rw}:${rh}, a height of ${nh}px needs`} value={`width ${solvedW}px`} /></div>
          )}
        </>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <Field label="Width"><input type="number" value={width} onChange={(e) => setWidth(e.target.value)} className={inputCls} /></Field>
            <Field label="Height"><input type="number" value={height} onChange={(e) => setHeight(e.target.value)} className={inputCls} /></Field>
          </div>
          {revRatio && (
            <div className="mt-4"><Stat label={`${width} × ${height} simplifies to`} value={revRatio} /></div>
          )}
        </>
      )}
    </Panel>
  );
}

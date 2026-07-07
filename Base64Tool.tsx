"use client";

import { useRef, useState } from "react";
import { Panel, Btn } from "./ui";

const NAMES = ["Left", "Middle", "Right", "Back", "Forward"];

export default function MouseTester() {
  const [down, setDown] = useState<Set<number>>(new Set());
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0, 0]);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [wheel, setWheel] = useState({ up: 0, down: 0 });
  const [doubleWarn, setDoubleWarn] = useState(0);
  const lastClick = useRef<{ btn: number; t: number } | null>(null);

  const onDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setDown((s) => new Set(s).add(e.button));
    setCounts((c) => c.map((v, i) => (i === e.button ? v + 1 : v)));
    const now = performance.now();
    if (e.button === 0 && lastClick.current?.btn === 0 && now - lastClick.current.t < 120) {
      // Sub-120ms repeat on the left button is faster than a human double-click —
      // classic sign of a bouncing switch.
      setDoubleWarn((n) => n + 1);
    }
    lastClick.current = { btn: e.button, t: now };
  };

  return (
    <Panel>
      <div
        className="flex h-64 select-none flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-bg"
        onMouseDown={onDown}
        onMouseUp={(e) => setDown((s) => { const n = new Set(s); n.delete(e.button); return n; })}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setPos({ x: Math.round(e.clientX - r.left), y: Math.round(e.clientY - r.top) });
        }}
        onWheel={(e) => setWheel((w) => (e.deltaY < 0 ? { ...w, up: w.up + 1 } : { ...w, down: w.down + 1 }))}
        onContextMenu={(e) => e.preventDefault()}
        role="application"
        aria-label="Mouse test area — click any button, scroll, and move here"
      >
        {/* Mouse diagram */}
        <div className="relative h-36 w-24 rounded-[3rem] border-2 border-border-strong bg-surface">
          <div className={`absolute left-1 top-1 h-14 w-10 rounded-tl-[2.6rem] rounded-br-lg border border-border ${down.has(0) ? "bg-accent" : "bg-bg"}`} />
          <div className={`absolute right-1 top-1 h-14 w-10 rounded-tr-[2.6rem] rounded-bl-lg border border-border ${down.has(2) ? "bg-accent" : "bg-bg"}`} />
          <div className={`absolute left-1/2 top-3 h-8 w-2.5 -translate-x-1/2 rounded-full border border-border ${down.has(1) ? "bg-accent" : "bg-surface"}`} />
        </div>
        <p className="mt-3 font-mono text-xs tabular-nums text-muted">x: {pos.x} · y: {pos.y}</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {NAMES.map((name, i) => (
          <div key={name} className={`rounded-lg border px-3 py-2.5 ${down.has(i) ? "border-accent bg-accent-soft" : "border-border bg-bg"}`}>
            <p className="font-mono text-lg font-semibold tabular-nums">{counts[i]}</p>
            <p className="eyebrow mt-0.5">{name}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted">
        <span className="font-mono text-xs">scroll ↑ {wheel.up} · ↓ {wheel.down}</span>
        {doubleWarn > 0 && (
          <span className="rounded-full bg-red-50 px-3 py-1 text-xs text-danger">
            {doubleWarn} suspicious double-click{doubleWarn > 1 ? "s" : ""} detected — possible failing switch
          </span>
        )}
        <Btn onClick={() => { setCounts([0,0,0,0,0]); setWheel({ up: 0, down: 0 }); setDoubleWarn(0); }}>Reset</Btn>
      </div>
    </Panel>
  );
}

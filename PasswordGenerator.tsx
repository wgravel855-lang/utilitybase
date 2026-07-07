"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Flag } from "lucide-react";
import { Panel, Btn } from "./ui";

function fmt(ms: number) {
  const cs = Math.floor((ms % 1000) / 10);
  const s = Math.floor(ms / 1000) % 60;
  const m = Math.floor(ms / 60000) % 60;
  const h = Math.floor(ms / 3600000);
  const base = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
  return h > 0 ? `${h}:${base}` : base;
}

export default function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const startRef = useRef(0);
  const baseRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    const loop = () => {
      setElapsed(baseRef.current + (performance.now() - startRef.current));
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [running]);

  const toggle = () => {
    if (running) {
      baseRef.current = baseRef.current + (performance.now() - startRef.current);
      setRunning(false);
    } else {
      startRef.current = performance.now();
      setRunning(true);
    }
  };

  const reset = () => {
    setRunning(false);
    baseRef.current = 0;
    setElapsed(0);
    setLaps([]);
  };

  const lap = () => {
    if (running) setLaps((l) => [elapsed, ...l]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === " ") { e.preventDefault(); toggle(); }
      else if (e.key.toLowerCase() === "l") lap();
      else if (e.key.toLowerCase() === "r") reset();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, elapsed]);

  return (
    <Panel>
      <div className="rounded-xl bg-ink p-8 text-center">
        <p className="font-mono text-5xl font-semibold tabular-nums text-white sm:text-6xl" aria-live="off">{fmt(elapsed)}</p>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <Btn variant="primary" onClick={toggle}>
          <span className="flex items-center gap-1.5">
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "Pause" : elapsed > 0 ? "Resume" : "Start"}
          </span>
        </Btn>
        <Btn onClick={lap} disabled={!running}><span className="flex items-center gap-1.5"><Flag className="h-4 w-4" /> Lap</span></Btn>
        <Btn onClick={reset}><span className="flex items-center gap-1.5"><RotateCcw className="h-4 w-4" /> Reset</span></Btn>
      </div>
      <p className="mt-3 text-center font-mono text-xs text-muted">space start/pause · L lap · R reset</p>

      {laps.length > 0 && (
        <div className="mt-4 max-h-64 overflow-y-auto rounded-xl border border-border bg-bg">
          {laps.map((t, i) => {
            const prev = laps[i + 1] ?? 0;
            return (
              <div key={i} className="flex items-center justify-between border-b border-border px-4 py-2 font-mono text-sm last:border-0">
                <span className="text-muted">Lap {laps.length - i}</span>
                <span className="text-ink-soft">+{fmt(t - prev)}</span>
                <span className="text-ink">{fmt(t)}</span>
              </div>
            );
          })}
        </div>
      )}
    </Panel>
  );
}

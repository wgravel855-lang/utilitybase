"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, BellRing } from "lucide-react";
import { Panel, Btn, Field, inputCls } from "./ui";

const fmt = (totalSec: number) => {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

export default function CountdownTimer() {
  const [h, setH] = useState(0);
  const [m, setM] = useState(5);
  const [s, setS] = useState(0);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const endRef = useRef(0);
  const originalTitle = useRef("");

  useEffect(() => {
    originalTitle.current = document.title;
    return () => {
      document.title = originalTitle.current;
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const left = Math.max(0, Math.round((endRef.current - Date.now()) / 1000));
      setRemaining(left);
      document.title = `${fmt(left)} · UtilityBase`;
      if (left <= 0) {
        setRunning(false);
        setFinished(true);
        document.title = "⏰ Time's up! · UtilityBase";
        alarm();
      }
    };
    tick();
    const t = setInterval(tick, 250);
    return () => clearInterval(t);
  }, [running]);

  const alarm = () => {
    try {
      const ctx = new AudioContext();
      let start = ctx.currentTime;
      for (let i = 0; i < 4; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.4, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.4);
        start += 0.5;
      }
      setTimeout(() => ctx.close().catch(() => undefined), 3000);
    } catch { /* audio unavailable */ }
  };

  const start = () => {
    const total = remaining !== null && remaining > 0 && !finished ? remaining : h * 3600 + m * 60 + s;
    if (total <= 0) return;
    endRef.current = Date.now() + total * 1000;
    setFinished(false);
    setRunning(true);
  };

  const pause = () => {
    setRunning(false);
  };

  const reset = () => {
    setRunning(false);
    setFinished(false);
    setRemaining(null);
    document.title = originalTitle.current;
  };

  const display = remaining !== null ? remaining : h * 3600 + m * 60 + s;

  return (
    <Panel>
      <div className={`rounded-xl p-8 text-center transition-colors ${finished ? "bg-accent" : "bg-ink"}`}>
        <p className="font-mono text-5xl font-semibold tabular-nums text-white sm:text-6xl">{fmt(display)}</p>
        {finished && <p className="mt-2 flex items-center justify-center gap-1.5 font-mono text-sm text-white"><BellRing className="h-4 w-4" /> Time&apos;s up!</p>}
      </div>

      {!running && remaining === null && (
        <>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <Field label="Hours"><input type="number" min={0} max={23} value={h} onChange={(e) => setH(Math.max(0, Number(e.target.value)))} className={inputCls} /></Field>
            <Field label="Minutes"><input type="number" min={0} max={59} value={m} onChange={(e) => setM(Math.max(0, Number(e.target.value)))} className={inputCls} /></Field>
            <Field label="Seconds"><input type="number" min={0} max={59} value={s} onChange={(e) => setS(Math.max(0, Number(e.target.value)))} className={inputCls} /></Field>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {[1, 5, 10, 25].map((min) => (
              <Btn key={min} onClick={() => { setH(0); setM(min); setS(0); }}>{min} min</Btn>
            ))}
          </div>
        </>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-border pt-4">
        {!running ? (
          <Btn variant="primary" onClick={start}>
            <span className="flex items-center gap-1.5"><Play className="h-4 w-4" /> {remaining !== null && !finished ? "Resume" : "Start"}</span>
          </Btn>
        ) : (
          <Btn onClick={pause}><span className="flex items-center gap-1.5"><Pause className="h-4 w-4" /> Pause</span></Btn>
        )}
        <Btn onClick={reset}><span className="flex items-center gap-1.5"><RotateCcw className="h-4 w-4" /> Reset</span></Btn>
      </div>
      <p className="mt-3 text-center text-xs text-muted">The remaining time also shows in the browser tab title, so you can switch tabs.</p>
    </Panel>
  );
}

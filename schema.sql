"use client";

import { useEffect, useRef, useState } from "react";
import { Panel, Stat } from "./ui";

export default function RefreshRateTest() {
  const [live, setLive] = useState(0);
  const [avg, setAvg] = useState(0);
  const [max, setMax] = useState(0);
  const samples = useRef<number[]>([]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let frames = 0;
    let windowStart = last;

    const loop = (now: number) => {
      frames += 1;
      const elapsed = now - windowStart;
      if (elapsed >= 500) {
        const fps = (frames / elapsed) * 1000;
        setLive(Math.round(fps));
        samples.current.push(fps);
        if (samples.current.length > 20) samples.current.shift();
        const mean = samples.current.reduce((a, b) => a + b, 0) / samples.current.length;
        setAvg(Math.round(mean));
        setMax((m) => Math.max(m, Math.round(fps)));
        frames = 0;
        windowStart = now;
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const common = [60, 75, 90, 120, 144, 165, 240];
  const nearest = common.reduce((a, b) => (Math.abs(b - avg) < Math.abs(a - avg) ? b : a), 60);

  return (
    <Panel>
      <div className="rounded-xl bg-ink p-6 text-center">
        <p className="font-mono text-5xl font-semibold tabular-nums text-white">{live || "—"}</p>
        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-white/60">frames per second (live)</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Stat label="Stabilized average" value={avg ? `${avg} Hz` : "measuring…"} />
        <Stat label="Peak measured" value={max ? `${max} Hz` : "—"} />
      </div>
      {avg > 0 && (
        <p className="mt-4 text-sm text-muted">
          Your display appears to be running at about <span className="font-medium text-ink">{nearest} Hz</span>. If your monitor is rated higher, check your OS display settings and cable — refresh rates silently reset more often than you&apos;d think.
        </p>
      )}
    </Panel>
  );
}

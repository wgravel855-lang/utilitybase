"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Pause, Maximize } from "lucide-react";
import { Btn } from "./ui";

const COLORS = [
  { hex: "#FFFFFF", name: "White" },
  { hex: "#000000", name: "Black" },
  { hex: "#FF0000", name: "Red" },
  { hex: "#00FF00", name: "Green" },
  { hex: "#0000FF", name: "Blue" },
];

export default function DeadPixelTest() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  const [isFull, setIsFull] = useState(false);
  const areaRef = useRef<HTMLDivElement>(null);

  const next = useCallback(() => setI((v) => (v + 1) % COLORS.length), []);
  const prev = useCallback(() => setI((v) => (v - 1 + COLORS.length) % COLORS.length), []);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(next, 3000);
    return () => clearInterval(t);
  }, [auto, next]);

  useEffect(() => {
    const onChange = () => setIsFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      window.removeEventListener("keydown", onKey);
    };
  }, [next, prev]);

  const start = async () => {
    try {
      await areaRef.current?.requestFullscreen();
    } catch {
      /* fullscreen unavailable */
    }
  };

  const color = COLORS[i];

  return (
    <div>
      <div
        ref={areaRef}
        className="relative h-72 cursor-pointer overflow-hidden rounded-xl border border-border sm:h-96"
        style={{ backgroundColor: color.hex }}
        onClick={next}
        role="button"
        tabIndex={0}
        aria-label={`Test screen showing ${color.name} — click or press arrow keys to change color`}
        onKeyDown={(e) => e.key === "Enter" && next()}
      >
        <span
          className={`absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 font-mono text-xs backdrop-blur ${color.hex === "#000000" ? "bg-white/20 text-white" : "bg-black/60 text-white"}`}
        >
          {color.name} · {i + 1}/{COLORS.length} · click or ←→ to cycle
        </span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Btn variant="primary" onClick={start}>
          <span className="flex items-center gap-1.5"><Maximize className="h-4 w-4" /> Start test (fullscreen)</span>
        </Btn>
        <Btn onClick={() => setAuto((v) => !v)}>
          <span className="flex items-center gap-1.5">
            {auto ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {auto ? "Stop auto-cycle" : "Auto-cycle (3s)"}
          </span>
        </Btn>
        <div className="flex gap-1.5" role="group" aria-label="Pick test color">
          {COLORS.map((c, idx) => (
            <button
              key={c.hex}
              onClick={() => setI(idx)}
              className={`h-8 w-8 rounded-lg border-2 ${idx === i ? "border-accent" : "border-border"}`}
              style={{ backgroundColor: c.hex }}
              aria-label={c.name}
            />
          ))}
        </div>
        {isFull && <span className="text-xs text-muted">Press Esc to end the test</span>}
      </div>
      <p className="mt-3 text-sm text-muted">
        Tip: clean the screen first — dust looks exactly like a dead pixel. Scan the whole panel on each color.
      </p>
    </div>
  );
}

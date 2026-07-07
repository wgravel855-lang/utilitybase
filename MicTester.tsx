"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Maximize, Minimize } from "lucide-react";
import { Btn } from "./ui";

export default function ColorScreen({
  color: initial,
  name,
  pickable = false,
}: {
  color: string;
  name: string;
  pickable?: boolean;
}) {
  const [color, setColor] = useState(initial);
  const [brightness, setBrightness] = useState(100);
  const [isFull, setIsFull] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const areaRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wakeLock = useRef<{ release: () => Promise<void> } | null>(null);

  const showControls = useCallback(() => {
    setControlsVisible(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setControlsVisible(false), 2500);
  }, []);

  const enterFull = useCallback(async () => {
    try {
      await areaRef.current?.requestFullscreen();
    } catch {
      /* fullscreen unavailable */
    }
  }, []);

  const exitFull = useCallback(async () => {
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined);
  }, []);

  useEffect(() => {
    const onChange = async () => {
      const full = Boolean(document.fullscreenElement);
      setIsFull(full);
      if (full) {
        showControls();
        try {
          const nav = navigator as Navigator & { wakeLock?: { request: (t: string) => Promise<{ release: () => Promise<void> }> } };
          wakeLock.current = (await nav.wakeLock?.request("screen")) ?? null;
        } catch {
          /* wake lock unsupported */
        }
      } else {
        setControlsVisible(true);
        await wakeLock.current?.release().catch(() => undefined);
        wakeLock.current = null;
      }
    };
    document.addEventListener("fullscreenchange", onChange);
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "f" && !e.metaKey && !e.ctrlKey) {
        if (document.fullscreenElement) exitFull();
        else enterFull();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      window.removeEventListener("keydown", onKey);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [enterFull, exitFull, showControls]);

  const overlayOpacity = 1 - brightness / 100;

  return (
    <div>
      <div
        ref={areaRef}
        className="relative h-72 cursor-pointer overflow-hidden rounded-xl border border-border sm:h-96"
        style={{ backgroundColor: color }}
        onClick={() => (isFull ? showControls() : enterFull())}
        onMouseMove={() => isFull && showControls()}
        role="button"
        tabIndex={0}
        aria-label={`${name} display area — click for fullscreen`}
        onKeyDown={(e) => e.key === "Enter" && enterFull()}
      >
        <div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: overlayOpacity }} />
        {isFull && (
          <div
            className={`absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-xl bg-black/70 px-4 py-2.5 text-white backdrop-blur transition-opacity ${controlsVisible ? "opacity-100" : "opacity-0"}`}
            onClick={(e) => e.stopPropagation()}
          >
            {pickable && (
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} aria-label="Screen color" className="h-7 w-9 cursor-pointer rounded border-0 bg-transparent" />
            )}
            <input
              type="range"
              min={10}
              max={100}
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              aria-label="Brightness"
              className="w-32"
            />
            <button onClick={exitFull} className="flex items-center gap-1 text-sm" aria-label="Exit fullscreen">
              <Minimize className="h-4 w-4" /> Exit
            </button>
          </div>
        )}
        {!isFull && (
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 font-mono text-xs text-white backdrop-blur">
            click for fullscreen · press F
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Btn variant="primary" onClick={enterFull}>
          <span className="flex items-center gap-1.5"><Maximize className="h-4 w-4" /> Enter fullscreen</span>
        </Btn>
        {pickable && (
          <label className="flex items-center gap-2 text-sm text-ink-soft">
            Color
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} aria-label="Screen color" className="h-8 w-10 cursor-pointer rounded border border-border bg-surface" />
            <input
              value={color.toUpperCase()}
              onChange={(e) => {
                const v = e.target.value;
                if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) setColor(v);
              }}
              className="w-24 rounded-lg border border-border bg-bg px-2 py-1.5 font-mono text-sm outline-none focus:border-accent"
              aria-label="Hex color code"
            />
          </label>
        )}
        <label className="flex items-center gap-2 text-sm text-ink-soft">
          Brightness
          <input type="range" min={10} max={100} value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} aria-label="Brightness" className="w-32" />
          <span className="w-10 font-mono text-xs tabular-nums text-muted">{brightness}%</span>
        </label>
      </div>
    </div>
  );
}

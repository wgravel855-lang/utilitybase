"use client";

import { useEffect, useState } from "react";
import { Panel, Stat, CopyBtn } from "./ui";

interface Info {
  screenW: number; screenH: number; availW: number; availH: number;
  viewW: number; viewH: number; dpr: number; depth: number; orientation: string;
}

export default function ScreenResolution() {
  const [info, setInfo] = useState<Info | null>(null);

  useEffect(() => {
    const read = () =>
      setInfo({
        screenW: window.screen.width,
        screenH: window.screen.height,
        availW: window.screen.availWidth,
        availH: window.screen.availHeight,
        viewW: window.innerWidth,
        viewH: window.innerHeight,
        dpr: window.devicePixelRatio,
        depth: window.screen.colorDepth,
        orientation: window.matchMedia("(orientation: portrait)").matches ? "Portrait" : "Landscape",
      });
    read();
    window.addEventListener("resize", read);
    window.addEventListener("orientationchange", read);
    return () => {
      window.removeEventListener("resize", read);
      window.removeEventListener("orientationchange", read);
    };
  }, []);

  if (!info) return <Panel><p className="text-sm text-muted">Reading display information…</p></Panel>;

  const physW = Math.round(info.screenW * info.dpr);
  const physH = Math.round(info.screenH * info.dpr);
  const summary = `Screen: ${info.screenW}×${info.screenH} (physical ~${physW}×${physH}) · Viewport: ${info.viewW}×${info.viewH} · DPR: ${info.dpr} · Color depth: ${info.depth}-bit · ${info.orientation}`;

  return (
    <Panel>
      <div className="rounded-xl bg-ink p-6 text-center">
        <p className="font-mono text-4xl font-semibold tabular-nums text-white sm:text-5xl">
          {info.screenW} × {info.screenH}
        </p>
        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-white/60">your screen resolution</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Stat label="Viewport" value={`${info.viewW}×${info.viewH}`} />
        <Stat label="Available" value={`${info.availW}×${info.availH}`} />
        <Stat label="Pixel ratio" value={`${info.dpr}×`} />
        <Stat label="Physical (est.)" value={`${physW}×${physH}`} />
        <Stat label="Color depth" value={`${info.depth}-bit`} />
        <Stat label="Orientation" value={info.orientation} />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <CopyBtn text={summary} label="Copy summary" />
        <p className="text-xs text-muted">Values update live — try resizing the window.</p>
      </div>
    </Panel>
  );
}

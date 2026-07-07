"use client";

import { useState } from "react";
import { Pipette } from "lucide-react";
import { Panel, Btn, CopyBtn, inputCls } from "./ui";

function hexToRgb(hex: string) {
  const m = hex.replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(m)) return null;
  return {
    r: parseInt(m.slice(0, 2), 16),
    g: parseInt(m.slice(2, 4), 16),
    b: parseInt(m.slice(4, 6), 16),
  };
}

function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function mix(hex: string, target: number, amount: number) {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const f = (c: number) => Math.round(c + (target - c) * amount);
  return `#${[f(rgb.r), f(rgb.g), f(rgb.b)].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

function Swatch({ color }: { color: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(color.toUpperCase());
          setCopied(true);
          setTimeout(() => setCopied(false), 1000);
        } catch { /* noop */ }
      }}
      className="group flex flex-col items-center gap-1"
      aria-label={`Copy ${color}`}
    >
      <span className="h-10 w-full rounded-lg border border-border" style={{ backgroundColor: color }} />
      <span className="font-mono text-[10px] text-muted group-hover:text-ink">{copied ? "copied!" : color.toUpperCase()}</span>
    </button>
  );
}

export default function ColorPicker() {
  const [hex, setHex] = useState("#0F766E");
  const rgb = hexToRgb(hex);
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;

  const eyedrop = async () => {
    type EyeDropperCtor = new () => { open: () => Promise<{ sRGBHex: string }> };
    const w = window as Window & { EyeDropper?: EyeDropperCtor };
    if (!w.EyeDropper) return;
    try {
      const result = await new w.EyeDropper().open();
      setHex(result.sRGBHex);
    } catch { /* cancelled */ }
  };

  const hasEyeDropper = typeof window !== "undefined" && "EyeDropper" in window;
  const tints = [0.8, 0.6, 0.4, 0.2].map((a) => mix(hex, 255, a));
  const shades = [0.2, 0.4, 0.6, 0.8].map((a) => mix(hex, 0, a));

  return (
    <Panel>
      <div className="flex flex-wrap items-center gap-4">
        <input
          type="color"
          value={hex}
          onChange={(e) => setHex(e.target.value)}
          className="h-24 w-24 cursor-pointer rounded-xl border border-border bg-surface"
          aria-label="Pick a color"
        />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <span className="eyebrow w-10">Hex</span>
            <input
              value={hex.toUpperCase()}
              onChange={(e) => {
                const v = e.target.value;
                if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) setHex(v);
              }}
              className={inputCls + " max-w-40 font-mono"}
              aria-label="Hex value"
            />
            <CopyBtn text={hex.toUpperCase()} />
          </div>
          {rgb && (
            <div className="flex items-center gap-2">
              <span className="eyebrow w-10">RGB</span>
              <code className="rounded-lg border border-border bg-bg px-3 py-2 font-mono text-sm">rgb({rgb.r}, {rgb.g}, {rgb.b})</code>
              <CopyBtn text={`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`} />
            </div>
          )}
          {hsl && (
            <div className="flex items-center gap-2">
              <span className="eyebrow w-10">HSL</span>
              <code className="rounded-lg border border-border bg-bg px-3 py-2 font-mono text-sm">hsl({hsl.h}, {hsl.s}%, {hsl.l}%)</code>
              <CopyBtn text={`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`} />
            </div>
          )}
        </div>
      </div>

      {hasEyeDropper && (
        <div className="mt-4">
          <Btn onClick={eyedrop}><span className="flex items-center gap-1.5"><Pipette className="h-4 w-4" /> Pick from screen</span></Btn>
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="eyebrow mb-2">Tints (click to copy)</p>
          <div className="grid grid-cols-4 gap-2">{tints.map((t) => <Swatch key={t} color={t} />)}</div>
        </div>
        <div>
          <p className="eyebrow mb-2">Shades (click to copy)</p>
          <div className="grid grid-cols-4 gap-2">{shades.map((s) => <Swatch key={s} color={s} />)}</div>
        </div>
      </div>
    </Panel>
  );
}

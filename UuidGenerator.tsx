"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, Square } from "lucide-react";
import { Panel, Btn } from "./ui";

type Channel = "left" | "right" | "stereo";

export default function SpeakerTest() {
  const [playing, setPlaying] = useState<Channel | null>(null);
  const [freq, setFreq] = useState(440);
  const [volume, setVolume] = useState(30);
  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const panRef = useRef<StereoPannerNode | null>(null);

  const stop = () => {
    oscRef.current?.stop();
    oscRef.current = null;
    ctxRef.current?.close().catch(() => undefined);
    ctxRef.current = null;
    setPlaying(null);
  };

  const play = (channel: Channel) => {
    stop();
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const pan = ctx.createStereoPanner();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.value = volume / 100;
    pan.pan.value = channel === "left" ? -1 : channel === "right" ? 1 : 0;
    osc.connect(gain).connect(pan).connect(ctx.destination);
    osc.start();
    ctxRef.current = ctx;
    oscRef.current = osc;
    gainRef.current = gain;
    panRef.current = pan;
    setPlaying(channel);
  };

  useEffect(() => {
    if (oscRef.current) oscRef.current.frequency.value = freq;
  }, [freq]);
  useEffect(() => {
    if (gainRef.current) gainRef.current.gain.value = volume / 100;
  }, [volume]);
  useEffect(() => () => stop(), []);

  return (
    <Panel>
      <div className="grid grid-cols-3 gap-3">
        {(["left", "stereo", "right"] as Channel[]).map((ch) => (
          <button
            key={ch}
            onClick={() => (playing === ch ? stop() : play(ch))}
            className={`flex flex-col items-center gap-2 rounded-xl border p-6 transition-colors ${
              playing === ch ? "border-accent bg-accent-soft text-accent" : "border-border bg-bg text-ink-soft hover:border-border-strong"
            }`}
            aria-pressed={playing === ch}
          >
            <Volume2 className={`h-6 w-6 ${playing === ch ? "animate-pulse" : ""}`} aria-hidden="true" />
            <span className="text-sm font-medium capitalize">{ch}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-1.5 flex justify-between">Frequency <span className="font-mono normal-case tracking-normal">{freq} Hz</span></span>
          <input type="range" min={40} max={15000} value={freq} onChange={(e) => setFreq(Number(e.target.value))} className="w-full" aria-label="Tone frequency" />
        </label>
        <label className="block">
          <span className="eyebrow mb-1.5 flex justify-between">Volume <span className="font-mono normal-case tracking-normal">{volume}%</span></span>
          <input type="range" min={0} max={100} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-full" aria-label="Volume" />
        </label>
      </div>

      <div className="mt-4 flex items-center gap-3">
        {playing && (
          <Btn onClick={stop}><span className="flex items-center gap-1.5"><Square className="h-4 w-4" /> Stop</span></Btn>
        )}
        <p className="text-xs text-muted">Start at a low volume, especially with headphones. Tones are generated locally with the Web Audio API.</p>
      </div>
    </Panel>
  );
}

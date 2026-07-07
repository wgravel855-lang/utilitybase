"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";
import { Panel, Btn, Field, inputCls } from "./ui";

export default function MicTester() {
  const [running, setRunning] = useState(false);
  const [level, setLevel] = useState(0);
  const [peak, setPeak] = useState(0);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [deviceId, setDeviceId] = useState("");
  const [error, setError] = useState("");
  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef(0);

  const stop = () => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    ctxRef.current?.close().catch(() => undefined);
    ctxRef.current = null;
    setRunning(false);
    setLevel(0);
  };

  const start = async (id?: string) => {
    stop();
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: id ? { deviceId: { exact: id } } : true,
      });
      streamRef.current = stream;
      const ctx = new AudioContext();
      ctxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      const loop = () => {
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const v = (data[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / data.length);
        const pct = Math.min(100, Math.round(rms * 300));
        setLevel(pct);
        setPeak((p) => Math.max(p * 0.995, pct));
        rafRef.current = requestAnimationFrame(loop);
      };
      loop();
      setRunning(true);
      const list = await navigator.mediaDevices.enumerateDevices();
      setDevices(list.filter((d) => d.kind === "audioinput"));
    } catch (e) {
      const err = e as DOMException;
      if (err.name === "NotAllowedError") setError("Microphone access was denied. Allow it from the padlock icon in the address bar, then retry.");
      else if (err.name === "NotFoundError") setError("No microphone was found. Check that one is connected and enabled.");
      else if (err.name === "NotReadableError") setError("The microphone is in use by another application. Close it and retry.");
      else setError("Couldn't access the microphone. Check your device and browser settings.");
    }
  };

  useEffect(() => () => stop(), []);

  const bars = 24;

  return (
    <Panel>
      <div className="flex h-40 items-end justify-center gap-1.5 rounded-xl border border-border bg-ink p-6" aria-label="Microphone level meter" role="img">
        {Array.from({ length: bars }).map((_, i) => {
          const threshold = ((i + 1) / bars) * 100;
          const active = level >= threshold;
          const isPeakBar = Math.abs(peak - threshold) < 100 / bars;
          return (
            <div
              key={i}
              className={`w-3 rounded-sm transition-all duration-75 ${active ? (threshold > 85 ? "bg-red-400" : "bg-teal-400") : isPeakBar && running ? "bg-white/40" : "bg-white/10"}`}
              style={{ height: `${20 + (i / bars) * 80}%` }}
            />
          );
        })}
      </div>

      {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>}

      <div className="mt-4 flex flex-wrap items-end gap-3">
        {!running ? (
          <Btn variant="primary" onClick={() => start(deviceId || undefined)}>
            <span className="flex items-center gap-1.5"><Mic className="h-4 w-4" /> Start test</span>
          </Btn>
        ) : (
          <Btn onClick={stop}>
            <span className="flex items-center gap-1.5"><Square className="h-4 w-4" /> Stop</span>
          </Btn>
        )}
        {devices.length > 1 && (
          <Field label="Input device">
            <select
              value={deviceId}
              onChange={(e) => { setDeviceId(e.target.value); start(e.target.value); }}
              className={inputCls + " max-w-64"}
            >
              {devices.map((d, i) => (
                <option key={d.deviceId} value={d.deviceId}>{d.label || `Microphone ${i + 1}`}</option>
              ))}
            </select>
          </Field>
        )}
        {running && <span className="font-mono text-xs text-muted">speak — the meter should move</span>}
      </div>
      <p className="mt-3 text-xs text-muted">Audio is analyzed locally to draw the meter. Nothing is recorded or transmitted.</p>
    </Panel>
  );
}

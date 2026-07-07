"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Square, FlipHorizontal2, Maximize, Download } from "lucide-react";
import { Panel, Btn, Field, inputCls } from "./ui";

export default function WebcamTester() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [running, setRunning] = useState(false);
  const [mirror, setMirror] = useState(true);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [deviceId, setDeviceId] = useState("");
  const [error, setError] = useState("");
  const [res, setRes] = useState("");

  const stop = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setRunning(false);
    setRes("");
  };

  const start = async (id?: string) => {
    stop();
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: id ? { deviceId: { exact: id } } : true,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        const s = stream.getVideoTracks()[0]?.getSettings();
        if (s?.width && s?.height) setRes(`${s.width}×${s.height}`);
      }
      setRunning(true);
      const list = await navigator.mediaDevices.enumerateDevices();
      setDevices(list.filter((d) => d.kind === "videoinput"));
    } catch (e) {
      const err = e as DOMException;
      if (err.name === "NotAllowedError") setError("Camera access was denied. Allow it from the padlock icon in the address bar, then retry.");
      else if (err.name === "NotFoundError") setError("No camera was found. Check that one is connected and enabled.");
      else if (err.name === "NotReadableError") setError("The camera is in use by another app (Zoom, Teams…). Close it and retry.");
      else setError("Couldn't access the camera. Check your device and browser settings.");
    }
  };

  useEffect(() => () => stop(), []);

  const snapshot = () => {
    const video = videoRef.current;
    if (!video || !running) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (mirror) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0);
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "webcam-snapshot.png";
    a.click();
  };

  return (
    <Panel>
      <div className="relative overflow-hidden rounded-xl border border-border bg-ink">
        <video
          ref={videoRef}
          playsInline
          muted
          className={`aspect-video w-full object-cover ${mirror ? "-scale-x-100" : ""}`}
        />
        {!running && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white/60">
            <Camera className="h-8 w-8" aria-hidden="true" />
            <p className="mt-2 text-sm">Camera preview appears here</p>
          </div>
        )}
        {res && <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-xs text-white">{res}</span>}
      </div>

      {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>}

      <div className="mt-4 flex flex-wrap items-end gap-3">
        {!running ? (
          <Btn variant="primary" onClick={() => start(deviceId || undefined)}>
            <span className="flex items-center gap-1.5"><Camera className="h-4 w-4" /> Start camera</span>
          </Btn>
        ) : (
          <>
            <Btn onClick={stop}><span className="flex items-center gap-1.5"><Square className="h-4 w-4" /> Stop</span></Btn>
            <Btn onClick={() => setMirror((v) => !v)}><span className="flex items-center gap-1.5"><FlipHorizontal2 className="h-4 w-4" /> {mirror ? "Unmirror" : "Mirror"}</span></Btn>
            <Btn onClick={() => videoRef.current?.requestFullscreen().catch(() => undefined)}><span className="flex items-center gap-1.5"><Maximize className="h-4 w-4" /> Fullscreen</span></Btn>
            <Btn onClick={snapshot}><span className="flex items-center gap-1.5"><Download className="h-4 w-4" /> Snapshot</span></Btn>
          </>
        )}
        {devices.length > 1 && (
          <Field label="Camera">
            <select value={deviceId} onChange={(e) => { setDeviceId(e.target.value); start(e.target.value); }} className={inputCls + " max-w-64"}>
              {devices.map((d, i) => (
                <option key={d.deviceId} value={d.deviceId}>{d.label || `Camera ${i + 1}`}</option>
              ))}
            </select>
          </Field>
        )}
      </div>
      <p className="mt-3 text-xs text-muted">Video stays in your browser — nothing is recorded or uploaded. Snapshots download directly to your device.</p>
    </Panel>
  );
}

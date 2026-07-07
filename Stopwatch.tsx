"use client";

import { useRef, useState } from "react";
import { Upload, Download } from "lucide-react";
import { Panel, Btn, Field, inputCls } from "./ui";

export default function ImageResizer() {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState("");
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [lock, setLock] = useState(true);
  const [format, setFormat] = useState<"image/jpeg" | "image/png" | "image/webp">("image/jpeg");
  const inputRef = useRef<HTMLInputElement>(null);

  const load = (file: File) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      setImg(image);
      setFileName(file.name.replace(/\.[^.]+$/, ""));
      setWidth(image.naturalWidth);
      setHeight(image.naturalHeight);
      URL.revokeObjectURL(url);
    };
    image.src = url;
  };

  const setW = (w: number) => {
    setWidth(w);
    if (lock && img) setHeight(Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth)));
  };
  const setH = (h: number) => {
    setHeight(h);
    if (lock && img) setWidth(Math.max(1, Math.round((h * img.naturalWidth) / img.naturalHeight)));
  };

  const download = () => {
    if (!img || width < 1 || height < 1) return;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (format === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);
    }
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, width, height);
    const ext = format === "image/jpeg" ? "jpg" : format === "image/png" ? "png" : "webp";
    const a = document.createElement("a");
    a.href = canvas.toDataURL(format, 0.92);
    a.download = `${fileName || "resized"}-${width}x${height}.${ext}`;
    a.click();
  };

  return (
    <Panel>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && load(e.target.files[0])} />
      {!img ? (
        <button
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f?.type.startsWith("image/")) load(f); }}
          className="flex h-48 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border-strong bg-bg text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <Upload className="h-6 w-6" aria-hidden="true" />
          <span className="text-sm font-medium">Choose an image or drop it here</span>
          <span className="text-xs">Processed locally — never uploaded</span>
        </button>
      ) : (
        <>
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt="Preview" className="h-24 w-24 rounded-lg border border-border object-contain" />
            <div className="text-sm">
              <p className="font-medium text-ink">{fileName}</p>
              <p className="font-mono text-xs text-muted">original {img.naturalWidth}×{img.naturalHeight}</p>
              <button onClick={() => inputRef.current?.click()} className="mt-1 text-xs text-accent underline underline-offset-2">Choose a different image</button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Field label="Width (px)"><input type="number" min={1} value={width} onChange={(e) => setW(Number(e.target.value))} className={inputCls} /></Field>
            <Field label="Height (px)"><input type="number" min={1} value={height} onChange={(e) => setH(Number(e.target.value))} className={inputCls} /></Field>
            <Field label="Format">
              <select value={format} onChange={(e) => setFormat(e.target.value as typeof format)} className={inputCls}>
                <option value="image/jpeg">JPEG</option>
                <option value="image/png">PNG</option>
                <option value="image/webp">WebP</option>
              </select>
            </Field>
            <label className="flex items-end gap-1.5 pb-2 text-sm text-ink-soft"><input type="checkbox" checked={lock} onChange={(e) => setLock(e.target.checked)} /> Lock aspect ratio</label>
          </div>
          <div className="mt-4 border-t border-border pt-4">
            <Btn variant="primary" onClick={download}><span className="flex items-center gap-1.5"><Download className="h-4 w-4" /> Resize &amp; download</span></Btn>
          </div>
        </>
      )}
    </Panel>
  );
}

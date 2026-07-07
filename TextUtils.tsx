"use client";

import { useEffect, useRef, useState } from "react";
import { Upload, Download } from "lucide-react";
import { Panel, Btn, Field, inputCls } from "./ui";

const fmtSize = (b: number) => (b > 1048576 ? `${(b / 1048576).toFixed(2)} MB` : `${(b / 1024).toFixed(0)} KB`);

export default function ImageCompressor() {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [origSize, setOrigSize] = useState(0);
  const [fileName, setFileName] = useState("");
  const [quality, setQuality] = useState(80);
  const [format, setFormat] = useState<"image/jpeg" | "image/webp">("image/jpeg");
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = (file: File) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      setImg(image);
      setOrigSize(file.size);
      setFileName(file.name.replace(/\.[^.]+$/, ""));
    };
    image.src = url;
  };

  useEffect(() => {
    if (!img) return;
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (format === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        setResult((prev) => {
          if (prev) URL.revokeObjectURL(prev.url);
          return { blob, url: URL.createObjectURL(blob) };
        });
      },
      format,
      quality / 100
    );
  }, [img, quality, format]);

  const savings = result && origSize ? Math.round((1 - result.blob.size / origSize) * 100) : 0;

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
          <span className="text-xs">Compressed locally — never uploaded</span>
        </button>
      ) : (
        <>
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt="Preview" className="h-24 w-24 rounded-lg border border-border object-contain" />
            <div className="text-sm">
              <p className="font-medium text-ink">{fileName}</p>
              <p className="font-mono text-xs text-muted">{img.naturalWidth}×{img.naturalHeight} · original {fmtSize(origSize)}</p>
              <button onClick={() => inputRef.current?.click()} className="mt-1 text-xs text-accent underline underline-offset-2">Choose a different image</button>
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="eyebrow mb-1.5 flex justify-between">Quality <span className="font-mono normal-case tracking-normal">{quality}%</span></span>
              <input type="range" min={10} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full" />
            </label>
            <Field label="Output format">
              <select value={format} onChange={(e) => setFormat(e.target.value as typeof format)} className={inputCls}>
                <option value="image/jpeg">JPEG</option>
                <option value="image/webp">WebP</option>
              </select>
            </Field>
          </div>
          {result && (
            <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-bg p-4">
              <div>
                <p className="font-mono text-xl font-semibold text-ink">{fmtSize(result.blob.size)}</p>
                <p className="eyebrow mt-0.5">compressed size</p>
              </div>
              <div className={`rounded-full px-3 py-1 font-mono text-sm ${savings > 0 ? "bg-accent-soft text-accent" : "bg-red-50 text-danger"}`}>
                {savings > 0 ? `−${savings}%` : `+${-savings}%`}
              </div>
              <div className="ml-auto">
                <Btn variant="primary" onClick={() => {
                  const a = document.createElement("a");
                  a.href = result.url;
                  a.download = `${fileName || "compressed"}.${format === "image/jpeg" ? "jpg" : "webp"}`;
                  a.click();
                }}>
                  <span className="flex items-center gap-1.5"><Download className="h-4 w-4" /> Download</span>
                </Btn>
              </div>
            </div>
          )}
        </>
      )}
    </Panel>
  );
}

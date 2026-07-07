"use client";

// Small shared UI primitives for tool components.
import { useState, type ReactNode } from "react";
import { Copy, Check } from "lucide-react";

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-border bg-surface p-5 sm:p-6 ${className}`}>{children}</div>;
}

export function Btn({
  children,
  onClick,
  variant = "default",
  className = "",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "default" | "primary" | "ghost";
  className?: string;
  disabled?: boolean;
}) {
  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent-hover border border-accent"
      : variant === "ghost"
        ? "border border-transparent text-ink-soft hover:bg-bg"
        : "border border-border bg-surface text-ink-soft hover:border-border-strong hover:text-ink";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`}
    >
      {children}
    </button>
  );
}

export function CopyBtn({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Btn
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1400);
        } catch {
          /* clipboard unavailable */
        }
      }}
    >
      <span className="flex items-center gap-1.5">
        {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Copied" : label}
      </span>
    </Btn>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}

export const inputCls =
  "w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none placeholder:text-faint focus:border-accent";
export const textareaCls =
  "w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm leading-relaxed outline-none placeholder:text-faint focus:border-accent font-mono";

export function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-border bg-bg px-3 py-2.5">
      <p className="font-mono text-lg font-semibold tabular-nums text-ink">{value}</p>
      <p className="eyebrow mt-0.5">{label}</p>
    </div>
  );
}

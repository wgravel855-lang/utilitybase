@import "tailwindcss";

@theme {
  --color-bg: #fafaf9;
  --color-surface: #ffffff;
  --color-border: #e7e5e4;
  --color-border-strong: #d6d3d1;
  --color-ink: #1c1917;
  --color-ink-soft: #44403c;
  --color-muted: #78716c;
  --color-faint: #a8a29e;
  --color-accent: #0f766e;
  --color-accent-hover: #115e59;
  --color-accent-soft: #f0fdfa;
  --color-accent-border: #99f6e4;
  --color-danger: #b91c1c;
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SF Mono", monospace;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--color-bg);
  color: var(--color-ink);
  font-feature-settings: "cv11", "ss01";
  -webkit-font-smoothing: antialiased;
}

::selection {
  background: #ccfbf1;
  color: #134e4a;
}

/* Focus visibility for accessibility */
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
  border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Utility label — the site's monospace signature */
.eyebrow {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-muted);
}

kbd {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  border: 1px solid var(--color-border-strong);
  border-bottom-width: 2px;
  border-radius: 5px;
  padding: 1px 5px;
  background: var(--color-surface);
  color: var(--color-muted);
}

/* Dotted grid used in the hero */
.dot-grid {
  background-image: radial-gradient(circle, #d6d3d1 1px, transparent 1px);
  background-size: 22px 22px;
  mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%);
  -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%);
}

input[type="range"] {
  accent-color: var(--color-accent);
}

input[type="checkbox"] {
  accent-color: var(--color-accent);
}

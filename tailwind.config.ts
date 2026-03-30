import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design System tokens
        "ds-bg":             "#0D1117",
        "ds-surface":        "#161B22",
        "ds-surface-raised": "#1C2128",
        "ds-border":         "#30363D",
        "ds-text":           "#E6EDF3",
        "ds-muted":          "#8B949E",
        "ds-primary":        "#00D4FF",
        "ds-danger":         "#F85149",
        "ds-success":        "#3FB950",
        // Legacy Figma aliases (kept for detail page components)
        background: "#0D1117",
        card:       "#161B22",
        border:     "#30363D",
        accent:     "#00D4FF",
        "accent-hover": "#00B8D9",
        "text-muted": "#8B949E",
      },
      fontFamily: {
        display:       ["var(--font-rajdhani)", "sans-serif"],
        body:          ["var(--font-inter)", "sans-serif"],
        mono:          ["var(--font-mono)", "monospace"],
        "plus-jakarta": ["var(--font-plus-jakarta)", "sans-serif"],
      },
      boxShadow: {
        "ds-sm":   "0 1px 3px rgba(0,0,0,0.4)",
        "ds-md":   "0 4px 12px rgba(0,0,0,0.5)",
        "ds-lg":   "0 10px 30px rgba(0,0,0,0.6)",
        "ds-xl":   "0 20px 50px rgba(0,0,0,0.7)",
        "ds-glow": "0 0 20px rgba(0,212,255,0.25)",
      },
      borderRadius: {
        "ds-sm": "6px",
        "ds-md": "8px",
        "ds-lg": "12px",
        "ds-xl": "16px",
      },
      transitionDuration: {
        fast: "150ms",
        base: "200ms",
        slow: "300ms",
      },
    },
  },
  plugins: [],
};
export default config;

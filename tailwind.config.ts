import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: {
          base: "hsl(var(--obsidian-base))",
          muted: "hsl(var(--obsidian-muted))",
          panel: "hsl(var(--obsidian-panel))",
          sidebar: "hsl(var(--obsidian-sidebar))",
          topbar: "hsl(var(--obsidian-topbar))",
          raised: "hsl(var(--obsidian-raised))",
          line: "hsl(var(--obsidian-line))",
          text: "hsl(var(--obsidian-text))",
          soft: "hsl(var(--obsidian-soft))",
          faint: "hsl(var(--obsidian-faint))",
          dim: "hsl(var(--obsidian-dim))",
          accent: "hsl(var(--obsidian-accent))",
        },
      },
      boxShadow: {
        panel: "inset 0 1px 0 hsl(var(--obsidian-line) / 0.7)",
      },
    },
  },
  plugins: [],
};

export default config;

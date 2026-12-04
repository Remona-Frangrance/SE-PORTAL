import type { Config } from "tailwindcss";
export default {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: {
      bg: "rgb(var(--bg) / <alpha-value>)", surface: "rgb(var(--surface) / <alpha-value>)",
      ink: "rgb(var(--ink) / <alpha-value>)", muted: "rgb(var(--muted) / <alpha-value>)",
      line: "rgb(var(--line) / <alpha-value>)", brand: "rgb(var(--brand) / <alpha-value>)",
      accent: "rgb(var(--accent) / <alpha-value>)", danger: "rgb(var(--danger) / <alpha-value>)",
    },
    fontFamily: { sans: ["var(--font-plex)", "system-ui", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;

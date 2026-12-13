import type { Config } from "tailwindcss";
export default {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { brand: "#065F46", gold: "#D97706", page: "var(--page)", soft: "var(--soft)", ink: "var(--ink)", line: "var(--line)", accent: "var(--accent)" },
    fontFamily: { sans: ["var(--font-ar)", "var(--font-en)", "system-ui", "sans-serif"] },
  } },
} satisfies Config;

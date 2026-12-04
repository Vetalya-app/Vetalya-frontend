import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary)",
        surface: "var(--surface)",
        muted: "var(--muted)",
        foreground: "var(--text)",
      },
    },
  },
} satisfies Config;

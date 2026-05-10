import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-tajawal)", "Tahoma", "system-ui", "sans-serif"],
        display: ["var(--font-syne)", "var(--font-tajawal)", "system-ui", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        andalousi: {
          void: "#05060a",
          night: "#07090f",
          panel: "#0a0c12",
          navy: "#0a1628",
          gold: "#c9a227",
          goldsoft: "#e8d48b",
        },
      },
      boxShadow: {
        luxury: "0 24px 80px -20px rgba(0, 0, 0, 0.65)",
        gold: "0 12px 40px -12px rgba(201, 162, 39, 0.25)",
      },
      backgroundImage: {
        "luxury-radial":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201, 162, 39, 0.12), transparent)",
      },
    },
  },
  plugins: [],
} satisfies Config;

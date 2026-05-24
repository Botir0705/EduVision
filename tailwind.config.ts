import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        ink: {
          50: "#f7f7f8",
          100: "#ebebef",
          200: "#d3d4dc",
          300: "#aeb0bd",
          400: "#82859a",
          500: "#5f6378",
          600: "#494c5e",
          700: "#3a3c4b",
          800: "#222330",
          900: "#16171f",
          950: "#0a0b12",
        },
        accent: {
          DEFAULT: "#7c5cff",
          soft: "#9d83ff",
          glow: "#b7a1ff",
        },
        signal: {
          good: "#3ddc97",
          warn: "#ffb454",
          risk: "#ff6b6b",
        },
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(ellipse at top, rgba(124,92,255,0.18), transparent 50%), radial-gradient(ellipse at bottom, rgba(61,220,151,0.10), transparent 60%)",
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
      boxShadow: {
        glow: "0 0 80px -10px rgba(124,92,255,0.55)",
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 50px -20px rgba(0,0,0,0.6)",
      },
      animation: {
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        "rise": "rise 0.6s ease-out",
      },
      keyframes: {
        pulseSoft: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

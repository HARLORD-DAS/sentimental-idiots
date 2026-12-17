import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050816",
          900: "#090E23",
          800: "#0F1736",
          700: "#17224D",
        },
        electric: {
          400: "#38BDF8",
          500: "#0EA5E9",
          600: "#2563EB",
        },
        neon: {
          purple: "#8B5CF6",
          violet: "#A855F7",
          cyan: "#06B6D4",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow":
          "radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.22), transparent 45%), radial-gradient(circle at 80% 10%, rgba(14, 165, 233, 0.2), transparent 45%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scan-line": "scanLine 2.2s ease-in-out infinite",
      },
      keyframes: {
        scanLine: {
          "0%, 100%": { top: "8%" },
          "50%": { top: "88%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

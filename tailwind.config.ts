import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#C8A24A",
          light: "#E0C383",
          dim: "#8A6F32",
        },
        ink: {
          DEFAULT: "#0A0A0A",
          surface: "#161513",
        },
        paper: {
          DEFAULT: "#FFFFFF",
          surface: "#F6F4EF",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        "gold-glow":
          "radial-gradient(circle at 50% 50%, rgba(200,162,74,0.35), transparent 70%)",
      },
      letterSpacing: {
        widest2: "0.32em",
      },
    },
  },
  plugins: [],
};

export default config;

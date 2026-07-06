import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1E293B",
        "on-primary": "#FFFFFF",
        secondary: "#334155",
        accent: "#DC2626",
        background: "#F8FAFC",
        foreground: "#0F172A",
        muted: "#E9EDF1",
        border: "#E2E8F0",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      transitionDuration: {
        DEFAULT: "180ms",
      },
    },
  },
  plugins: [],
};

export default config;

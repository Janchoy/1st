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
        paper: "#F8F7F4",
        "paper-dark": "#F0EEE9",
        ink: "#1A1918",
        "ink-2": "#3D3A36",
        "ink-3": "#6B6560",
        "ink-4": "#9B958F",
        border: "#E5E3DE",
        "border-strong": "#C8C4BE",
        accent: "#1D4ED8",
        "accent-light": "#EFF6FF",
        "accent-hover": "#1E40AF",
        positive: "#166534",
        "positive-light": "#F0FDF4",
        warning: "#92400E",
        "warning-light": "#FFFBEB",
        critical: "#991B1B",
        "critical-light": "#FEF2F2",
        inference: "#4338CA",
        "inference-light": "#EEF2FF",
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["SFMono-Regular", "Consolas", "Liberation Mono", "Menlo", "monospace"],
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
      },
      maxWidth: {
        "8xl": "88rem",
      },
      letterSpacing: {
        widest: "0.2em",
      },
    },
  },
  plugins: [],
};

export default config;

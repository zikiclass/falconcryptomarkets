import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",

  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],

  theme: {
    extend: {
      colors: {
        // Theme-aware colors
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",

        surface: "hsl(var(--surface) / <alpha-value>)",
        "surface-secondary": "hsl(var(--surface-secondary) / <alpha-value>)",

        border: "hsl(var(--border) / <alpha-value>)",
        muted: "hsl(var(--muted) / <alpha-value>)",

        accent: "hsl(var(--accent) / <alpha-value>)",
        "accent-foreground": "hsl(var(--accent-foreground) / <alpha-value>)",

        // Your existing brand colors
        ink: "#0C1A2A",
        panel: "#12263B",
        line: "#223C58",
        fog: "#E8EEF4",
        mute: "#8EA3B8",
        gold: "#E3B04B",
        up: "#4CC38A",
        down: "#F0616D",
      },

      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },

  plugins: [],
};

export default config;

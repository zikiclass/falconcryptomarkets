import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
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

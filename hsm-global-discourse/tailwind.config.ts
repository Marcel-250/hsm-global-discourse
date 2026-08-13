import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Imigongo palette — kept strictly monochrome, no color accent.
        ink: "#0B0B0A",       // primary black (art's dark pigment)
        paper: "#FAF9F5",     // primary white (bare wood / undyed ground)
        charcoal: "#2A2A27",  // softened black for body text
        mist: "#EAE7DD",      // pale warm grey for panels
        line: "#C9C5B6",      // hairline borders
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        widest: ".22em",
      },
    },
  },
  plugins: [],
};

export default config;

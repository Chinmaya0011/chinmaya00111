/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        surface: "#0B0B0D",
        "surface-elevated": "#141417",
        "surface-well": "#020203",
        border: "#26262A",
        "border-hover": "#52525B",
        "border-control": "#71717A",
        primary: "#FFFFFF",
        secondary: "#E4E4E7",
        muted: "#A1A1AA",
        accent: {
          DEFAULT: "#FFFFFF",
          hover: "#E4E4E7",
          subtle: "rgba(255, 255, 255, 0.08)",
        },
      },
      fontFamily: {
        display: [
          "var(--font-display)",
          "Bricolage Grotesque",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        serif: [
          "var(--font-sans)",
          "Hanken Grotesk",
          "sans-serif",
        ],
        sans: [
          "var(--font-sans)",
          "Hanken Grotesk",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "IBM Plex Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
        terminal: [
          "var(--font-terminal)",
          "IBM Plex Mono",
          "ui-monospace",
          "monospace",
        ],
        hand: [
          "var(--font-sans)",
          "Hanken Grotesk",
          "sans-serif",
        ],
        script: [
          "var(--font-sans)",
          "Hanken Grotesk",
          "sans-serif",
        ],
        array: [
          "var(--font-display)",
          "Bricolage Grotesque",
          "sans-serif",
        ],
        aktura: [
          "var(--font-display)",
          "Bricolage Grotesque",
          "sans-serif",
        ],
        comico: [
          "var(--font-display)",
          "Bricolage Grotesque",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

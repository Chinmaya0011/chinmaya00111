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
          "var(--font-array)",
          "Array",
          "Syne",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        serif: [
          "var(--font-aktura)",
          "Aktura",
          "Bodoni Moda",
          "Georgia",
          "serif",
        ],
        sans: [
          "var(--font-sans)",
          "DM Sans",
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
          "var(--font-hand)",
          "Edu VIC WA NT Hand",
          "cursive",
        ],
        script: [
          "var(--font-script)",
          "Playwrite NZ Guides",
          "Edu VIC WA NT Hand",
          "cursive",
        ],
        array: [
          "var(--font-array)",
          "Array",
          "var(--font-display)",
          "sans-serif",
        ],
        aktura: [
          "var(--font-aktura)",
          "Aktura",
          "Georgia",
          "serif",
        ],
        comico: [
          "var(--font-array)",
          "Array",
          "var(--font-display)",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

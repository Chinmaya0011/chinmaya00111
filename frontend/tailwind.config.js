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
        background: "#FAF9F6",
        surface: "#FFFFFF",
        "surface-muted": "#F3F2EE",
        border: "#E7E5E0",
        "border-dark": "#D5D3CC",
        "border-control": "#85837B",
        primary: "#171717",
        secondary: "#555555",
        muted: "#5C5B56",
        accent: {
          DEFAULT: "#365CF5",
          hover: "#2548D9",
          subtle: "rgba(54, 92, 245, 0.08)",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "IBM Plex Sans",
          "IBM Plex Sans Fallback",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "JetBrains Mono",
          "JetBrains Mono Fallback",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};

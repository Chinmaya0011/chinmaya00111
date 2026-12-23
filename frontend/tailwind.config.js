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
        background: "var(--bg-canvas)",
        "background-deep": "var(--bg-primary)",
        "background-secondary": "var(--bg-secondary)",
        surface: "var(--bg-surface)",
        "surface-elevated": "var(--bg-elevated)",
        "surface-well": "var(--bg-well)",
        "surface-hover": "var(--bg-hover)",
        border: "var(--border-subtle)",
        "border-hover": "var(--border-hover)",
        "border-control": "var(--border-strong)",
        primary: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted: "var(--text-muted)",
        accent: {
          DEFAULT: "var(--accent-primary)",
          hover: "var(--accent-secondary)",
          subtle: "rgba(255, 255, 255, 0.08)",
        },
      },
      borderRadius: {
        token: "var(--radius-sm)",
      },
      maxWidth: {
        container: "var(--container-max)",
        editorial: "var(--container-editorial)",
      },
      boxShadow: {
        elevated: "var(--shadow-elevated)",
      },
      fontFamily: {
        display: [
          "var(--font-display)",
          "Bricolage Grotesque",
          "-apple-system",
          "BlinkMacSystemFont",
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
        array: [
          "var(--font-display)",
          "Bricolage Grotesque",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

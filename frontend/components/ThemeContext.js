"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export const PORTFOLIO_THEMES = [
  {
    id: "monochrome",
    label: "Monochrome",
    shortLabel: "Mono",
    swatch: "#FFFFFF",
    surfaceSwatch: "#050505",
    palette3d: {
      bg: "#000000",
      ocean: [0.014, 0.015, 0.019],
      land: [0.095, 0.098, 0.108],
      coast: [0.9, 0.92, 0.95],
      grid: [0.7, 0.72, 0.76],
      scan: [0.95, 0.96, 0.98],
      rim: [0.92, 0.93, 0.96],
      arcA: [0.78, 0.8, 0.84],
      arcB: [1.0, 1.0, 1.0],
      dust: [0.78, 0.8, 0.84],
      dustRgba: "255, 255, 255",
      accentHex: "#ffffff",
      secondaryHex: "#d4d4d8",
      mutedHex: "#a1a1aa",
      dimHex: "#71717a",
      coastHex: "#e4e4e7",
      lightMain: "#ffffff",
      lightAmbient: "#d4d4d8",
      lightBack: "#a1a1aa",
    },
  },
  {
    id: "cyan",
    label: "Ice Cyan",
    shortLabel: "Cyan",
    swatch: "#38BDF8",
    surfaceSwatch: "#040914",
    palette3d: {
      bg: "#020611",
      ocean: [0.01, 0.022, 0.052],
      land: [0.058, 0.115, 0.195],
      coast: [0.22, 0.74, 0.97],
      grid: [0.32, 0.56, 0.78],
      scan: [0.55, 0.88, 1.0],
      rim: [0.28, 0.76, 0.98],
      arcA: [0.22, 0.74, 0.97],
      arcB: [0.88, 0.96, 1.0],
      dust: [0.42, 0.78, 0.96],
      dustRgba: "56, 189, 248",
      accentHex: "#38bdf8",
      secondaryHex: "#bae6fd",
      mutedHex: "#7dd3fc",
      dimHex: "#3b82a6",
      coastHex: "#7dd3fc",
      lightMain: "#e0f2fe",
      lightAmbient: "#93c5fd",
      lightBack: "#38bdf8",
    },
  },
  {
    id: "amber",
    label: "Warm Amber",
    shortLabel: "Amber",
    swatch: "#F59E0B",
    surfaceSwatch: "#0B0805",
    palette3d: {
      bg: "#050402",
      ocean: [0.024, 0.017, 0.01],
      land: [0.135, 0.098, 0.055],
      coast: [0.96, 0.64, 0.12],
      grid: [0.68, 0.52, 0.3],
      scan: [1.0, 0.82, 0.42],
      rim: [0.96, 0.66, 0.18],
      arcA: [0.96, 0.62, 0.08],
      arcB: [1.0, 0.94, 0.76],
      dust: [0.94, 0.74, 0.36],
      dustRgba: "245, 158, 11",
      accentHex: "#fbbf24",
      secondaryHex: "#fde68a",
      mutedHex: "#d97706",
      dimHex: "#92622a",
      coastHex: "#fcd34d",
      lightMain: "#fef3c7",
      lightAmbient: "#fcd34d",
      lightBack: "#d97706",
    },
  },
  {
    id: "emerald",
    label: "Muted Emerald",
    shortLabel: "Emerald",
    swatch: "#34D399",
    surfaceSwatch: "#040A07",
    palette3d: {
      bg: "#020805",
      ocean: [0.01, 0.028, 0.02],
      land: [0.055, 0.135, 0.095],
      coast: [0.22, 0.84, 0.62],
      grid: [0.3, 0.62, 0.48],
      scan: [0.58, 0.96, 0.8],
      rim: [0.24, 0.84, 0.62],
      arcA: [0.2, 0.83, 0.6],
      arcB: [0.86, 1.0, 0.94],
      dust: [0.38, 0.86, 0.68],
      dustRgba: "52, 211, 153",
      accentHex: "#34d399",
      secondaryHex: "#a7f3d0",
      mutedHex: "#6ee7b7",
      dimHex: "#2d7a5e",
      coastHex: "#6ee7b7",
      lightMain: "#d1fae5",
      lightAmbient: "#6ee7b7",
      lightBack: "#10b981",
    },
  },
];

export const PORTFOLIO_FONT_SIZES = [
  { id: "compact", label: "Compact", badge: "A-", rootSize: "14.5px" },
  { id: "standard", label: "Standard", badge: "A", rootSize: "16px" },
  { id: "large", label: "Large", badge: "A+", rootSize: "18px" },
];

const THEME_MAP = Object.fromEntries(PORTFOLIO_THEMES.map((t) => [t.id, t]));
const FONT_SIZE_MAP = Object.fromEntries(PORTFOLIO_FONT_SIZES.map((f) => [f.id, f]));
const STORAGE_KEY = "portfolio-theme";
const FONT_STORAGE_KEY = "portfolio-font-size";

const ThemeContext = createContext({
  themeId: "monochrome",
  theme: PORTFOLIO_THEMES[0],
  themes: PORTFOLIO_THEMES,
  setTheme: () => {},
  fontSizeId: "standard",
  fontSize: PORTFOLIO_FONT_SIZES[1],
  fontSizes: PORTFOLIO_FONT_SIZES,
  setFontSize: () => {},
});

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState("monochrome");
  const [fontSizeId, setFontSizeId] = useState("standard");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && THEME_MAP[saved]) {
        setThemeId(saved);
        document.documentElement.dataset.theme = saved;
      } else {
        document.documentElement.dataset.theme = "monochrome";
      }

      const savedFont = localStorage.getItem(FONT_STORAGE_KEY);
      if (savedFont && FONT_SIZE_MAP[savedFont]) {
        setFontSizeId(savedFont);
        document.documentElement.dataset.fontSize = savedFont;
      } else {
        document.documentElement.dataset.fontSize = "standard";
      }
    } catch {
      document.documentElement.dataset.theme = "monochrome";
      document.documentElement.dataset.fontSize = "standard";
    }
  }, []);

  const setTheme = (nextId) => {
    if (!THEME_MAP[nextId]) return;
    setThemeId(nextId);
    try {
      localStorage.setItem(STORAGE_KEY, nextId);
    } catch {
      // ignore storage failure
    }
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = nextId;
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute("content", THEME_MAP[nextId].surfaceSwatch);
      }
    }
  };

  const setFontSize = (nextSizeId) => {
    if (!FONT_SIZE_MAP[nextSizeId]) return;
    setFontSizeId(nextSizeId);
    try {
      localStorage.setItem(FONT_STORAGE_KEY, nextSizeId);
    } catch {
      // ignore storage failure
    }
    if (typeof document !== "undefined") {
      document.documentElement.dataset.fontSize = nextSizeId;
    }
  };

  const value = useMemo(
    () => ({
      themeId,
      theme: THEME_MAP[themeId] || PORTFOLIO_THEMES[0],
      themes: PORTFOLIO_THEMES,
      setTheme,
      fontSizeId,
      fontSize: FONT_SIZE_MAP[fontSizeId] || PORTFOLIO_FONT_SIZES[1],
      fontSizes: PORTFOLIO_FONT_SIZES,
      setFontSize,
    }),
    [themeId, fontSizeId]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function usePortfolioTheme() {
  return useContext(ThemeContext);
}

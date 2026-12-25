"use client";

import { useEffect, useRef, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { usePortfolioTheme } from "./ThemeContext";
import { useToast } from "./ToastContext";

export default function ThemeCornerControl() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const { toast } = useToast();
  const {
    themeId,
    theme,
    themes,
    setTheme,
    fontSizeId,
    fontSize,
    fontSizes,
    setFontSize,
  } = usePortfolioTheme();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 flex flex-col items-end gap-1.5"
    >
      {open && (
        <div
          role="dialog"
          aria-label="Theme and font size settings"
          className="w-[208px] p-2.5 rounded-[2px] bg-[#0B0B0D]/95 backdrop-blur-md border border-zinc-700 shadow-elevated"
        >
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800">
            <span className="text-[10px] font-terminal uppercase tracking-wider text-zinc-400">
              Display
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-6 h-6 flex items-center justify-center rounded-[2px] text-zinc-400 hover:text-white transition-colors"
              aria-label="Close display controls"
            >
              <X aria-hidden="true" className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mb-2.5">
            <span className="block text-[10px] font-terminal uppercase tracking-wider text-zinc-500 mb-1.5">
              Theme
            </span>
            <div role="group" aria-label="Corner color theme switcher" className="grid grid-cols-2 gap-1">
              {themes.map((item) => {
                const active = item.id === themeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTheme(item.id);
                      toast.info(`Theme switched to ${item.label}.`, "Appearance");
                    }}
                    aria-pressed={active}
                    className={`px-2 py-1.5 rounded-[2px] border text-[10px] font-terminal uppercase tracking-wider flex items-center gap-1.5 transition-colors ${
                      active
                        ? "border-white text-white bg-[#050505]"
                        : "border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-[1px] shrink-0"
                      style={{ backgroundColor: item.swatch }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-[10px] font-terminal uppercase tracking-wider text-zinc-500 mb-1.5">
              Text Size
            </span>
            <div
              role="group"
              aria-label="Corner font size switcher"
              className="grid grid-cols-3 gap-1 p-0.5 rounded-[2px] bg-[#050505] border border-zinc-800"
            >
              {fontSizes.map((item) => {
                const active = item.id === fontSizeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setFontSize(item.id);
                      toast.info(`Text size set to ${item.label}.`, "Display");
                    }}
                    aria-pressed={active}
                    title={`${item.label} font size`}
                    className={`py-1 rounded-[2px] font-terminal text-[10px] uppercase tracking-wider transition-colors ${
                      active
                        ? "bg-white text-[#050505] font-semibold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {item.badge}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open theme and font size controls"
        title={`Theme: ${theme.label} · Text: ${fontSize.label}`}
        className="h-8 px-2.5 rounded-[2px] bg-[#0B0B0D]/85 backdrop-blur-md border border-zinc-800 hover:border-white text-zinc-200 hover:text-white transition-colors flex items-center gap-2 shadow-lg"
      >
        <span
          className="w-2.5 h-2.5 rounded-[1px] border border-white/30 shrink-0"
          style={{ backgroundColor: theme.swatch }}
          aria-hidden="true"
        />
        <span className="font-terminal text-[10px] uppercase tracking-wider leading-none">
          {fontSize.badge}
        </span>
        <SlidersHorizontal aria-hidden="true" className="w-3 h-3 text-zinc-400 shrink-0" />
      </button>
    </div>
  );
}

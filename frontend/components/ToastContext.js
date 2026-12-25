"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";

const ToastContext = createContext({
  showToast: () => {},
  dismissToast: () => {},
  toast: {
    success: () => {},
    error: () => {},
    warning: () => {},
    info: () => {},
  },
});

const VARIANT_CONFIG = {
  success: {
    label: "Success",
    icon: CheckCircle2,
    barColor: "var(--accent-primary)",
    borderClass: "border-zinc-600",
    iconClass: "text-white",
  },
  error: {
    label: "Error",
    icon: AlertCircle,
    barColor: "#ef4444",
    borderClass: "border-red-500/60",
    iconClass: "text-red-400",
  },
  warning: {
    label: "Notice",
    icon: AlertTriangle,
    barColor: "#f59e0b",
    borderClass: "border-amber-500/60",
    iconClass: "text-amber-400",
  },
  info: {
    label: "Update",
    icon: Info,
    barColor: "var(--accent-secondary)",
    borderClass: "border-zinc-700",
    iconClass: "text-zinc-200",
  },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, message, type = "info", duration = 4500 }) => {
      if (!message && !title) return;
      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

      setToasts((prev) => {
        const next = [...prev, { id, title, message, type }];
        return next.slice(-3); // Keep stack clean (max 3 visible)
      });

      if (duration > 0 && typeof window !== "undefined") {
        window.setTimeout(() => {
          dismissToast(id);
        }, duration);
      }

      return id;
    },
    [dismissToast]
  );

  const toast = useMemo(
    () => ({
      success: (message, title = "Success") => showToast({ type: "success", title, message }),
      error: (message, title = "Action Required") => showToast({ type: "error", title, message, duration: 5500 }),
      warning: (message, title = "Warning") => showToast({ type: "warning", title, message, duration: 5000 }),
      info: (message, title = "Info") => showToast({ type: "info", title, message, duration: 3500 }),
    }),
    [showToast]
  );

  const value = useMemo(
    () => ({ showToast, dismissToast, toast }),
    [showToast, dismissToast, toast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* Top viewport toast stack: always visible on small screens even with mobile keyboard open */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed top-20 left-3 right-3 sm:left-auto sm:right-5 sm:w-[390px] z-[60] pointer-events-none flex flex-col gap-2"
      >
        <AnimatePresence initial={false}>
          {toasts.map((item) => {
            const cfg = VARIANT_CONFIG[item.type] || VARIANT_CONFIG.info;
            const Icon = cfg.icon;
            return (
              <motion.div
                key={item.id}
                role={item.type === "error" ? "alert" : "status"}
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`pointer-events-auto relative overflow-hidden rounded-[2px] bg-[#0B0B0D]/95 backdrop-blur-md border ${cfg.borderClass} shadow-elevated px-3.5 py-3 flex items-start gap-3`}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-[3px]"
                  style={{ backgroundColor: cfg.barColor }}
                />

                <Icon
                  aria-hidden="true"
                  className={`w-4 h-4 mt-0.5 shrink-0 ${cfg.iconClass}`}
                />

                <div className="min-w-0 flex-1">
                  {item.title && (
                    <div className="text-[10px] font-terminal uppercase tracking-wider text-zinc-400 leading-tight mb-0.5">
                      {item.title}
                    </div>
                  )}
                  <p className="text-xs sm:text-[13px] font-sans text-white leading-snug break-words">
                    {item.message}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => dismissToast(item.id)}
                  className="min-h-[28px] min-w-[28px] -mr-1 -mt-0.5 flex items-center justify-center rounded-[2px] text-zinc-400 hover:text-white transition-colors shrink-0"
                  aria-label="Dismiss notification"
                >
                  <X aria-hidden="true" className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

"use client";

import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "chinmaya_ambient_motion_paused";

const AmbientMotionContext = createContext({
  isPaused: false,
  prefersReducedMotion: false,
  togglePause: () => {},
});

export function AmbientMotionProvider({ children }) {
  const [userPaused, setUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);

    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "true") {
        setUserPaused(true);
      }
    } catch {
      // ignore storage access errors
    }

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const togglePause = () => {
    setUserPaused((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // ignore storage access errors
      }
      return next;
    });
  };

  return (
    <AmbientMotionContext.Provider
      value={{
        isPaused: userPaused || prefersReducedMotion,
        prefersReducedMotion,
        togglePause,
      }}
    >
      {children}
    </AmbientMotionContext.Provider>
  );
}

export function useAmbientMotion() {
  return useContext(AmbientMotionContext);
}

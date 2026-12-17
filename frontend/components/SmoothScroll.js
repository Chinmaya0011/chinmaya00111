"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    const handleAnchorClick = (e) => {
      const target = e.target.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href) return;

      let id = "";
      if (href.startsWith("/#")) {
        id = href.slice(2);
      } else if (href.startsWith("#")) {
        id = href.slice(1);
      } else {
        return;
      }

      const element = id ? document.getElementById(id) : null;
      if (element) {
        e.preventDefault();
        element.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      cancelled = true;
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  return <>{children}</>;
}

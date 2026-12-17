"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins once on the client
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
}

export { gsap, ScrollTrigger, useGSAP };

export const EASE_CINEMATIC = "power3.out";
export const EASE_MOBILE = "power2.out";

/**
 * Safely schedules a ScrollTrigger geometry refresh after layout changes
 * (e.g. accordion toggles or filter tab transitions).
 */
export function refreshScrollTriggers(delayMs = 280) {
  if (typeof window === "undefined") return undefined;
  return window.setTimeout(() => {
    ScrollTrigger.refresh();
  }, delayMs);
}

/**
 * Attaches coordinated GSAP ScrollTrigger transitions scoped to a section ref:
 * - Hairline top accent divider draw (`[data-gsap-divider]`)
 * - Progressive heading & lead text reveal (`[data-gsap-header]`)
 * - Staggered card/block reveals (`[data-gsap-item]`, or per-card `[data-gsap-card]`)
 * - Scrubbed outgoing depth handoff (`[data-gsap-stage]`) on tablet/desktop
 * - Optional scrubbed focal elevation (`[data-gsap-focal]`) & timeline rail (`[data-gsap-rail]`)
 *
 * Automatically respects `prefers-reduced-motion`, simplifies on mobile (<768px),
 * keeps SSR HTML visible at opacity: 1 if JS fails, and cleans up on unmount.
 */
export function useSectionTransition(
  sectionRef,
  {
    isLast = false,
    isHero = false,
    scrubStage = true,
    dependencies = [],
  } = {}
) {
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      const divider = section.querySelector("[data-gsap-divider]");
      const stage = section.querySelector("[data-gsap-stage]");
      const headerEls = section.querySelectorAll("[data-gsap-header]");
      const itemEls = section.querySelectorAll("[data-gsap-item]");
      const cardEls = section.querySelectorAll("[data-gsap-card]");
      const focalEl = section.querySelector("[data-gsap-focal]");
      const railEl = section.querySelector("[data-gsap-rail]");

      // Shared reduced-motion behavior: no spatial movement or scrub, subtle opacity transition
      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (divider) {
          gsap.from(divider, {
            opacity: 0,
            duration: 0.25,
            ease: "power1.out",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              once: true,
            },
          });
        }

        const reducedTargets = [...headerEls, ...itemEls, ...cardEls];
        if (reducedTargets.length > 0 && !isHero) {
          gsap.from(reducedTargets, {
            opacity: 0,
            duration: 0.25,
            ease: "power1.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          });
        }
      });

      // Full motion: Desktop & Tablet (>= 768px)
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (divider) {
          gsap.fromTo(
            divider,
            { scaleX: 0, opacity: 0.4 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.85,
              ease: EASE_CINEMATIC,
              transformOrigin: "left center",
              scrollTrigger: {
                trigger: section,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        if (!isHero && headerEls.length > 0) {
          gsap.from(headerEls, {
            y: 22,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: EASE_CINEMATIC,
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 84%",
              once: true,
            },
          });
        }

        if (!isHero && itemEls.length > 0) {
          gsap.from(itemEls, {
            y: 26,
            opacity: 0,
            scale: 0.985,
            duration: 0.7,
            stagger: 0.08,
            ease: EASE_CINEMATIC,
            clearProps: "transform",
            scrollTrigger: {
              trigger: itemEls[0],
              start: "top 85%",
              once: true,
            },
          });
        }

        if (!isHero && cardEls.length > 0) {
          cardEls.forEach((card, idx) => {
            gsap.from(card, {
              y: 26,
              opacity: 0,
              scale: 0.985,
              duration: 0.68,
              delay: (idx % 3) * 0.06,
              ease: EASE_CINEMATIC,
              clearProps: "transform",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            });
          });
        }

        if (focalEl) {
          gsap.fromTo(
            focalEl,
            { y: 24, scale: 0.975 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: focalEl,
                start: "top 92%",
                end: "top 58%",
                scrub: 0.4,
              },
            }
          );
        }

        if (railEl) {
          gsap.fromTo(
            railEl,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              transformOrigin: "top center",
              scrollTrigger: {
                trigger: railEl.parentElement || section,
                start: "top 75%",
                end: "bottom 65%",
                scrub: 0.35,
              },
            }
          );
        }

        // Connected outgoing transition: section gently recedes as it exits top of viewport
        if (stage && scrubStage && !isLast && !isHero) {
          gsap.fromTo(
            stage,
            { scale: 1, y: 0, opacity: 1 },
            {
              scale: 0.982,
              y: -14,
              opacity: 0.72,
              ease: "none",
              immediateRender: false,
              transformOrigin: "center top",
              scrollTrigger: {
                trigger: section,
                start: "bottom 35%",
                end: "bottom top",
                scrub: 0.35,
              },
            }
          );
        }
      });

      // Simplified motion: Mobile (< 768px) — no outgoing scrub or heavy parallax
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        if (divider) {
          gsap.fromTo(
            divider,
            { scaleX: 0, opacity: 0.5 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.55,
              ease: EASE_MOBILE,
              transformOrigin: "left center",
              scrollTrigger: {
                trigger: section,
                start: "top 90%",
                once: true,
              },
            }
          );
        }

        if (!isHero && headerEls.length > 0) {
          gsap.from(headerEls, {
            y: 14,
            opacity: 0,
            duration: 0.48,
            stagger: 0.05,
            ease: EASE_MOBILE,
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          });
        }

        const mobileCards = [...itemEls, ...cardEls];
        if (!isHero && mobileCards.length > 0) {
          mobileCards.forEach((el) => {
            gsap.from(el, {
              y: 14,
              opacity: 0,
              duration: 0.45,
              ease: EASE_MOBILE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
              },
            });
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies }
  );
}

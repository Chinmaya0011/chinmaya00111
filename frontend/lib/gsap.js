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
export const EASE_EDITORIAL = "expo.out";
export const EASE_MOBILE = "power2.out";

/**
 * Safely schedules a ScrollTrigger geometry refresh after layout changes
 * (e.g. accordion toggles, filter tab transitions, or font loading).
 */
export function refreshScrollTriggers(delayMs = 280) {
  if (typeof window === "undefined") return undefined;
  return window.setTimeout(() => {
    ScrollTrigger.refresh();
  }, delayMs);
}

/**
 * Reusable GSAP ScrollTrigger hook for the signature pinned overlapping card-deck
 * composition (used across Skills, Projects, SecurityArchitecture, Experience, Services).
 *
 * - Desktop (>= 1024px, motion allowed): pins `[data-deck-pin]`, scrubs overlapping
 *   card transitions (`[data-deck-card]`), updates `[data-deck-progress]` & `[data-deck-tab]`
 *   directly via GSAP without triggering React re-renders on scroll.
 * - Tablet & Mobile (< 1024px): unpinned vertical flow with clean entrance reveals.
 * - Reduced Motion: zero pinning or spatial shifts, gentle opacity transitions only.
 */
export function usePinnedDeck(
  sectionRef,
  pinTriggerRef,
  {
    enabled = true,
    dependencies = [],
    pinTop = 76,
    scrollPerTransitionPct = 62,
  } = {}
) {
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      const divider = section.querySelector("[data-gsap-divider]");
      const wordEls = section.querySelectorAll("[data-gsap-word]");
      const headerEls = section.querySelectorAll("[data-gsap-header]");
      const cards = gsap.utils.toArray("[data-deck-card]", section);
      const deck = section.querySelector("[data-deck-stage]");
      const pinEl = section.querySelector("[data-deck-pin]");
      const progressBar = section.querySelector("[data-deck-progress]");
      const tabs = gsap.utils.toArray("[data-deck-tab]", section);

      mm.add("(prefers-reduced-motion: reduce)", () => {
        pinTriggerRef.current = null;
        const targets = [...headerEls, ...cards];
        if (targets.length > 0) {
          gsap.from(targets, {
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

      // Desktop (>= 1024px): Pinned overlapping card deck when >= 2 cards & enabled
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        if (divider) {
          gsap.fromTo(
            divider,
            { scaleX: 0, opacity: 0.4 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.9,
              ease: EASE_EDITORIAL,
              transformOrigin: "left center",
              scrollTrigger: { trigger: section, start: "top 88%", once: true },
            }
          );
        }

        if (wordEls.length > 0) {
          gsap.from(wordEls, {
            yPercent: 110,
            opacity: 0,
            duration: 0.8,
            stagger: 0.04,
            ease: EASE_EDITORIAL,
            clearProps: "transform",
            scrollTrigger: { trigger: section, start: "top 84%", once: true },
          });
        }

        if (headerEls.length > 0) {
          gsap.from(headerEls, {
            y: 20,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: EASE_CINEMATIC,
            clearProps: "transform",
            scrollTrigger: { trigger: section, start: "top 84%", once: true },
          });
        }

        if (enabled && deck && pinEl && cards.length > 1) {
          const maxHeight = Math.max(...cards.map((c) => c.offsetHeight), 380);
          gsap.set(deck, { height: maxHeight, position: "relative", overflow: "hidden" });

          cards.forEach((card, i) => {
            gsap.set(card, {
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "100%",
              zIndex: i + 1,
              yPercent: i === 0 ? 0 : 108,
              scale: 1,
              opacity: 1,
            });
          });

          const setActiveTab = (activeIdx) => {
            tabs.forEach((tab, idx) => {
              const isCurrent = idx === activeIdx;
              tab.style.borderColor = isCurrent ? "rgba(54, 92, 245, 0.45)" : "#E7E5E0";
              tab.style.backgroundColor = isCurrent ? "#FFFFFF" : "rgba(255,255,255,0.58)";
              tab.style.boxShadow = isCurrent ? "0 4px 16px rgba(23,23,23,0.05)" : "none";
              const num = tab.querySelector("[data-tab-num]");
              if (num) num.style.color = isCurrent ? "#365CF5" : "#5C5B56";
            });
          };
          setActiveTab(0);

          const transitionsCount = cards.length - 1;
          const totalPinPct = Math.max(95, transitionsCount * scrollPerTransitionPct);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinEl,
              start: `top ${pinTop}px`,
              end: `+=${totalPinPct}%`,
              pin: true,
              pinSpacing: true,
              scrub: 0.45,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const activeIdx = Math.min(
                  cards.length - 1,
                  Math.floor(self.progress * cards.length * 0.999)
                );
                setActiveTab(activeIdx);
              },
            },
          });

          pinTriggerRef.current = tl.scrollTrigger;

          if (progressBar) {
            tl.fromTo(
              progressBar,
              { scaleX: 0 },
              { scaleX: 1, ease: "none", transformOrigin: "left center", duration: 1 },
              0
            );
          }

          const stepDuration = 0.92 / transitionsCount;
          for (let i = 0; i < transitionsCount; i++) {
            const offset = 0.04 + i * stepDuration;
            tl.to(
              cards[i],
              { scale: 0.94, opacity: 0.16, y: -14, ease: "none", duration: stepDuration * 0.92 },
              offset
            );
            tl.to(
              cards[i + 1],
              { yPercent: 0, ease: "none", duration: stepDuration * 0.92 },
              offset
            );
          }
        } else {
          pinTriggerRef.current = null;
          cards.forEach((card) => {
            gsap.from(card, {
              y: 22,
              opacity: 0,
              duration: 0.65,
              ease: EASE_CINEMATIC,
              clearProps: "transform",
              scrollTrigger: { trigger: card, start: "top 88%", once: true },
            });
          });
        }
      });

      // Tablet & Mobile (< 1024px): Unpinned vertical cards with clean reveals
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        pinTriggerRef.current = null;
        if (divider) {
          gsap.fromTo(
            divider,
            { scaleX: 0, opacity: 0.5 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.6,
              ease: EASE_MOBILE,
              transformOrigin: "left center",
              scrollTrigger: { trigger: section, start: "top 90%", once: true },
            }
          );
        }

        if (wordEls.length > 0) {
          gsap.from(wordEls, {
            yPercent: 95,
            opacity: 0,
            duration: 0.55,
            stagger: 0.035,
            ease: EASE_MOBILE,
            clearProps: "transform",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          });
        }

        if (headerEls.length > 0) {
          gsap.from(headerEls, {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: EASE_MOBILE,
            clearProps: "transform",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          });
        }

        cards.forEach((card) => {
          gsap.from(card, {
            y: 20,
            opacity: 0,
            duration: 0.52,
            ease: EASE_MOBILE,
            clearProps: "transform",
            scrollTrigger: { trigger: card, start: "top 88%", once: true },
          });
        });
      });

      return () => {
        pinTriggerRef.current = null;
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies }
  );
}

/**
 * Helper to jump smoothly to a specific card index inside a pinned deck (or scroll
 * directly to the card on mobile/tablet/reduced-motion).
 */
export function jumpToDeckCard(sectionRef, pinTriggerRef, idx, totalCards) {
  const st = pinTriggerRef.current;
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (st && typeof st.start === "number" && typeof st.end === "number" && totalCards > 1) {
    const progress = idx / (totalCards - 1);
    const targetY = st.start + (st.end - st.start) * progress;
    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    return;
  }

  const card = sectionRef.current?.querySelectorAll("[data-deck-card]")?.[idx];
  if (card) {
    card.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
  }
}

/**
 * Attaches coordinated GSAP ScrollTrigger transitions scoped to an unpinned section ref:
 * - Hairline top accent divider draw (`[data-gsap-divider]`)
 * - Staggered word-mask typography reveal (`[data-gsap-word]`)
 * - Progressive heading & lead text reveal (`[data-gsap-header]`)
 * - Progressive clip-path media/visual reveals (`[data-gsap-clip]`)
 * - Subtle vertical parallax inside visual frames (`[data-gsap-parallax]`)
 * - Staggered card/block reveals (`[data-gsap-item]`, `[data-gsap-card]`)
 * - Scrubbed outgoing overlapping depth handoff (`[data-gsap-stage]`) on tablet/desktop
 * - Scrubbed focal elevation (`[data-gsap-focal]`) & timeline rail (`[data-gsap-rail]`)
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
      const wordEls = section.querySelectorAll("[data-gsap-word]");
      const headerEls = section.querySelectorAll("[data-gsap-header]");
      const itemEls = section.querySelectorAll("[data-gsap-item]");
      const cardEls = section.querySelectorAll("[data-gsap-card]");
      const clipEls = section.querySelectorAll("[data-gsap-clip]");
      const parallaxEls = section.querySelectorAll("[data-gsap-parallax]");
      const focalEl = section.querySelector("[data-gsap-focal]");
      const railEl = section.querySelector("[data-gsap-rail]");

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (divider) {
          gsap.from(divider, {
            opacity: 0,
            duration: 0.25,
            ease: "power1.out",
            scrollTrigger: { trigger: section, start: "top 90%", once: true },
          });
        }

        const reducedTargets = [...headerEls, ...itemEls, ...cardEls];
        if (reducedTargets.length > 0 && !isHero) {
          gsap.from(reducedTargets, {
            opacity: 0,
            duration: 0.25,
            ease: "power1.out",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          });
        }
      });

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (divider) {
          gsap.fromTo(
            divider,
            { scaleX: 0, opacity: 0.4 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.9,
              ease: EASE_EDITORIAL,
              transformOrigin: "left center",
              scrollTrigger: { trigger: section, start: "top 88%", once: true },
            }
          );
        }

        if (!isHero && wordEls.length > 0) {
          gsap.from(wordEls, {
            yPercent: 110,
            opacity: 0,
            duration: 0.8,
            stagger: 0.04,
            ease: EASE_EDITORIAL,
            clearProps: "transform",
            scrollTrigger: {
              trigger: wordEls[0].closest("[data-gsap-words]") || section,
              start: "top 86%",
              once: true,
            },
          });
        }

        if (!isHero && headerEls.length > 0) {
          gsap.from(headerEls, {
            y: 20,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: EASE_CINEMATIC,
            clearProps: "transform",
            scrollTrigger: { trigger: section, start: "top 84%", once: true },
          });
        }

        if (!isHero && clipEls.length > 0) {
          clipEls.forEach((el) => {
            gsap.fromTo(
              el,
              {
                clipPath: "inset(12% 0% 12% 0% round 1.25rem)",
                opacity: 0.65,
              },
              {
                clipPath: "inset(0% 0% 0% 0% round 1.25rem)",
                opacity: 1,
                duration: 0.95,
                ease: EASE_EDITORIAL,
                clearProps: "clipPath",
                scrollTrigger: { trigger: el, start: "top 86%", once: true },
              }
            );
          });
        }

        if (!isHero && parallaxEls.length > 0) {
          parallaxEls.forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                  trigger: el.parentElement || el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.45,
                },
              }
            );
          });
        }

        if (!isHero && itemEls.length > 0) {
          gsap.from(itemEls, {
            y: 28,
            opacity: 0,
            scale: 0.985,
            duration: 0.72,
            stagger: 0.08,
            ease: EASE_CINEMATIC,
            clearProps: "transform",
            scrollTrigger: { trigger: itemEls[0], start: "top 86%", once: true },
          });
        }

        if (!isHero && cardEls.length > 0) {
          cardEls.forEach((card, idx) => {
            gsap.from(card, {
              y: 26,
              opacity: 0,
              scale: 0.985,
              duration: 0.7,
              delay: (idx % 3) * 0.06,
              ease: EASE_CINEMATIC,
              clearProps: "transform",
              scrollTrigger: { trigger: card, start: "top 88%", once: true },
            });
          });
        }

        if (focalEl) {
          gsap.fromTo(
            focalEl,
            { y: 28, scale: 0.968 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: focalEl,
                start: "top 92%",
                end: "top 52%",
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

        if (stage && scrubStage && !isLast && !isHero) {
          gsap.fromTo(
            stage,
            { scale: 1, y: 0, opacity: 1 },
            {
              scale: 0.978,
              y: -18,
              opacity: 0.68,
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
              scrollTrigger: { trigger: section, start: "top 90%", once: true },
            }
          );
        }

        if (!isHero && wordEls.length > 0) {
          gsap.from(wordEls, {
            yPercent: 90,
            opacity: 0,
            duration: 0.52,
            stagger: 0.03,
            ease: EASE_MOBILE,
            clearProps: "transform",
            scrollTrigger: {
              trigger: wordEls[0].closest("[data-gsap-words]") || section,
              start: "top 88%",
              once: true,
            },
          });
        }

        if (!isHero && headerEls.length > 0) {
          gsap.from(headerEls, {
            y: 14,
            opacity: 0,
            duration: 0.48,
            stagger: 0.05,
            ease: EASE_MOBILE,
            clearProps: "transform",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          });
        }

        const mobileCards = [...itemEls, ...cardEls, ...clipEls];
        if (!isHero && mobileCards.length > 0) {
          mobileCards.forEach((el) => {
            gsap.from(el, {
              y: 14,
              opacity: 0,
              duration: 0.46,
              ease: EASE_MOBILE,
              clearProps: "transform",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            });
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies }
  );
}

"use client";

import { useEffect, useRef } from "react";
import { useAmbientMotion } from "./AmbientMotionContext";
import { gsap, useGSAP } from "@/lib/gsap";

export default function AnimatedBackground() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const glowBlueRef = useRef(null);
  const glowCyanRef = useRef(null);
  const glowEmeraldRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false });
  const { isPaused } = useAmbientMotion();
  const isPausedRef = useRef(isPaused);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useGSAP(
    () => {
      if (isPaused) return;
      const blue = glowBlueRef.current;
      const cyan = glowCyanRef.current;
      const emerald = glowEmeraldRef.current;
      if (!blue || !cyan || !emerald) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        });

        // Subtle atmospheric shift across sections using GPU transform & opacity only
        tl.to(
          blue,
          {
            xPercent: -28,
            yPercent: 18,
            scale: 1.08,
            opacity: 0.72,
            ease: "none",
          },
          0
        )
          .to(
            blue,
            {
              xPercent: -10,
              yPercent: 34,
              scale: 0.96,
              opacity: 0.85,
              ease: "none",
            },
            0.55
          )
          .to(
            cyan,
            {
              xPercent: 24,
              yPercent: -14,
              scale: 1.15,
              opacity: 0.95,
              ease: "none",
            },
            0
          )
          .to(
            cyan,
            {
              xPercent: 10,
              yPercent: 10,
              scale: 0.9,
              opacity: 0.55,
              ease: "none",
            },
            0.6
          )
          .to(
            emerald,
            {
              xPercent: 18,
              yPercent: -24,
              scale: 1.16,
              opacity: 0.95,
              ease: "none",
            },
            0.25
          );
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [isPaused] }
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];

    const handlePointerMove = (e) => {
      if (isPausedRef.current) return;
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.active = true;
    };

    const handlePointerLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    const initParticles = () => {
      const isMobile = width < 768;
      const count = isMobile ? 24 : 48;
      particles = [];

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isMobile ? 0.3 : 0.4),
          vy: (Math.random() - 0.5) * (isMobile ? 0.3 : 0.4),
          radius: Math.random() * 1.4 + 0.8,
          baseAlpha: Math.random() * 0.25 + 0.14,
          pulseSpeed: Math.random() * 0.02 + 0.01,
          pulseOffset: Math.random() * Math.PI * 2,
          color: i % 3 === 0 ? "54, 92, 245" : i % 3 === 1 ? "8, 145, 178" : "16, 185, 129",
        });
      }
    };

    let tick = 0;

    const drawFrame = () => {
      const paused = isPausedRef.current;
      if (!paused) tick++;
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.12;
      mouse.y += (mouse.targetY - mouse.y) * 0.12;

      if (!paused && mouse.active && mouse.x > 0 && mouse.y > 0) {
        const spotlight = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          width < 768 ? 180 : 300
        );
        spotlight.addColorStop(0, "rgba(54, 92, 245, 0.07)");
        spotlight.addColorStop(0.5, "rgba(96, 165, 250, 0.03)");
        spotlight.addColorStop(1, "rgba(250, 249, 246, 0)");

        ctx.fillStyle = spotlight;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, width < 768 ? 180 : 300, 0, Math.PI * 2);
        ctx.fill();
      }

      const connectionDist = width < 768 ? 95 : 130;
      const connectionDistSq = connectionDist * connectionDist;
      const mouseRadius = width < 768 ? 110 : 160;
      const mouseRadiusSq = mouseRadius * mouseRadius;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        if (!paused) {
          p1.x += p1.vx;
          p1.y += p1.vy;

          if (p1.x < 0) { p1.x = 0; p1.vx *= -1; }
          else if (p1.x > width) { p1.x = width; p1.vx *= -1; }
          if (p1.y < 0) { p1.y = 0; p1.vy *= -1; }
          else if (p1.y > height) { p1.y = height; p1.vy *= -1; }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < connectionDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / connectionDist) * 0.14;
            ctx.strokeStyle = `rgba(54, 92, 245, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        if (!paused && mouse.active) {
          const mdx = p1.x - mouse.x;
          const mdy = p1.y - mouse.y;
          const mdistSq = mdx * mdx + mdy * mdy;

          if (mdistSq < mouseRadiusSq) {
            const mdist = Math.sqrt(mdistSq);
            const mAlpha = (1 - mdist / mouseRadius) * 0.24;
            ctx.strokeStyle = `rgba(54, 92, 245, ${mAlpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();

            const force = (1 - mdist / mouseRadius) * 0.22;
            p1.x += (mdx / mdist) * force;
            p1.y += (mdy / mdist) * force;
          }
        }

        const pulse = paused ? 0.9 : Math.sin(tick * p1.pulseSpeed + p1.pulseOffset) * 0.2 + 0.8;
        const currentAlpha = p1.baseAlpha * pulse;

        ctx.fillStyle = `rgba(${p1.color}, ${currentAlpha * 0.35})`;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius * 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${p1.color}, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderLoop = () => {
      drawFrame();
      if (!isPausedRef.current) {
        animationFrameId = requestAnimationFrame(renderLoop);
      } else {
        animationFrameId = null;
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
      drawFrame();
    };

    resize();
    window.addEventListener("resize", resize);
    if (!isPausedRef.current) {
      renderLoop();
    }

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [isPaused]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#C4C2B8 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div
        ref={glowBlueRef}
        className="absolute -top-24 right-[-10%] w-[640px] h-[640px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(54, 92, 245, 0.085) 0%, transparent 70%)",
        }}
      />

      <div
        ref={glowCyanRef}
        className="absolute top-[32%] -left-24 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(8, 145, 178, 0.065) 0%, transparent 70%)",
        }}
      />

      <div
        ref={glowEmeraldRef}
        className="absolute bottom-[-12%] left-[36%] w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.06) 0%, transparent 70%)",
        }}
      />

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}

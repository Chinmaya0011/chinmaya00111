"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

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
      if (motionQuery.matches) return;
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
      const count = isMobile ? 28 : 56;
      particles = [];

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isMobile ? 0.35 : 0.45),
          vy: (Math.random() - 0.5) * (isMobile ? 0.35 : 0.45),
          radius: Math.random() * 1.5 + 0.8,
          baseAlpha: Math.random() * 0.3 + 0.18,
          pulseSpeed: Math.random() * 0.02 + 0.01,
          pulseOffset: Math.random() * Math.PI * 2,
          color: i % 3 === 0 ? "54, 92, 245" : i % 3 === 1 ? "6, 182, 212" : "16, 185, 129",
        });
      }
    };

    let tick = 0;

    const drawFrame = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.12;
      mouse.y += (mouse.targetY - mouse.y) * 0.12;

      if (!motionQuery.matches && mouse.active && mouse.x > 0 && mouse.y > 0) {
        const spotlight = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          width < 768 ? 180 : 320
        );
        spotlight.addColorStop(0, "rgba(54, 92, 245, 0.08)");
        spotlight.addColorStop(0.5, "rgba(96, 165, 250, 0.035)");
        spotlight.addColorStop(1, "rgba(250, 249, 246, 0)");

        ctx.fillStyle = spotlight;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, width < 768 ? 180 : 320, 0, Math.PI * 2);
        ctx.fill();
      }

      const connectionDist = width < 768 ? 95 : 130;
      const connectionDistSq = connectionDist * connectionDist;
      const mouseRadius = width < 768 ? 110 : 160;
      const mouseRadiusSq = mouseRadius * mouseRadius;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        if (!motionQuery.matches) {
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
            const alpha = (1 - dist / connectionDist) * 0.16;
            ctx.strokeStyle = `rgba(54, 92, 245, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        if (!motionQuery.matches && mouse.active) {
          const mdx = p1.x - mouse.x;
          const mdy = p1.y - mouse.y;
          const mdistSq = mdx * mdx + mdy * mdy;

          if (mdistSq < mouseRadiusSq) {
            const mdist = Math.sqrt(mdistSq);
            const mAlpha = (1 - mdist / mouseRadius) * 0.26;
            ctx.strokeStyle = `rgba(54, 92, 245, ${mAlpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();

            const force = (1 - mdist / mouseRadius) * 0.25;
            p1.x += (mdx / mdist) * force;
            p1.y += (mdy / mdist) * force;
          }
        }

        const pulse = motionQuery.matches ? 0.9 : Math.sin(tick * p1.pulseSpeed + p1.pulseOffset) * 0.2 + 0.8;
        const currentAlpha = p1.baseAlpha * pulse;

        ctx.fillStyle = `rgba(${p1.color}, ${currentAlpha * 0.35})`;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius * 2.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${p1.color}, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderLoop = () => {
      drawFrame();
      if (!motionQuery.matches) {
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
      if (motionQuery.matches) {
        drawFrame();
      }
    };

    const handleMotionChange = (e) => {
      setReducedMotion(e.matches);
      if (e.matches && animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
        drawFrame();
      } else if (!e.matches && animationFrameId === null) {
        renderLoop();
      }
    };

    motionQuery.addEventListener("change", handleMotionChange);
    resize();
    window.addEventListener("resize", resize);
    renderLoop();

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={`absolute -top-32 right-[-10%] sm:right-[-5%] w-[520px] sm:w-[720px] h-[520px] sm:h-[720px] rounded-full bg-gradient-to-br from-[#365CF5]/12 via-[#60A5FA]/8 to-transparent blur-[120px] sm:blur-[140px] transform-gpu ${
            reducedMotion ? "" : "animate-aurora-slow"
          }`}
        />
        <div
          className={`absolute top-[35%] left-[-15%] sm:left-[-8%] w-[420px] sm:w-[640px] h-[420px] sm:h-[640px] rounded-full bg-gradient-to-tr from-[#06B6D4]/8 via-[#365CF5]/6 to-transparent blur-[130px] sm:blur-[150px] transform-gpu ${
            reducedMotion ? "" : "animate-aurora-reverse"
          }`}
        />
        <div
          className={`absolute top-[68%] left-[25%] sm:left-[35%] w-[340px] sm:w-[500px] h-[340px] sm:h-[500px] rounded-full bg-gradient-to-r from-[#10B981]/6 via-[#06B6D4]/5 to-transparent blur-[120px] transform-gpu ${
            reducedMotion ? "" : "animate-pulse-slow"
          }`}
        />
      </div>

      <div
        className="absolute inset-0 opacity-[0.4] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#C4C2B8 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}

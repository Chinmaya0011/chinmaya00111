"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useAmbientMotion } from "./AmbientMotionContext";
import { usePortfolioTheme } from "./ThemeContext";

const SecurityScene = dynamic(() => import("./bg/SecurityScene"), {
  ssr: false,
});

function hasWebGLSupport() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function FallbackCanvas({ isPaused, palette }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];

    const initNodes = () => {
      const count = width < 768 ? 16 : 30;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        r: Math.random() * 1.1 + 0.7,
        alpha: Math.random() * 0.16 + 0.08,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 768 ? 85 : 130;
      const maxDistSq = maxDist * maxDist;

      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        if (!isPaused) {
          n1.x += n1.vx;
          n1.y += n1.vy;
          if (n1.x < 0 || n1.x > width) n1.vx *= -1;
          if (n1.y < 0 || n1.y > height) n1.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxDistSq) {
            const alpha = (1 - Math.sqrt(dSq) / maxDist) * 0.08;
            ctx.strokeStyle = `rgba(${palette.dustRgba}, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${palette.dustRgba}, ${n1.alpha})`;
        ctx.beginPath();
        ctx.arc(n1.x, n1.y, n1.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderLoop = () => {
      drawFrame();
      if (!isPaused) {
        animationFrameId = requestAnimationFrame(renderLoop);
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
      drawFrame();
    };

    resize();
    window.addEventListener("resize", resize);
    if (!isPaused) renderLoop();

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [isPaused, palette]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

export default function AnimatedBackground() {
  const { isPaused } = useAmbientMotion();
  const { theme } = usePortfolioTheme();
  const palette = theme.palette3d;
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    setWebglReady(hasWebGLSupport());
  }, []);

  const showWebGL = webglReady && !webglFailed;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[var(--bg-primary)] transition-colors duration-300"
    >
      {/* Subtle Architectural Grid Overlay */}
      <div
        className="absolute inset-0 z-10 pointer-events-none tech-grid-bg opacity-55"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 35%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 35%, black 35%, transparent 100%)",
        }}
      />

      {/* Readability Scrim: keeps foreground text crisp while preserving visible Earth & routes */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 70% at 50% 45%, rgba(0, 0, 0, 0.24) 0%, rgba(0, 0, 0, 0.56) 100%)",
        }}
      />

      {showWebGL ? (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <SecurityScene
            isPaused={isPaused}
            palette={palette}
            onWebGLError={() => setWebglFailed(true)}
          />
        </div>
      ) : (
        <FallbackCanvas isPaused={isPaused} palette={palette} />
      )}
    </div>
  );
}

"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import EarthGlobe from "./EarthGlobe";
import { GlobeThreatOverlay, OrbitalCyberLayer } from "./ThreatNetwork";
import { PORTFOLIO_THEMES } from "../ThemeContext";

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    if (this.props.onError) this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Coordinates GSAP ScrollTrigger camera choreography and smooth mouse parallax
 * without triggering React re-renders during scroll.
 */
function CameraAndScrollRig({ scrollStateRef, pointerRef, isPaused }) {
  const { camera, size } = useThree();
  const smoothLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const smoothPointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const state = scrollStateRef.current;

    const heroVars = {
      camX: 0,
      camY: 0.25,
      camZ: 12.8,
      lookX: 0,
      lookY: 0,
      scanIntensity: 0.35,
      arcActivity: 0.72,
      layerExpansion: 0.25,
      motionDamp: 1.0,
    };

    Object.assign(state, heroVars);

    const ctx = gsap.context(() => {
      const projectsEl = document.getElementById("projects");
      const expertiseEl = document.getElementById("expertise");
      const aboutEl = document.getElementById("about");
      const writingEl = document.getElementById("writing");
      const contactEl = document.getElementById("contact");

      if (projectsEl && expertiseEl && aboutEl && writingEl && contactEl) {
        // Note: on `/`, sections appear in DOM order:
        // Hero -> Projects -> Skills(#expertise) -> About(#about) -> Writing(#writing) -> Contact(#contact)
        const stages = [
          {
            el: projectsEl,
            vars: {
              camX: 1.15,
              camY: 0.2,
              camZ: 12.2,
              lookX: 0.25,
              lookY: 0,
              scanIntensity: 0.5,
              arcActivity: 0.9,
              layerExpansion: 0.45,
              motionDamp: 0.95,
            },
          },
          {
            el: expertiseEl,
            vars: {
              camX: -1.25,
              camY: 0.65,
              camZ: 11.4,
              lookX: -0.15,
              lookY: 0.05,
              scanIntensity: 0.6,
              arcActivity: 0.85,
              layerExpansion: 1.0,
              motionDamp: 0.9,
            },
          },
          {
            el: aboutEl,
            vars: {
              camX: -0.4,
              camY: -0.15,
              camZ: 9.8,
              lookX: 0,
              lookY: 0,
              scanIntensity: 0.55,
              arcActivity: 0.75,
              layerExpansion: 0.85,
              motionDamp: 0.85,
            },
          },
          {
            el: writingEl,
            vars: {
              camX: 0.75,
              camY: 0.35,
              camZ: 10.6,
              lookX: 0,
              lookY: 0,
              scanIntensity: 1.0,
              arcActivity: 1.0,
              layerExpansion: 0.9,
              motionDamp: 0.9,
            },
          },
          {
            el: contactEl,
            vars: {
              camX: 0,
              camY: 0.2,
              camZ: 13.8,
              lookX: 0,
              lookY: 0,
              scanIntensity: 0.25,
              arcActivity: 0.45,
              layerExpansion: 0.35,
              motionDamp: 0.32,
            },
          },
        ];

        let prevVars = heroVars;
        stages.forEach(({ el, vars }) => {
          gsap.fromTo(state, prevVars, {
            ...vars,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "top 20%",
              scrub: 0.95,
              invalidateOnRefresh: true,
            },
          });
          prevVars = vars;
        });
      } else {
        // Graceful fallback progression on subpages (/about, /services, /blogs, /security)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.95,
            invalidateOnRefresh: true,
          },
        });

        tl.to(state, {
          camX: 0.7,
          camY: 0.15,
          camZ: 11.2,
          scanIntensity: 0.7,
          arcActivity: 0.85,
          layerExpansion: 0.75,
          motionDamp: 0.85,
          ease: "none",
          duration: 0.5,
        }).to(state, {
          camX: 0,
          camY: 0.2,
          camZ: 13.5,
          scanIntensity: 0.3,
          arcActivity: 0.5,
          layerExpansion: 0.35,
          motionDamp: 0.45,
          ease: "none",
          duration: 0.5,
        });
      }
    });

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 220);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [scrollStateRef]);

  useFrame((_, delta) => {
    const state = scrollStateRef.current;
    const lerpFactor = Math.min(1, delta * 4.0);
    const aspect = size.width / Math.max(size.height, 1);

    // On narrow portrait screens (mobile), pull camera back proportionally so the
    // full 3D Earth & Bhubaneswar attack arcs remain framed cleanly inside the viewport.
    const mobileDepthBoost =
      aspect < 1.0 ? Math.min(1.88, Math.max(1.0, 0.96 / Math.max(aspect, 0.42))) : 1.0;

    const targetFov = aspect < 0.85 ? 48 : 42;
    if (Math.abs(camera.fov - targetFov) > 0.1) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }

    const pTargetX = isPaused ? 0 : pointerRef.current.x * 0.42 * state.motionDamp;
    const pTargetY = isPaused ? 0 : pointerRef.current.y * 0.26 * state.motionDamp;

    smoothPointer.current.x += (pTargetX - smoothPointer.current.x) * lerpFactor;
    smoothPointer.current.y += (pTargetY - smoothPointer.current.y) * lerpFactor;

    camera.position.x += (state.camX + smoothPointer.current.x - camera.position.x) * lerpFactor;
    camera.position.y += (state.camY + smoothPointer.current.y - camera.position.y) * lerpFactor;
    camera.position.z += (state.camZ * mobileDepthBoost - camera.position.z) * lerpFactor;

    targetLookAt.current.set(state.lookX, state.lookY, 0);
    smoothLookAt.current.lerp(targetLookAt.current, lerpFactor);
    camera.lookAt(smoothLookAt.current);
  });

  return null;
}

export default function SecurityScene({
  isPaused = false,
  palette = PORTFOLIO_THEMES[0].palette3d,
  onWebGLError,
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  const scrollStateRef = useRef({
    camX: 0,
    camY: 0.25,
    camZ: 12.8,
    lookX: 0,
    lookY: 0,
    scanIntensity: 0.35,
    arcActivity: 0.72,
    layerExpansion: 0.25,
    motionDamp: 1.0,
  });

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);

    const handleVisibility = () => {
      setTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const handlePointerMove = (e) => {
      if (window.innerWidth < 768) return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("resize", checkViewport);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  const effectivePaused = isPaused || tabHidden;

  return (
    <WebGLErrorBoundary onError={onWebGLError}>
      <Canvas
        dpr={[1, isMobile ? 1.5 : 2]}
        camera={{ position: [0, 0.25, 12.8], fov: 42, near: 0.1, far: 70 }}
        frameloop={effectivePaused ? "demand" : "always"}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            "webglcontextlost",
            (e) => {
              e.preventDefault();
              if (onWebGLError) onWebGLError();
            },
            false
          );
        }}
        style={{ pointerEvents: "none" }}
        className="w-full h-full pointer-events-none"
      >
        <color attach="background" args={[palette.bg]} />
        <fog attach="fog" args={[palette.bg, 12, 34]} />

        {/* Restrained Cinematic Illumination */}
        <ambientLight intensity={0.36} color={palette.lightAmbient} />
        <directionalLight position={[7, 6, 8]} intensity={0.95} color={palette.lightMain} />
        <directionalLight position={[-7, -5, -6]} intensity={0.32} color={palette.lightBack} />

        <CameraAndScrollRig
          scrollStateRef={scrollStateRef}
          pointerRef={pointerRef}
          isPaused={effectivePaused}
        />

        {/* Rotating 3D Digital Earth + Anchored Threat Intelligence Overlay */}
        <EarthGlobe
          radius={4.0}
          scrollStateRef={scrollStateRef}
          palette={palette}
          isMobile={isMobile}
          isPaused={effectivePaused}
        >
          <GlobeThreatOverlay
            radius={4.0}
            scrollStateRef={scrollStateRef}
            palette={palette}
            isMobile={isMobile}
            isPaused={effectivePaused}
          />
        </EarthGlobe>

        {/* Surrounding Orbital Infrastructure & Deep Space Particles */}
        <Float
          speed={effectivePaused ? 0 : 0.5}
          rotationIntensity={effectivePaused ? 0 : 0.04}
          floatIntensity={effectivePaused ? 0 : 0.14}
        >
          <OrbitalCyberLayer
            scrollStateRef={scrollStateRef}
            palette={palette}
            isMobile={isMobile}
            isPaused={effectivePaused}
          />
        </Float>

        {!isMobile && (
          <EffectComposer multisampling={0}>
            <Bloom
              luminanceThreshold={0.84}
              mipmapBlur
              intensity={0.28}
              radius={0.5}
            />
            <Vignette eskil={false} offset={0.22} darkness={0.55} />
          </EffectComposer>
        )}
      </Canvas>
    </WebGLErrorBoundary>
  );
}

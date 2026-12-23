"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import NetworkInfrastructure from "./NetworkInfrastructure";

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
  const { camera } = useThree();
  const smoothLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const smoothPointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const state = scrollStateRef.current;

    // Reset to Hero composition on mount
    state.camX = 0;
    state.camY = 0.55;
    state.camZ = 15.5;
    state.lookX = 0;
    state.lookY = 0;
    state.scanIntensity = 0.25;
    state.layerExpansion = 0.15;
    state.motionDamp = 1.0;

    const ctx = gsap.context(() => {
      const projectsEl = document.getElementById("projects");
      const expertiseEl = document.getElementById("expertise");
      const aboutEl = document.getElementById("about");
      const writingEl = document.getElementById("writing");
      const contactEl = document.getElementById("contact");

      if (projectsEl && expertiseEl && aboutEl && writingEl && contactEl) {
        const heroVars = {
          camX: 0,
          camY: 0.55,
          camZ: 15.5,
          lookX: 0,
          lookY: 0,
          scanIntensity: 0.25,
          layerExpansion: 0.15,
          motionDamp: 1.0,
        };

        const stages = [
          {
            el: projectsEl,
            vars: {
              camX: 1.35,
              camY: 0.2,
              camZ: 13.5,
              lookX: 0.35,
              lookY: -0.05,
              scanIntensity: 0.65,
              layerExpansion: 0.45,
              motionDamp: 0.95,
            },
          },
          {
            el: expertiseEl,
            vars: {
              camX: -1.5,
              camY: 0.85,
              camZ: 12.6,
              lookX: -0.2,
              lookY: 0.1,
              scanIntensity: 0.55,
              layerExpansion: 1.0,
              motionDamp: 0.9,
            },
          },
          {
            el: aboutEl,
            vars: {
              camX: -0.55,
              camY: -0.25,
              camZ: 10.6,
              lookX: 0,
              lookY: 0,
              scanIntensity: 0.45,
              layerExpansion: 0.85,
              motionDamp: 0.85,
            },
          },
          {
            el: writingEl,
            vars: {
              camX: 0.85,
              camY: 0.35,
              camZ: 11.4,
              lookX: 0,
              lookY: 0,
              scanIntensity: 1.0,
              layerExpansion: 0.9,
              motionDamp: 0.9,
            },
          },
          {
            el: contactEl,
            vars: {
              camX: 0,
              camY: 0.15,
              camZ: 14.2,
              lookX: 0,
              lookY: 0,
              scanIntensity: 0.2,
              layerExpansion: 0.35,
              motionDamp: 0.28,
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
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          });
          prevVars = vars;
        });
      } else {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });

        tl.to(state, {
          camX: 0.9,
          camY: 0.2,
          camZ: 12.2,
          scanIntensity: 0.65,
          layerExpansion: 0.75,
          motionDamp: 0.85,
          ease: "none",
          duration: 0.5,
        }).to(state, {
          camX: 0,
          camY: 0.15,
          camZ: 14.0,
          scanIntensity: 0.25,
          layerExpansion: 0.35,
          motionDamp: 0.4,
          ease: "none",
          duration: 0.5,
        });
      }
    });

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [scrollStateRef]);

  useFrame((_, delta) => {
    const state = scrollStateRef.current;
    const lerpFactor = Math.min(1, delta * 4.2);

    const pTargetX = isPaused ? 0 : pointerRef.current.x * 0.45 * state.motionDamp;
    const pTargetY = isPaused ? 0 : pointerRef.current.y * 0.28 * state.motionDamp;

    smoothPointer.current.x += (pTargetX - smoothPointer.current.x) * lerpFactor;
    smoothPointer.current.y += (pTargetY - smoothPointer.current.y) * lerpFactor;

    camera.position.x += (state.camX + smoothPointer.current.x - camera.position.x) * lerpFactor;
    camera.position.y += (state.camY + smoothPointer.current.y - camera.position.y) * lerpFactor;
    camera.position.z += (state.camZ - camera.position.z) * lerpFactor;

    targetLookAt.current.set(state.lookX, state.lookY, 0);
    smoothLookAt.current.lerp(targetLookAt.current, lerpFactor);
    camera.lookAt(smoothLookAt.current);
  });

  return null;
}

export default function SecurityScene({ isPaused = false, onWebGLError }) {
  const [isMobile, setIsMobile] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  const scrollStateRef = useRef({
    camX: 0,
    camY: 0.55,
    camZ: 15.5,
    lookX: 0,
    lookY: 0,
    scanIntensity: 0.25,
    layerExpansion: 0.15,
    motionDamp: 1.0,
  });

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);

    const handlePointerMove = (e) => {
      if (window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("resize", checkViewport);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <WebGLErrorBoundary onError={onWebGLError}>
      <Canvas
        dpr={[1, isMobile ? 1.5 : 2]}
        camera={{ position: [0, 0.55, 15.5], fov: 42, near: 0.1, far: 65 }}
        frameloop={isPaused ? "demand" : "always"}
        gl={{
          antialias: !isMobile,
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
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 11, 32]} />

        {/* Restrained Monochrome Illumination */}
        <ambientLight intensity={0.38} color="#d4d4d8" />
        <directionalLight position={[8, 10, 8]} intensity={0.95} color="#ffffff" />
        <directionalLight position={[-8, -6, -6]} intensity={0.35} color="#a1a1aa" />

        <CameraAndScrollRig
          scrollStateRef={scrollStateRef}
          pointerRef={pointerRef}
          isPaused={isPaused}
        />

        <NetworkInfrastructure
          scrollStateRef={scrollStateRef}
          isMobile={isMobile}
          isPaused={isPaused}
        />

        {!isMobile && (
          <EffectComposer multisampling={0}>
            <Bloom
              luminanceThreshold={0.82}
              mipmapBlur
              intensity={0.3}
              radius={0.55}
            />
            <Vignette eskil={false} offset={0.24} darkness={0.52} />
          </EffectComposer>
        )}
      </Canvas>
    </WebGLErrorBoundary>
  );
}

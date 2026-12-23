"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { BHUBANESWAR_HUB, GLOBAL_HUBS, latLonToVector3 } from "./earthGeoData";
import { PORTFOLIO_THEMES } from "../ThemeContext";

function createSeededRandom(seed = 2026) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Custom GLSL Attack Arc Trail Shader (Smooth Appear -> Travel -> Fade)
const arcVertexShader = /* glsl */ `
  attribute float aProgress;
  varying float vProgress;
  void main() {
    vProgress = aProgress;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const arcFragmentShader = /* glsl */ `
  uniform float uCycle;
  uniform float uActivity;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vProgress;

  void main() {
    float head = clamp((uCycle - 0.08) / 0.68, 0.0, 1.0);
    float routeFadeIn = smoothstep(0.0, 0.14, uCycle);
    float routeFadeOut = 1.0 - smoothstep(0.78, 1.0, uCycle);
    float life = routeFadeIn * routeFadeOut;

    float basePath = 0.14 * life;

    float distBehind = head - vProgress;
    float trail = step(0.0, distBehind) * smoothstep(0.35, 0.0, distBehind) * step(uCycle, 0.86);
    float headGlow = smoothstep(0.055, 0.0, abs(vProgress - head)) * step(0.08, uCycle) * step(uCycle, 0.82);

    float alpha = (basePath + trail * 0.72 + headGlow * 1.0) * (0.65 + 0.35 * uActivity);
    if (alpha < 0.01) discard;

    vec3 color = mix(uColorA, uColorB, clamp(trail + headGlow, 0.0, 1.0));
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.98));
  }
`;

// Depth dust particle shader
const dustVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  varying float vAlpha;
  uniform float uPixelRatio;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPos.z, 2.0));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const dustFragmentShader = /* glsl */ `
  uniform vec3 uDustColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(uDustColor, soft * vAlpha);
  }
`;

// Index 0 is BHUBANESWAR_HUB. Primary routes originate from Bhubaneswar -> global hubs,
// followed by secondary interconnected global routes.
const ROUTE_PAIRS = [
  // Primary origin routes from Bhubaneswar, Odisha (index 0)
  [0, 23], // Bhubaneswar -> Singapore
  [0, 20], // Bhubaneswar -> Dubai
  [0, 12], // Bhubaneswar -> Frankfurt
  [0, 10], // Bhubaneswar -> London
  [0, 25], // Bhubaneswar -> Tokyo
  [0, 28], // Bhubaneswar -> Sydney
  [0, 3],  // Bhubaneswar -> New York
  [0, 1],  // Bhubaneswar -> San Francisco
  [0, 8],  // Bhubaneswar -> Sao Paulo
  // Secondary global threat intelligence routes
  [3, 10],  // New York -> London
  [1, 25],  // San Francisco -> Tokyo
  [12, 23], // Frankfurt -> Singapore
  [10, 20], // London -> Dubai
  [25, 28], // Tokyo -> Sydney
  [4, 13],  // Ashburn -> Amsterdam
  [12, 19], // Frankfurt -> Johannesburg
  [2, 26],  // Seattle -> Seoul
  [6, 14],  // Toronto -> Paris
];

/**
 * Surface-anchored city hubs, Bhubaneswar origin beacon + minimal label,
 * expanding radar pulses, and curved attack arcs rotating synchronously with Earth.
 */
export function GlobeThreatOverlay({
  radius = 4.0,
  scrollStateRef,
  palette = PORTFOLIO_THEMES[0].palette3d,
  isMobile = false,
  isPaused = false,
}) {
  const { camera } = useThree();
  const hubCount = GLOBAL_HUBS.length;
  const arcCount = isMobile ? 11 : ROUTE_PAIRS.length;

  const hubNodeRef = useRef(null);
  const pulseRingRef = useRef(null);
  const packetHeadRef = useRef(null);
  const arcMatRefs = useRef([]);
  const originGroupRef = useRef(null);
  const originRing1Ref = useRef(null);
  const originRing2Ref = useRef(null);
  const originLabelRef = useRef(null);
  const timeRef = useRef(0);

  const scratch = useMemo(
    () => ({
      dummy: new THREE.Object3D(),
      zAxis: new THREE.Vector3(0, 0, 1),
      point: new THREE.Vector3(),
      quat: new THREE.Quaternion(),
      worldPos: new THREE.Vector3(),
      worldCenter: new THREE.Vector3(),
      worldNormal: new THREE.Vector3(),
      toCam: new THREE.Vector3(),
    }),
    []
  );

  // Compute hub surface vectors + normals
  const hubs = useMemo(() => {
    return GLOBAL_HUBS.map((h, idx) => {
      const pos = latLonToVector3(h.lat, h.lon, radius + 0.028);
      const normal = pos.clone().normalize();
      return { ...h, idx, pos, normal };
    });
  }, [radius]);

  // Bhubaneswar origin marker + radial leader line geometry
  const originMarker = useMemo(() => {
    const surfacePos = latLonToVector3(BHUBANESWAR_HUB.lat, BHUBANESWAR_HUB.lon, radius + 0.036);
    const normal = surfacePos.clone().normalize();
    const labelAnchor = normal.clone().multiplyScalar(radius + 0.56);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);

    const leaderGeom = new THREE.BufferGeometry().setFromPoints([
      surfacePos.clone(),
      labelAnchor.clone(),
    ]);

    return { surfacePos, normal, labelAnchor, quat, leaderGeom };
  }, [radius]);

  // Build curved ballistic arcs + progress attributes
  const arcs = useMemo(() => {
    const rand = createSeededRandom(8841);
    const list = [];
    const segments = isMobile ? 36 : 48;

    for (let i = 0; i < arcCount; i++) {
      const [fromIdx, toIdx] = ROUTE_PAIRS[i % ROUTE_PAIRS.length];
      const start = hubs[fromIdx].pos;
      const end = hubs[toIdx].pos;
      const dist = start.distanceTo(end);

      const mid = start.clone().add(end).multiplyScalar(0.5);
      const arcAltitude = radius + 0.28 + dist * 0.27;
      mid.normalize().multiplyScalar(arcAltitude);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const pts = curve.getPoints(segments);

      const positions = new Float32Array(pts.length * 3);
      const progress = new Float32Array(pts.length);

      for (let k = 0; k < pts.length; k++) {
        positions[k * 3] = pts[k].x;
        positions[k * 3 + 1] = pts[k].y;
        positions[k * 3 + 2] = pts[k].z;
        progress[k] = k / (pts.length - 1);
      }

      const geom = new THREE.BufferGeometry();
      geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geom.setAttribute("aProgress", new THREE.BufferAttribute(progress, 1));

      // Bhubaneswar origin arcs start active early; secondary global arcs phase in progressively
      const isOriginRoute = fromIdx === 0;
      const initialPhase = isOriginRoute ? (i * 0.09) % 0.72 : 0.35 + rand() * 0.65;

      list.push({
        id: i,
        fromIdx,
        toIdx,
        isOriginRoute,
        curve,
        geom,
        phase: initialPhase,
        speed: isOriginRoute ? 0.14 + rand() * 0.06 : 0.11 + rand() * 0.07,
        uniforms: {
          uCycle: { value: initialPhase },
          uActivity: { value: 0.65 },
          uColorA: { value: new THREE.Color(...palette.arcA) },
          uColorB: { value: new THREE.Color(...palette.arcB) },
        },
      });
    }

    return list;
  }, [arcCount, hubs, radius, isMobile]);

  useEffect(() => {
    return () => {
      originMarker.leaderGeom.dispose();
      arcs.forEach((a) => a.geom.dispose());
    };
  }, [originMarker, arcs]);

  useEffect(() => {
    for (let i = 0; i < arcMatRefs.current.length; i++) {
      const mat = arcMatRefs.current[i];
      if (mat) {
        mat.uniforms.uColorA.value.setRGB(...palette.arcA);
        mat.uniforms.uColorB.value.setRGB(...palette.arcB);
      }
    }
  }, [palette]);

  // Initialize static city hub matrices once
  useEffect(() => {
    if (!hubNodeRef.current) return;
    hubs.forEach((h, i) => {
      scratch.dummy.position.copy(h.pos);
      scratch.dummy.rotation.set(0, 0, 0);
      scratch.dummy.scale.setScalar(i === 0 ? 1.5 : 1);
      scratch.dummy.updateMatrix();
      hubNodeRef.current.setMatrixAt(i, scratch.dummy.matrix);
    });
    hubNodeRef.current.instanceMatrix.needsUpdate = true;
  }, [hubs, scratch]);

  useFrame((_, delta) => {
    const state = scrollStateRef.current;
    const damp = isPaused ? 0 : state.motionDamp;
    const clampedDelta = Math.min(delta, 0.05);

    if (!isPaused) {
      timeRef.current += clampedDelta * (0.45 + 0.55 * damp);
    }
    const t = timeRef.current;

    const hubPulseStrength = new Float32Array(hubCount);

    // 1. Update attack arcs + moving white packet heads
    for (let i = 0; i < arcs.length; i++) {
      const arc = arcs[i];
      const cycle = (t * arc.speed + arc.phase) % 1;

      const mat = arcMatRefs.current[i];
      if (mat) {
        mat.uniforms.uCycle.value = cycle;
        mat.uniforms.uActivity.value = state.arcActivity;
      }

      if (cycle >= 0.08 && cycle <= 0.76) {
        const u = (cycle - 0.08) / 0.68;
        arc.curve.getPoint(u, scratch.point);
        const fade = Math.sin(u * Math.PI);
        scratch.dummy.position.copy(scratch.point);
        scratch.dummy.rotation.set(0, 0, 0);
        scratch.dummy.scale.setScalar((0.85 + state.arcActivity * 0.45) * (0.5 + 0.5 * fade));
        scratch.dummy.updateMatrix();
        packetHeadRef.current?.setMatrixAt(i, scratch.dummy.matrix);
      } else {
        scratch.dummy.scale.setScalar(0.0001);
        scratch.dummy.updateMatrix();
        packetHeadRef.current?.setMatrixAt(i, scratch.dummy.matrix);
      }

      if (cycle > 0.72 && cycle < 0.94) {
        const p = (cycle - 0.72) / 0.22;
        hubPulseStrength[arc.toIdx] = Math.max(hubPulseStrength[arc.toIdx], 1 - p);
      }
    }

    if (packetHeadRef.current) {
      packetHeadRef.current.instanceMatrix.needsUpdate = true;
    }

    // 2. Update surface expanding circular radar rings at hubs
    if (pulseRingRef.current) {
      for (let i = 0; i < hubCount; i++) {
        const h = hubs[i];
        const ambientCycle = (t * 0.24 + i * 0.13) % 1;
        const boost = hubPulseStrength[i];
        const ringScale = 0.5 + ambientCycle * 2.3 + boost * 1.5;
        const visibility = (1 - ambientCycle) * (0.38 + state.scanIntensity * 0.55) + boost * 0.65;

        scratch.quat.setFromUnitVectors(scratch.zAxis, h.normal);
        scratch.dummy.position.copy(h.pos).addScaledVector(h.normal, 0.01);
        scratch.dummy.quaternion.copy(scratch.quat);
        scratch.dummy.scale.setScalar(visibility > 0.08 ? ringScale : 0.0001);
        scratch.dummy.updateMatrix();
        pulseRingRef.current.setMatrixAt(i, scratch.dummy.matrix);
      }
      pulseRingRef.current.instanceMatrix.needsUpdate = true;
    }

    // 3. Animate Bhubaneswar dedicated pulse rings + horizon occlusion fade on label
    const c1 = (t * 0.42) % 1;
    const c2 = (t * 0.42 + 0.5) % 1;

    if (originRing1Ref.current) {
      originRing1Ref.current.scale.setScalar(1 + c1 * 2.6);
      originRing1Ref.current.material.opacity = (1 - c1) * 0.75;
    }
    if (originRing2Ref.current) {
      originRing2Ref.current.scale.setScalar(1 + c2 * 2.6);
      originRing2Ref.current.material.opacity = (1 - c2) * 0.65;
    }

    if (originGroupRef.current && originLabelRef.current) {
      originGroupRef.current.getWorldPosition(scratch.worldPos);
      originGroupRef.current.parent?.getWorldPosition(scratch.worldCenter);
      scratch.worldNormal.subVectors(scratch.worldPos, scratch.worldCenter).normalize();
      scratch.toCam.subVectors(camera.position, scratch.worldPos).normalize();

      const facing = scratch.worldNormal.dot(scratch.toCam);
      const labelOpacity = THREE.MathUtils.clamp((facing - 0.14) / 0.26, 0, 1) * 0.86;
      originLabelRef.current.style.opacity = String(labelOpacity);
    }
  });

  return (
    <group>
      {/* Glowing City Hub Nodes */}
      <instancedMesh ref={hubNodeRef} args={[undefined, undefined, hubCount]}>
        <sphereGeometry args={[0.036, 10, 10]} />
        <meshBasicMaterial color={palette.accentHex} toneMapped={false} />
      </instancedMesh>

      {/* Surface-Tangent Expanding Scanning Rings */}
      <instancedMesh ref={pulseRingRef} args={[undefined, undefined, hubCount]}>
        <ringGeometry args={[0.058, 0.082, 24]} />
        <meshBasicMaterial
          color={palette.coastHex}
          transparent
          opacity={0.48}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </instancedMesh>

      {/* Bhubaneswar, Odisha Dedicated Origin Marker & Label */}
      <group ref={originGroupRef} position={originMarker.surfacePos}>
        {/* Illuminated Beacon Core */}
        <mesh>
          <sphereGeometry args={[0.068, 16, 16]} />
          <meshBasicMaterial color={palette.accentHex} toneMapped={false} />
        </mesh>

        {/* Dual Expanding Surface Pulse Rings */}
        <mesh ref={originRing1Ref} quaternion={originMarker.quat}>
          <ringGeometry args={[0.09, 0.12, 32]} />
          <meshBasicMaterial
            color={palette.accentHex}
            transparent
            opacity={0.75}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        <mesh ref={originRing2Ref} quaternion={originMarker.quat}>
          <ringGeometry args={[0.09, 0.115, 32]} />
          <meshBasicMaterial
            color={palette.secondaryHex}
            transparent
            opacity={0.65}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Thin Radial Leader Line + Minimal Label */}
      <lineSegments geometry={originMarker.leaderGeom}>
        <lineBasicMaterial color={palette.accentHex} transparent opacity={0.55} depthWrite={false} />
      </lineSegments>

      <group position={originMarker.labelAnchor}>
        <Html
          center
          zIndexRange={[0, 0]}
          style={{ pointerEvents: "none", userSelect: "none" }}
        >
          <div
            ref={originLabelRef}
            className="pointer-events-none select-none flex items-center gap-1.5 px-1.5 sm:px-2 py-0.5 rounded-[2px] bg-[#000000]/80 border whitespace-nowrap transition-opacity duration-200"
            style={{ borderColor: `${palette.accentHex}44` }}
          >
            <span className="block w-1.5 h-1.5 shrink-0" style={{ backgroundColor: palette.accentHex }} />
            <span className="font-mono text-[8px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.14em] uppercase text-zinc-200 font-medium">
              BHUBANESWAR, ODISHA
            </span>
          </div>
        </Html>
      </group>

      {/* Curved Attack Routes */}
      {arcs.map((arc, idx) => (
        <line key={arc.id} geometry={arc.geom}>
          <shaderMaterial
            ref={(el) => {
              arcMatRefs.current[idx] = el;
            }}
            vertexShader={arcVertexShader}
            fragmentShader={arcFragmentShader}
            uniforms={arc.uniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </line>
      ))}

      {/* Traveling Attack Packets Along Arcs */}
      <instancedMesh ref={packetHeadRef} args={[undefined, undefined, arcCount]}>
        <sphereGeometry args={[0.042, 10, 10]} />
        <meshBasicMaterial color={palette.accentHex} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/**
 * Orbital rings, surrounding faint network constellation, and deep space dust particles
 * floating around the globe in world space for layered depth.
 */
export function OrbitalCyberLayer({
  scrollStateRef,
  palette = PORTFOLIO_THEMES[0].palette3d,
  isMobile = false,
  isPaused = false,
}) {
  const relayCount = isMobile ? 12 : 24;
  const orbitalTrafficCount = isMobile ? 9 : 18;
  const dustCount = isMobile ? 55 : 135;

  const orbitGroup1Ref = useRef(null);
  const orbitGroup2Ref = useRef(null);
  const orbitGroup3Ref = useRef(null);
  const orbitMat1Ref = useRef(null);
  const orbitMat2Ref = useRef(null);
  const orbitMat3Ref = useRef(null);
  const relayMeshRef = useRef(null);
  const relayLineMatRef = useRef(null);
  const trafficMeshRef = useRef(null);
  const timeRef = useRef(0);

  const scratch = useMemo(
    () => ({
      dummy: new THREE.Object3D(),
      pos: new THREE.Vector3(),
      euler1: new THREE.Euler(0.35, 0.2, 0.18),
      euler2: new THREE.Euler(-0.48, 0.65, -0.22),
      euler3: new THREE.Euler(0.82, -0.3, 0.42),
    }),
    []
  );

  // Orbital ring geometries
  const orbitGeoms = useMemo(() => {
    const mkRing = (r, segs) => {
      const pts = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
      }
      return new THREE.BufferGeometry().setFromPoints(pts);
    };
    return {
      r1: mkRing(5.05, 96),
      r2: mkRing(5.65, 112),
      r3: mkRing(6.35, 120),
    };
  }, []);

  // Outer network relay nodes + faint connecting web
  const { relayNodes, relayLineGeom, trafficItems } = useMemo(() => {
    const rand = createSeededRandom(5512);
    const nodes = [];
    for (let i = 0; i < relayCount; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const r = 6.0 + rand() * 3.2;
      nodes.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi) * 0.72,
          r * Math.sin(phi) * Math.sin(theta)
        )
      );
    }

    const linePos = [];
    const maxDist = 5.4;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < maxDist) {
          linePos.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          );
        }
      }
    }
    const lGeom = new THREE.BufferGeometry();
    lGeom.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));

    const traffic = Array.from({ length: orbitalTrafficCount }, (_, i) => ({
      ring: i % 3,
      radius: i % 3 === 0 ? 5.05 : i % 3 === 1 ? 5.65 : 6.35,
      angle: rand() * Math.PI * 2,
      speed: (i % 2 === 0 ? 1 : -1) * (0.08 + rand() * 0.1),
    }));

    return { relayNodes: nodes, relayLineGeom: lGeom, trafficItems: traffic };
  }, [relayCount, orbitalTrafficCount]);

  // Space dust particles
  const dustAttrs = useMemo(() => {
    const rand = createSeededRandom(7331);
    const positions = new Float32Array(dustCount * 3);
    const sizes = new Float32Array(dustCount);
    const alphas = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      positions[i * 3] = (rand() - 0.5) * 32;
      positions[i * 3 + 1] = (rand() - 0.5) * 20;
      positions[i * 3 + 2] = (rand() - 0.5) * 20 - 4;
      sizes[i] = 1.5 + rand() * 2.2;
      alphas[i] = 0.16 + rand() * 0.28;
    }

    return { positions, sizes, alphas };
  }, [dustCount]);

  const dustMatRef = useRef(null);

  const dustUniforms = useMemo(
    () => ({
      uPixelRatio: {
        value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1,
      },
      uDustColor: { value: new THREE.Color(...palette.dust) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (dustMatRef.current) {
      dustMatRef.current.uniforms.uDustColor.value.setRGB(...palette.dust);
    }
  }, [palette]);

  useEffect(() => {
    if (!relayMeshRef.current) return;
    relayNodes.forEach((p, i) => {
      scratch.dummy.position.copy(p);
      scratch.dummy.rotation.set(0, 0, 0);
      scratch.dummy.scale.setScalar(1);
      scratch.dummy.updateMatrix();
      relayMeshRef.current.setMatrixAt(i, scratch.dummy.matrix);
    });
    relayMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [relayNodes, scratch]);

  useEffect(() => {
    return () => {
      orbitGeoms.r1.dispose();
      orbitGeoms.r2.dispose();
      orbitGeoms.r3.dispose();
      relayLineGeom.dispose();
    };
  }, [orbitGeoms, relayLineGeom]);

  useFrame((_, delta) => {
    const state = scrollStateRef.current;
    const damp = isPaused ? 0 : state.motionDamp;
    const clampedDelta = Math.min(delta, 0.05);

    if (!isPaused) {
      timeRef.current += clampedDelta * (0.4 + 0.6 * damp);
    }
    const t = timeRef.current;

    if (orbitGroup1Ref.current && !isPaused) {
      orbitGroup1Ref.current.rotation.y += clampedDelta * 0.025 * damp;
    }
    if (orbitGroup2Ref.current && !isPaused) {
      orbitGroup2Ref.current.rotation.y -= clampedDelta * 0.02 * damp;
    }
    if (orbitGroup3Ref.current && !isPaused) {
      orbitGroup3Ref.current.rotation.y += clampedDelta * 0.015 * damp;
    }

    const layerOpacity = 0.12 + state.layerExpansion * 0.24;
    if (orbitMat1Ref.current) orbitMat1Ref.current.opacity = layerOpacity;
    if (orbitMat2Ref.current) orbitMat2Ref.current.opacity = layerOpacity * 0.85;
    if (orbitMat3Ref.current) orbitMat3Ref.current.opacity = layerOpacity * 0.65;
    if (relayLineMatRef.current) {
      relayLineMatRef.current.opacity = 0.06 + state.layerExpansion * 0.16;
    }

    if (trafficMeshRef.current) {
      for (let i = 0; i < trafficItems.length; i++) {
        const item = trafficItems[i];
        const a = item.angle + t * item.speed;
        scratch.pos.set(Math.cos(a) * item.radius, 0, Math.sin(a) * item.radius);

        if (item.ring === 0 && orbitGroup1Ref.current) {
          scratch.pos.applyEuler(orbitGroup1Ref.current.rotation);
        } else if (item.ring === 1 && orbitGroup2Ref.current) {
          scratch.pos.applyEuler(orbitGroup2Ref.current.rotation);
        } else if (orbitGroup3Ref.current) {
          scratch.pos.applyEuler(orbitGroup3Ref.current.rotation);
        }

        scratch.dummy.position.copy(scratch.pos);
        scratch.dummy.rotation.set(0, 0, 0);
        scratch.dummy.scale.setScalar(0.9 + state.layerExpansion * 0.35);
        scratch.dummy.updateMatrix();
        trafficMeshRef.current.setMatrixAt(i, scratch.dummy.matrix);
      }
      trafficMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Orbital Rings Surrounding Earth */}
      <group ref={orbitGroup1Ref} rotation={scratch.euler1}>
        <line geometry={orbitGeoms.r1}>
          <lineBasicMaterial
            ref={orbitMat1Ref}
            color={palette.secondaryHex}
            transparent
            opacity={0.16}
            depthWrite={false}
          />
        </line>
      </group>

      <group ref={orbitGroup2Ref} rotation={scratch.euler2}>
        <line geometry={orbitGeoms.r2}>
          <lineBasicMaterial
            ref={orbitMat2Ref}
            color={palette.mutedHex}
            transparent
            opacity={0.14}
            depthWrite={false}
          />
        </line>
      </group>

      <group ref={orbitGroup3Ref} rotation={scratch.euler3}>
        <line geometry={orbitGeoms.r3}>
          <lineBasicMaterial
            ref={orbitMat3Ref}
            color={palette.dimHex}
            transparent
            opacity={0.11}
            depthWrite={false}
          />
        </line>
      </group>

      {/* Orbiting Digital Traffic Particles */}
      <instancedMesh ref={trafficMeshRef} args={[undefined, undefined, orbitalTrafficCount]}>
        <sphereGeometry args={[0.034, 8, 8]} />
        <meshBasicMaterial color={palette.accentHex} toneMapped={false} />
      </instancedMesh>

      {/* Surrounding Outer Network Relay Nodes & Connections */}
      <instancedMesh ref={relayMeshRef} args={[undefined, undefined, relayCount]}>
        <octahedronGeometry args={[0.048, 0]} />
        <meshStandardMaterial color={palette.mutedHex} metalness={0.85} roughness={0.25} />
      </instancedMesh>

      <lineSegments geometry={relayLineGeom}>
        <lineBasicMaterial
          ref={relayLineMatRef}
          color={palette.mutedHex}
          transparent
          opacity={0.09}
          depthWrite={false}
        />
      </lineSegments>

      {/* Subtle Depth Dust Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={dustCount}
            array={dustAttrs.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aSize"
            count={dustCount}
            array={dustAttrs.sizes}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-aAlpha"
            count={dustCount}
            array={dustAttrs.alphas}
            itemSize={1}
          />
        </bufferGeometry>
        <shaderMaterial
          ref={dustMatRef}
          vertexShader={dustVertexShader}
          fragmentShader={dustFragmentShader}
          uniforms={dustUniforms}
          transparent
          depthWrite={false}
        />
      </points>
    </group>
  );
}

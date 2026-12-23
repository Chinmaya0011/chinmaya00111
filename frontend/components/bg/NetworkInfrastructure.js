"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

// Deterministic PRNG so node positions are identical across renders
function createSeededRandom(seed = 1337) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Custom GLSL Volumetric Scan Ring / Plane Shader (Monochrome Only)
const scanFieldVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const scanFieldFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uScanIntensity;
  uniform float uLayerAlpha;
  varying vec2 vUv;

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float dist = length(centered);

    // Expanding subtle scan pulse radius (0.0 -> 1.0)
    float pulseRadius = fract(uTime * 0.14);
    float ringBand = smoothstep(0.055, 0.0, abs(dist - pulseRadius));
    float trailingFade = smoothstep(0.28, 0.0, pulseRadius - dist) * step(dist, pulseRadius);

    // Fine static concentric calibration rings
    float staticRing1 = smoothstep(0.007, 0.0, abs(dist - 0.36)) * 0.18;
    float staticRing2 = smoothstep(0.007, 0.0, abs(dist - 0.68)) * 0.14;
    float staticRing3 = smoothstep(0.006, 0.0, abs(dist - 0.94)) * 0.10;

    // Subtle radial degree ticks on outer ring
    float angle = atan(centered.y, centered.x);
    float ticks = step(0.92, cos(angle * 32.0)) * smoothstep(0.02, 0.0, abs(dist - 0.68)) * 0.25;

    // Soft outer edge falloff
    float edgeMask = smoothstep(1.0, 0.72, dist);

    float intensity = (
      ringBand * (0.34 + uScanIntensity * 0.35) +
      trailingFade * (0.06 + uScanIntensity * 0.09) +
      staticRing1 +
      staticRing2 +
      staticRing3 +
      ticks
    ) * edgeMask * uLayerAlpha;

    if (intensity < 0.004) discard;
    gl_FragColor = vec4(vec3(0.92, 0.93, 0.95), clamp(intensity, 0.0, 0.68));
  }
`;

// Custom GLSL Depth-Based Particle Shader (Circular Soft Monochrome Motes)
const particleVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  varying float vAlpha;
  uniform float uPixelRatio;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPosition.z, 1.5));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const particleFragmentShader = /* glsl */ `
  varying float vAlpha;
  uniform float uLayerAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(vec3(0.75, 0.76, 0.78), soft * vAlpha * uLayerAlpha);
  }
`;

export default function NetworkInfrastructure({
  scrollStateRef,
  isMobile = false,
  isPaused = false,
}) {
  const nodeCount = isMobile ? 22 : 42;
  const packetCount = isMobile ? 12 : 26;
  const particleCount = isMobile ? 65 : 150;
  const maxConnections = (nodeCount * (nodeCount - 1)) / 2;

  const rootGroupRef = useRef(null);
  const outerWireRef = useRef(null);
  const innerWireRef = useRef(null);
  const extraLayerRef = useRef(null);
  const extraLayerMatRef = useRef(null);
  const extraLayerMat2Ref = useRef(null);
  const nodeShellMeshRef = useRef(null);
  const nodeCoreMeshRef = useRef(null);
  const packetMeshRef = useRef(null);
  const lineGeomRef = useRef(null);
  const scanMatRef = useRef(null);
  const scanMeshRef = useRef(null);
  const particleMatRef = useRef(null);

  const timeRef = useRef(0);

  // Reusable scratch objects to prevent per-frame GC allocation
  const scratch = useMemo(
    () => ({
      dummy: new THREE.Object3D(),
      vecA: new THREE.Vector3(),
      vecB: new THREE.Vector3(),
      up: new THREE.Vector3(0, 1, 0),
      color: new THREE.Color(),
    }),
    []
  );

  // Deterministic node metadata + dynamic positions array
  const { nodes, nodePositions, linePositions, lineColors, packets } = useMemo(() => {
    const rand = createSeededRandom(4207);
    const list = [];
    const posArr = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      // Cluster core + wider perimeter relay nodes
      const isCore = i < Math.floor(nodeCount * 0.45);
      const radiusX = isCore ? 5.2 : 10.2;
      const radiusY = isCore ? 3.2 : 5.6;
      const radiusZ = isCore ? 3.6 : 6.2;

      const baseX = (rand() - 0.5) * 2 * radiusX;
      const baseY = (rand() - 0.5) * 2 * radiusY;
      const baseZ = (rand() - 0.5) * 2 * radiusZ - 1.2;

      list.push({
        baseX,
        baseY,
        baseZ,
        ampX: 0.25 + rand() * 0.45,
        ampY: 0.22 + rand() * 0.4,
        ampZ: 0.2 + rand() * 0.35,
        speedX: 0.14 + rand() * 0.18,
        speedY: 0.12 + rand() * 0.18,
        speedZ: 0.1 + rand() * 0.15,
        phase: rand() * Math.PI * 2,
        scale: isCore ? 0.95 + rand() * 0.45 : 0.7 + rand() * 0.35,
      });

      posArr[i * 3] = baseX;
      posArr[i * 3 + 1] = baseY;
      posArr[i * 3 + 2] = baseZ;
    }

    const lPos = new Float32Array(maxConnections * 6);
    const lCol = new Float32Array(maxConnections * 6);

    const pktList = [];
    for (let i = 0; i < packetCount; i++) {
      pktList.push({
        a: i % nodeCount,
        b: (i * 7 + 3) % nodeCount,
        t: rand(),
        speed: 0.16 + rand() * 0.22,
      });
    }

    return {
      nodes: list,
      nodePositions: posArr,
      linePositions: lPos,
      lineColors: lCol,
      packets: pktList,
    };
  }, [nodeCount, packetCount, maxConnections]);

  // Subtle depth particles attributes
  const particleAttrs = useMemo(() => {
    const rand = createSeededRandom(9001);
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const alphas = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (rand() - 0.5) * 28;
      positions[i * 3 + 1] = (rand() - 0.5) * 18;
      positions[i * 3 + 2] = (rand() - 0.5) * 18 - 3;
      sizes[i] = 1.6 + rand() * 2.4;
      alphas[i] = 0.14 + rand() * 0.28;
    }
    return { positions, sizes, alphas };
  }, [particleCount]);

  // Uniforms for custom shaders
  const scanUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScanIntensity: { value: 0.25 },
      uLayerAlpha: { value: 0.85 },
    }),
    []
  );

  const particleUniforms = useMemo(
    () => ({
      uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1 },
      uLayerAlpha: { value: 1.0 },
    }),
    []
  );

  // Architectural wireframe geometries (static memoized + disposed on unmount)
  const wireGeoms = useMemo(() => {
    const baseIco = new THREE.IcosahedronGeometry(4.4, 1);
    const baseOct = new THREE.OctahedronGeometry(2.5, 0);
    const baseBox = new THREE.BoxGeometry(8.4, 4.8, 8.4, 2, 1, 2);
    const baseCyl = new THREE.CylinderGeometry(6.2, 6.2, 0.01, 24, 1, true);

    const outerIco = new THREE.EdgesGeometry(baseIco);
    const innerOct = new THREE.EdgesGeometry(baseOct);
    const extraBox = new THREE.EdgesGeometry(baseBox);
    const extraPlane = new THREE.EdgesGeometry(baseCyl);

    baseIco.dispose();
    baseOct.dispose();
    baseBox.dispose();
    baseCyl.dispose();

    return { outerIco, innerOct, extraBox, extraPlane };
  }, []);

  useEffect(() => {
    return () => {
      wireGeoms.outerIco.dispose();
      wireGeoms.innerOct.dispose();
      wireGeoms.extraBox.dispose();
      wireGeoms.extraPlane.dispose();
    };
  }, [wireGeoms]);

  // Pre-allocated active edge index pool for packets
  const activeEdgesRef = useRef([]);

  useFrame((_, delta) => {
    const state = scrollStateRef.current;
    const damp = isPaused ? 0 : state.motionDamp;
    const clampedDelta = Math.min(delta, 0.05);

    if (!isPaused) {
      timeRef.current += clampedDelta * (0.45 + 0.55 * damp);
    }
    const t = timeRef.current;

    // 1. Update shader uniforms
    if (scanMatRef.current) {
      scanMatRef.current.uniforms.uTime.value = t;
      scanMatRef.current.uniforms.uScanIntensity.value = state.scanIntensity;
      scanMatRef.current.uniforms.uLayerAlpha.value = 0.65 + state.scanIntensity * 0.35;
    }

    if (scanMeshRef.current) {
      scanMeshRef.current.position.y = Math.sin(t * 0.22) * 1.4;
      scanMeshRef.current.rotation.z = t * 0.03;
    }

    // 2. Slow rotation on architectural wireframe structures
    if (outerWireRef.current && !isPaused) {
      outerWireRef.current.rotation.y += clampedDelta * 0.028 * damp;
      outerWireRef.current.rotation.x += clampedDelta * 0.012 * damp;
    }
    if (innerWireRef.current && !isPaused) {
      innerWireRef.current.rotation.y -= clampedDelta * 0.04 * damp;
      innerWireRef.current.rotation.z += clampedDelta * 0.018 * damp;
    }

    // Scroll-driven extra wireframe security layers (intensifies in Skills / Projects / Research)
    if (extraLayerRef.current) {
      const targetScale = 0.88 + state.layerExpansion * 0.16;
      extraLayerRef.current.scale.setScalar(targetScale);
      if (!isPaused) {
        extraLayerRef.current.rotation.y -= clampedDelta * 0.018 * damp;
      }
    }
    if (extraLayerMatRef.current) {
      extraLayerMatRef.current.opacity = 0.05 + state.layerExpansion * 0.13;
    }
    if (extraLayerMat2Ref.current) {
      extraLayerMat2Ref.current.opacity = 0.04 + state.layerExpansion * 0.11;
    }

    // 3. Update 3D network node positions & instances
    const scanPulseR = (t * 0.14) % 1;
    const scanWorldR = scanPulseR * 9.5;

    for (let i = 0; i < nodeCount; i++) {
      const n = nodes[i];
      const x = n.baseX + Math.sin(t * n.speedX + n.phase) * n.ampX;
      const y = n.baseY + Math.cos(t * n.speedY + n.phase * 1.3) * n.ampY;
      const z = n.baseZ + Math.sin(t * n.speedZ + n.phase * 0.7) * n.ampZ;

      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;

      // Subtle highlight when scan wave crosses node radius
      const radialDist = Math.hypot(x, z);
      const scanHit = Math.max(0, 1 - Math.abs(radialDist - scanWorldR) / 1.1) * state.scanIntensity;

      const shellScale = n.scale * (1 + scanHit * 0.35);
      scratch.dummy.position.set(x, y, z);
      scratch.dummy.rotation.set(t * 0.15 + n.phase, t * 0.2 + n.phase, 0);
      scratch.dummy.scale.setScalar(shellScale);
      scratch.dummy.updateMatrix();
      nodeShellMeshRef.current?.setMatrixAt(i, scratch.dummy.matrix);

      const coreScale = n.scale * (0.9 + scanHit * 0.75);
      scratch.dummy.scale.setScalar(coreScale);
      scratch.dummy.updateMatrix();
      nodeCoreMeshRef.current?.setMatrixAt(i, scratch.dummy.matrix);
    }

    if (nodeShellMeshRef.current) nodeShellMeshRef.current.instanceMatrix.needsUpdate = true;
    if (nodeCoreMeshRef.current) nodeCoreMeshRef.current.instanceMatrix.needsUpdate = true;

    // 4. Compute dynamic connections between nearby nodes
    const baseDist = isMobile ? 4.3 : 3.9;
    const maxDist = baseDist + state.layerExpansion * 1.15;
    const maxDistSq = maxDist * maxDist;

    let vertexIdx = 0;
    const activeEdges = activeEdgesRef.current;
    activeEdges.length = 0;

    for (let i = 0; i < nodeCount; i++) {
      const x1 = nodePositions[i * 3];
      const y1 = nodePositions[i * 3 + 1];
      const z1 = nodePositions[i * 3 + 2];

      for (let j = i + 1; j < nodeCount; j++) {
        const x2 = nodePositions[j * 3];
        const y2 = nodePositions[j * 3 + 1];
        const z2 = nodePositions[j * 3 + 2];

        const dx = x1 - x2;
        const dy = y1 - y2;
        const dz = z1 - z2;
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < maxDistSq) {
          const dist = Math.sqrt(distSq);
          const prox = 1 - dist / maxDist;

          // Scan wave pulse illumination along edge midpoint
          const midR = Math.hypot((x1 + x2) * 0.5, (z1 + z2) * 0.5);
          const edgeScan =
            Math.max(0, 1 - Math.abs(midR - scanWorldR) / 1.2) * state.scanIntensity;

          const brightness = Math.min(0.85, prox * 0.24 + edgeScan * 0.55);

          linePositions[vertexIdx] = x1;
          linePositions[vertexIdx + 1] = y1;
          linePositions[vertexIdx + 2] = z1;
          linePositions[vertexIdx + 3] = x2;
          linePositions[vertexIdx + 4] = y2;
          linePositions[vertexIdx + 5] = z2;

          lineColors[vertexIdx] = brightness;
          lineColors[vertexIdx + 1] = brightness;
          lineColors[vertexIdx + 2] = brightness * 1.02;
          lineColors[vertexIdx + 3] = brightness;
          lineColors[vertexIdx + 4] = brightness;
          lineColors[vertexIdx + 5] = brightness * 1.02;

          vertexIdx += 6;
          if (activeEdges.length < 180) {
            activeEdges.push(i, j);
          }
        }
      }
    }

    if (lineGeomRef.current) {
      const posAttr = lineGeomRef.current.attributes.position;
      const colAttr = lineGeomRef.current.attributes.color;
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      lineGeomRef.current.setDrawRange(0, vertexIdx / 3);
    }

    // 5. Update animated data packets traveling along active connections
    const edgePairCount = activeEdges.length >> 1;
    for (let p = 0; p < packetCount; p++) {
      const pkt = packets[p];

      if (!isPaused) {
        pkt.t += clampedDelta * pkt.speed * (0.4 + 0.6 * damp);
        if (pkt.t >= 1) {
          pkt.t = 0;
          if (edgePairCount > 0) {
            const pairIdx = Math.floor(((p * 17 + Math.floor(t * 10)) % edgePairCount)) * 2;
            pkt.a = activeEdges[pairIdx];
            pkt.b = activeEdges[pairIdx + 1];
          }
        }
      }

      const ia = pkt.a * 3;
      const ib = pkt.b * 3;
      scratch.vecA.set(nodePositions[ia], nodePositions[ia + 1], nodePositions[ia + 2]);
      scratch.vecB.set(nodePositions[ib], nodePositions[ib + 1], nodePositions[ib + 2]);

      const distSq = scratch.vecA.distanceToSquared(scratch.vecB);
      if (distSq > maxDistSq * 1.4 || distSq < 0.01) {
        // Hide packet smoothly if endpoints drifted apart
        scratch.dummy.scale.setScalar(0.0001);
        scratch.dummy.updateMatrix();
        packetMeshRef.current?.setMatrixAt(p, scratch.dummy.matrix);
        continue;
      }

      // Smooth ease along edge + fade at endpoints
      const edgeFade = Math.sin(pkt.t * Math.PI);
      scratch.dummy.position.lerpVectors(scratch.vecA, scratch.vecB, pkt.t);
      scratch.dummy.lookAt(scratch.vecB);
      scratch.dummy.scale.set(
        0.85 * edgeFade,
        0.85 * edgeFade,
        (1.0 + state.scanIntensity * 0.45) * edgeFade
      );
      scratch.dummy.updateMatrix();
      packetMeshRef.current?.setMatrixAt(p, scratch.dummy.matrix);
    }

    if (packetMeshRef.current) {
      packetMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootGroupRef}>
      {/* Central Wireframe Architectural Polyhedra */}
      <Float
        speed={isPaused ? 0 : 0.75}
        rotationIntensity={isPaused ? 0 : 0.06}
        floatIntensity={isPaused ? 0 : 0.22}
      >
        <lineSegments ref={outerWireRef} geometry={wireGeoms.outerIco}>
          <lineBasicMaterial color="#71717a" transparent opacity={0.18} depthWrite={false} />
        </lineSegments>

        <lineSegments ref={innerWireRef} geometry={wireGeoms.innerOct}>
          <lineBasicMaterial color="#d4d4d8" transparent opacity={0.22} depthWrite={false} />
        </lineSegments>
      </Float>

      {/* Expandable Wireframe Security Layers (intensified in Skills & Research) */}
      <group ref={extraLayerRef}>
        <lineSegments geometry={wireGeoms.extraBox}>
          <lineBasicMaterial
            ref={extraLayerMatRef}
            color="#a1a1aa"
            transparent
            opacity={0.08}
            depthWrite={false}
          />
        </lineSegments>
        <lineSegments geometry={wireGeoms.extraPlane} position={[0, -1.5, 0]}>
          <lineBasicMaterial
            ref={extraLayerMat2Ref}
            color="#e4e4e7"
            transparent
            opacity={0.06}
            depthWrite={false}
          />
        </lineSegments>
      </group>

      {/* Volumetric GLSL Scanning Ring Plane */}
      <mesh
        ref={scanMeshRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.4, -0.5]}
      >
        <planeGeometry args={[19, 19, 1, 1]} />
        <shaderMaterial
          ref={scanMatRef}
          vertexShader={scanFieldVertexShader}
          fragmentShader={scanFieldFragmentShader}
          uniforms={scanUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Dynamic Interconnected Edges */}
      <lineSegments>
        <bufferGeometry ref={lineGeomRef}>
          <bufferAttribute
            attach="attributes-position"
            count={maxConnections * 2}
            array={linePositions}
            itemSize={3}
            usage={THREE.DynamicDrawUsage}
          />
          <bufferAttribute
            attach="attributes-color"
            count={maxConnections * 2}
            array={lineColors}
            itemSize={3}
            usage={THREE.DynamicDrawUsage}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.75}
          depthWrite={false}
        />
      </lineSegments>

      {/* Instanced Metallic Node Housings */}
      <instancedMesh ref={nodeShellMeshRef} args={[undefined, undefined, nodeCount]}>
        <octahedronGeometry args={[0.095, 0]} />
        <meshStandardMaterial
          color="#a1a1aa"
          metalness={0.85}
          roughness={0.22}
        />
      </instancedMesh>

      {/* Instanced Crisp White Node Cores */}
      <instancedMesh ref={nodeCoreMeshRef} args={[undefined, undefined, nodeCount]}>
        <icosahedronGeometry args={[0.042, 0]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </instancedMesh>

      {/* Instanced Animated White Data Packets */}
      <instancedMesh ref={packetMeshRef} args={[undefined, undefined, packetCount]}>
        <boxGeometry args={[0.032, 0.032, 0.22]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </instancedMesh>

      {/* Depth-Based Monochrome Dust Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particleAttrs.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aSize"
            count={particleCount}
            array={particleAttrs.sizes}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-aAlpha"
            count={particleCount}
            array={particleAttrs.alphas}
            itemSize={1}
          />
        </bufferGeometry>
        <shaderMaterial
          ref={particleMatRef}
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
        />
      </points>
    </group>
  );
}

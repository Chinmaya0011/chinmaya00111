"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  createCoastlineGeometry,
  createMonochromeEarthTexture,
} from "./earthGeoData";
import { PORTFOLIO_THEMES } from "../ThemeContext";

const earthVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vUv = uv;
    vLocalPos = position;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const earthFragmentShader = /* glsl */ `
  uniform sampler2D uEarthTex;
  uniform float uTime;
  uniform float uScanIntensity;
  uniform float uLayerExpansion;
  uniform vec3 uLightDir;
  uniform vec3 uOceanColor;
  uniform vec3 uLandColor;
  uniform vec3 uCoastColor;
  uniform vec3 uGridColor;
  uniform vec3 uScanColor;
  uniform vec3 uRimColor;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vec3 texSample = texture2D(uEarthTex, vUv).rgb;
    float landMask = smoothstep(0.03, 0.14, texSample.r);
    float coastEdge = smoothstep(0.28, 0.56, texSample.r);

    // Subtle procedural lat/lon graticule grid
    float lonLines = abs(fract(vUv.x * 24.0) - 0.5);
    float latLines = abs(fract(vUv.y * 12.0) - 0.5);
    float lonGrid = 1.0 - smoothstep(0.0, 0.02, lonLines);
    float latGrid = 1.0 - smoothstep(0.0, 0.02, latLines);
    float grid = max(lonGrid, latGrid) * (0.09 + uLayerExpansion * 0.10);

    // Directional cinematic shading (clear front visibility + sculptural depth)
    vec3 n = normalize(vNormalWorld);
    vec3 v = normalize(vViewDir);
    float diff = clamp(dot(n, normalize(uLightDir)) * 0.5 + 0.5, 0.0, 1.0);
    float shade = mix(0.36, 1.0, pow(diff, 1.25));

    // Atmospheric Fresnel rim light on sphere edge
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.1);

    // Sweeping meridian radar scan beam across globe longitude
    float scanLon = fract(uTime * 0.055);
    float lonDist = min(abs(vUv.x - scanLon), 1.0 - abs(vUv.x - scanLon));
    float scanBeam = smoothstep(0.045, 0.0, lonDist) * (0.18 + uScanIntensity * 0.45);
    float scanTrailing = smoothstep(0.14, 0.0, mod(scanLon - vUv.x + 1.0, 1.0)) * 0.08 * uScanIntensity;

    vec3 landColor = uLandColor + vec3(texSample.r * 0.18);
    vec3 base = mix(uOceanColor, landColor, landMask) * shade;

    float coastGlow = coastEdge * (0.46 + scanBeam * 0.8);
    float rimLight = fresnel * (0.42 + uScanIntensity * 0.12);

    vec3 finalColor = base
      + uCoastColor * coastGlow
      + uGridColor * grid
      + uScanColor * (scanBeam * 0.35 + scanTrailing)
      + uRimColor * rimLight;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

const atmosphereVertexShader = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const atmosphereFragmentShader = /* glsl */ `
  uniform float uScanIntensity;
  uniform vec3 uAtmosColor;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    float viewDot = dot(normalize(vNormalWorld), normalize(vViewDir));
    float intensity = pow(clamp(0.62 - viewDot, 0.0, 1.0), 3.5);
    float alpha = intensity * (0.28 + uScanIntensity * 0.12);
    gl_FragColor = vec4(uAtmosColor, alpha);
  }
`;

export default function EarthGlobe({
  radius = 4.0,
  scrollStateRef,
  palette = PORTFOLIO_THEMES[0].palette3d,
  isMobile = false,
  isPaused = false,
  children,
}) {
  const globeGroupRef = useRef(null);
  const earthMatRef = useRef(null);
  const atmosMatRef = useRef(null);
  const cageMatRef = useRef(null);
  const timeRef = useRef(0);

  const earthTexture = useMemo(() => {
    const w = isMobile ? 512 : 1024;
    const h = isMobile ? 256 : 512;
    return createMonochromeEarthTexture(w, h);
  }, [isMobile]);

  const coastlineGeom = useMemo(() => createCoastlineGeometry(radius + 0.016), [radius]);

  const cageGeom = useMemo(() => {
    const sphere = new THREE.SphereGeometry(radius + 0.032, isMobile ? 24 : 32, isMobile ? 12 : 16);
    const edges = new THREE.WireframeGeometry(sphere);
    sphere.dispose();
    return edges;
  }, [radius, isMobile]);

  useEffect(() => {
    return () => {
      earthTexture.dispose();
      coastlineGeom.dispose();
      cageGeom.dispose();
    };
  }, [earthTexture, coastlineGeom, cageGeom]);

  const earthUniforms = useMemo(
    () => ({
      uEarthTex: { value: earthTexture },
      uTime: { value: 0 },
      uScanIntensity: { value: 0.25 },
      uLayerExpansion: { value: 0.15 },
      uLightDir: { value: new THREE.Vector3(6, 5, 7).normalize() },
      uOceanColor: { value: new THREE.Color(...palette.ocean) },
      uLandColor: { value: new THREE.Color(...palette.land) },
      uCoastColor: { value: new THREE.Color(...palette.coast) },
      uGridColor: { value: new THREE.Color(...palette.grid) },
      uScanColor: { value: new THREE.Color(...palette.scan) },
      uRimColor: { value: new THREE.Color(...palette.rim) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [earthTexture]
  );

  const atmosUniforms = useMemo(
    () => ({
      uScanIntensity: { value: 0.25 },
      uAtmosColor: { value: new THREE.Color(...palette.rim) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (earthMatRef.current) {
      const u = earthMatRef.current.uniforms;
      u.uOceanColor.value.setRGB(...palette.ocean);
      u.uLandColor.value.setRGB(...palette.land);
      u.uCoastColor.value.setRGB(...palette.coast);
      u.uGridColor.value.setRGB(...palette.grid);
      u.uScanColor.value.setRGB(...palette.scan);
      u.uRimColor.value.setRGB(...palette.rim);
    }
    if (atmosMatRef.current) {
      atmosMatRef.current.uniforms.uAtmosColor.value.setRGB(...palette.rim);
    }
  }, [palette]);

  useFrame((_, delta) => {
    const state = scrollStateRef.current;
    const clampedDelta = Math.min(delta, 0.05);
    const damp = isPaused ? 0 : state.motionDamp;

    if (!isPaused) {
      timeRef.current += clampedDelta * (0.4 + 0.6 * damp);
      if (globeGroupRef.current) {
        globeGroupRef.current.rotation.y += clampedDelta * 0.042 * (0.35 + 0.65 * damp);
      }
    }

    if (earthMatRef.current) {
      earthMatRef.current.uniforms.uTime.value = timeRef.current;
      earthMatRef.current.uniforms.uScanIntensity.value = state.scanIntensity;
      earthMatRef.current.uniforms.uLayerExpansion.value = state.layerExpansion;
    }

    if (atmosMatRef.current) {
      atmosMatRef.current.uniforms.uScanIntensity.value = state.scanIntensity;
    }

    if (cageMatRef.current) {
      cageMatRef.current.opacity = 0.035 + state.layerExpansion * 0.085;
    }
  });

  const segments = isMobile ? 44 : 64;

  return (
    <group ref={globeGroupRef} rotation={[0.24, Math.PI - 0.18, 0.05]}>
      {/* Main Monochrome Digital Earth Sphere */}
      <mesh>
        <sphereGeometry args={[radius, segments, segments]} />
        <shaderMaterial
          ref={earthMatRef}
          vertexShader={earthVertexShader}
          fragmentShader={earthFragmentShader}
          uniforms={earthUniforms}
        />
      </mesh>

      {/* Crisp Illuminated Geographical Boundaries */}
      <lineSegments geometry={coastlineGeom}>
        <lineBasicMaterial
          color={palette.coastHex}
          transparent
          opacity={0.58}
          depthWrite={false}
        />
      </lineSegments>

      {/* Subtle Graticule Wireframe Shell */}
      <lineSegments geometry={cageGeom}>
        <lineBasicMaterial
          ref={cageMatRef}
          color={palette.mutedHex}
          transparent
          opacity={0.05}
          depthWrite={false}
        />
      </lineSegments>

      {/* Atmospheric White Fresnel Halo */}
      <mesh scale={1.11}>
        <sphereGeometry args={[radius, isMobile ? 32 : 48, isMobile ? 32 : 48]} />
        <shaderMaterial
          ref={atmosMatRef}
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          uniforms={atmosUniforms}
          transparent
          depthWrite={false}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Surface-anchored Hubs, Attack Arcs & Surface Scanning Waves rotate with Earth */}
      {children}
    </group>
  );
}

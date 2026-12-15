"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SUN_POSITION } from "./medusaLights";
import GodRays from "./GodRays";

const skyVert = /* glsl */ `
varying vec3 vDir;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vDir = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const skyFrag = /* glsl */ `
uniform float uTime;
varying vec3 vDir;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.07;
    a *= 0.55;
  }
  return v;
}

float caustic(vec2 uv, float t) {
  mat2 m = mat2(0.8, -0.6, 0.6, 0.8);
  vec2 p = uv;
  float w = 0.0;
  for (int i = 0; i < 3; i++) {
    p = m * p + vec2(t * 0.07, t * -0.045);
    vec2 g = 0.5 - fract(p);
    w += 1.0 / (0.18 + length(g));
  }
  return pow(clamp(0.018 * w, 0.0, 1.0), 5.0);
}

void main() {
  vec3 dir = normalize(vDir);
  float y = dir.y * 0.5 + 0.5;
  vec3 colorTop = vec3(0.10, 0.40, 0.90);
  vec3 colorDeep = vec3(0.0, 0.01, 0.03);

  vec2 nUv = dir.xz * 2.6 + vec2(0.0, uTime * 0.03);
  float n = fbm(nUv);
  vec3 col = mix(colorDeep, colorTop * (0.22 + n * 0.85), pow(y, 1.35));

  float caus = caustic(dir.xz * 5.5 + dir.y * 1.2, uTime);
  float up = max(dir.y, 0.0);
  col += vec3(0.45, 0.72, 1.0) * caus * up * 0.28;
  col += vec3(1.0, 0.62, 0.28) * caus * up * 0.42;

  float shaft = pow(up, 4.0) * (0.35 + 0.65 * n);
  col += vec3(1.0, 0.72, 0.38) * shaft * 0.55;
  col += vec3(1.0, 0.78, 0.42) * pow(up, 1.6) * 0.22;

  float horizon = exp(-abs(dir.y) * 3.2) * smoothstep(-0.15, 0.45, dir.y);
  col += vec3(1.0, 0.68, 0.3) * horizon * n * 0.16;

  float dither = (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  col += dither;

  gl_FragColor = vec4(col, 1.0);
}
`;

function SkyDome() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame(({ clock }) => {
    if (mat.current) mat.current.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <mesh renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[40, 48, 32]} />
      <shaderMaterial
        ref={mat}
        vertexShader={skyVert}
        fragmentShader={skyFrag}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
        fog={false}
      />
    </mesh>
  );
}

const PLANKTON = 700;

const planktonVert = /* glsl */ `
uniform float uTime;
attribute float aPhase;
varying float vAlpha;

void main() {
  vec3 p = position;
  p.x += sin(uTime * 0.22 + aPhase) * 1.4;
  p.y = mod(p.y + uTime * 0.32 + 14.0, 28.0) - 14.0;
  p.z += cos(uTime * 0.17 + aPhase * 1.3) * 0.9;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = 2.4 * (180.0 / -mv.z);
  vAlpha = 0.5;
}
`;

const planktonFrag = /* glsl */ `
varying float vAlpha;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.12, d) * vAlpha;
  gl_FragColor = vec4(vec3(0.82, 0.92, 1.0) * a, a);
}
`;

function Plankton() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => {
    const positions = new Float32Array(PLANKTON * 3);
    const phases = new Float32Array(PLANKTON);
    for (let i = 0; i < PLANKTON; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 36;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 24 - 2;
      phases[i] = Math.random() * Math.PI * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return geo;
  }, []);

  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame(({ clock }) => {
    if (mat.current) mat.current.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={mat}
        vertexShader={planktonVert}
        fragmentShader={planktonFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function WaterVolume() {
  return (
    <>
      <SkyDome />
      <GodRays />
      <Plankton />
      <hemisphereLight args={["#ffe6c4", "#16386e", 0.85]} />
      <directionalLight
        position={[SUN_POSITION.x, SUN_POSITION.y, SUN_POSITION.z]}
        intensity={2.6}
        color="#ffd4a0"
      />
      <pointLight
        position={[SUN_POSITION.x * 0.35, 16, SUN_POSITION.z * 0.35]}
        color="#ffb060"
        intensity={6}
        distance={36}
        decay={2}
      />
      <ambientLight intensity={0.08} color="#1a3358" />
    </>
  );
}

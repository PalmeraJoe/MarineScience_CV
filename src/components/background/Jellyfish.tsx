"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { noise3 } from "./medusaMath";
import { FILL_COLOR, LIGHT_DIR, SUN_COLOR } from "./medusaLights";

const TENTACLES = 56;
const T_SEGS = 24;
const ARMS = 4;
const A_SEGS = 28;
const WRAP_TOP = 11;
const WRAP_DEPTH = 22;

const glslNoise = /* glsl */ `
float hash31(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
}

float noise3s(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash31(i);
  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
  float nx00 = mix(n000, n100, f.x);
  float nx10 = mix(n010, n110, f.x);
  float nx01 = mix(n001, n101, f.x);
  float nx11 = mix(n011, n111, f.x);
  return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
}
`;

const glslBellPos = /* glsl */ `
vec3 bellPos(float phase, float zenith, float azimuth) {
  float modifiedZenith = zenith * 0.9;
  float modifiedPhase = phase - modifiedZenith * modifiedZenith * 0.95 + 1.57079632679;
  float riffles = mix(1.0, sin(azimuth * 16.0 + 1.57079632679) * 0.055 + 1.0, smoothstep(0.22, 1.0, zenith));
  float lobes = 1.0 + sin(azimuth * 8.0) * 0.07 * zenith;
  float xr = (sin(modifiedPhase) * 0.3 + 1.3) * riffles * lobes;
  float polar = (sin(modifiedPhase + 3.0) * 0.15 + 0.5) * modifiedZenith * 3.14159265;
  float radial = sin(polar) * xr;
  vec3 pos = vec3(sin(azimuth) * radial, cos(polar) * 0.78, cos(azimuth) * radial);
  float wrinkle = noise3s(vec3(sin(azimuth) * 7.5, zenith * 11.0, cos(azimuth) * 7.5));
  float wrinkle2 = noise3s(vec3(sin(azimuth) * 16.0, zenith * 22.0, cos(azimuth) * 16.0));
  float ridges = sin(azimuth * 28.0 + zenith * 14.0) * sin(zenith * 24.0);
  float pleats = sin(azimuth * 8.0 + wrinkle * 1.2) * sin(zenith * 16.0);
  float lappet = sin(azimuth * 8.0) * 0.035 * smoothstep(0.62, 1.0, zenith);
  float rimAmt = pow(clamp(zenith, 0.0, 1.0), 1.15);
  float bump = (wrinkle * 0.055 + wrinkle2 * 0.028 + ridges * 0.028 + pleats * 0.022) * rimAmt;
  pos += normalize(pos + vec3(0.0, 0.002, 0.0)) * bump;
  pos.xz *= 1.0 + lappet;
  float lip = smoothstep(0.72, 1.0, zenith);
  pos.y -= lip * lip * 0.08;
  float tuck = 1.0 - lip * 0.05;
  pos.x *= tuck;
  pos.z *= tuck;
  return pos;
}
`;

const bellVert = /* glsl */ `
uniform float uPhase;
varying vec3 vNormal;
varying vec3 vView;
varying float vZenith;
varying float vAzimuth;
varying vec3 vLocal;

${glslNoise}
${glslBellPos}

void main() {
  float zenith = 1.0 - uv.y;
  float azimuth = uv.x * 6.28318530718;
  vZenith = zenith;
  vAzimuth = azimuth;
  vec3 pos = bellPos(uPhase, zenith, azimuth);
  vLocal = pos;
  vec3 dZen = bellPos(uPhase, zenith + 0.015, azimuth) - pos;
  vec3 dAzi = bellPos(uPhase, zenith, azimuth + 0.02) - pos;
  vec3 nrm = normalize(cross(dAzi, dZen));
  vec4 world = modelMatrix * vec4(pos, 1.0);
  vNormal = normalize(mat3(modelMatrix) * nrm);
  vView = cameraPosition - world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const bellFrag = /* glsl */ `
uniform float uPhase;
uniform vec3 uLightDir;
uniform vec3 uSunColor;
uniform vec3 uFillColor;
varying vec3 vNormal;
varying vec3 vView;
varying float vZenith;
varying float vAzimuth;
varying vec3 vLocal;

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise2s(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;

  float grain = noise2s(vec2(vAzimuth * 11.0, vZenith * 16.0));
  float pores = noise2s(vec2(vAzimuth * 28.0, vZenith * 36.0));
  float veins = abs(sin(vAzimuth * 16.0 + vZenith * 5.0 + grain * 1.8));
  float bump = (grain - 0.5) * 0.7 + (pores - 0.5) * 0.4;
  n = normalize(n + vec3(dFdx(bump), dFdy(bump) * 1.4, 0.0) * mix(0.6, 2.2, vZenith));

  vec3 v = normalize(vView);
  vec3 l = normalize(uLightDir);
  float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.4);
  float ndl = max(dot(n, l), 0.0);
  float wrap = clamp(dot(n, l) * 0.55 + 0.45, 0.0, 1.0);

  vec3 cream = vec3(0.96, 0.98, 1.0);
  vec3 pale = vec3(1.0, 0.9, 0.78);
  vec3 orange = vec3(1.0, 0.42, 0.09);
  vec3 deepOrange = vec3(0.72, 0.16, 0.04);

  float canals = pow(abs(sin(vAzimuth * 8.0)), 3.2) * smoothstep(0.18, 0.9, vZenith);
  float apex = 1.0 - vZenith;
  float inside = float(!gl_FrontFacing);

  float horseshoe = pow(abs(sin(vAzimuth * 2.0)), 7.5);
  float gonadRing = exp(-pow((vZenith - 0.4) * 7.2, 2.0));
  float gonad = horseshoe * gonadRing;

  vec3 outer = mix(cream, pale, pow(vZenith, 1.45) * 0.32);
  outer *= 0.94 + wrap * 0.16 + grain * 0.04;
  outer += uSunColor * pow(ndl, 1.4) * 0.48;
  outer += cream * fresnel * 0.62;
  float irid = pow(fresnel, 2.8) * (0.45 + 0.55 * sin(vAzimuth * 3.0 + vZenith * 9.0));
  outer += vec3(0.4, 0.78, 1.0) * irid * 0.2;
  outer += vec3(1.0, 0.55, 0.22) * irid * 0.08;
  outer = mix(outer, mix(orange, deepOrange, 0.35), gonad * 0.38);

  vec3 inner = mix(orange, deepOrange, apex * 0.72);
  inner *= 0.62 + wrap * 0.28 + pores * 0.1;
  inner += orange * canals * 0.5;
  inner += deepOrange * veins * 0.14;
  inner += orange * fresnel * 0.2;
  inner = mix(inner, deepOrange, gonad * 0.7);

  vec3 col = mix(outer, inner, inside);
  col = mix(col, mix(pale, orange, inside), canals * mix(0.1, 0.4, inside));
  col += orange * (1.0 - wrap) * mix(0.03, 0.14, inside);

  float alpha = mix(0.12, 0.36, fresnel);
  alpha += apex * (1.0 - inside) * 0.05;
  alpha += inside * (0.32 + apex * 0.2);
  alpha += gonad * mix(0.12, 0.28, inside);
  alpha += grain * 0.03;
  gl_FragColor = vec4(col, clamp(alpha, 0.12, 0.9));
}
`;

const strandVert = /* glsl */ `
uniform float uTime;
uniform float uPhase;
uniform float uSeed;
uniform float uLength;
uniform float uAttachZenith;
attribute float aAzimuth;
varying float vAlong;

${glslNoise}
${glslBellPos}

void main() {
  vAlong = uv.y;
  float t = uv.y;
  float side = uv.x * 2.0 - 1.0;
  float az = aAzimuth + side * mix(0.011, 0.004, t);

  vec3 rim = bellPos(uPhase, uAttachZenith, az);
  float len = uLength * (0.72 + fract(sin(aAzimuth * 17.13 + uSeed) * 43758.5453) * 0.38);

  vec3 pos = rim;
  pos.y -= t * len;

  float wave = t * t * t;
  float openR = max(length(vec2(rim.x, rim.z)), 0.15);
  pos.x += sin(uTime * 1.45 + t * 8.5 + uSeed + aAzimuth) * wave * 0.1 * openR;
  pos.z += cos(uTime * 0.9 + uSeed * 1.7 + t * 5.0) * wave * 0.08 * openR;
  pos.y += sin(uPhase * 0.65 - t * 1.8) * wave * 0.06;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const tentacleFrag = /* glsl */ `
uniform vec3 uSunColor;
varying float vAlong;
void main() {
  vec3 cream = vec3(1.0, 0.94, 0.86);
  vec3 orange = vec3(1.0, 0.42, 0.1);
  vec3 deep = vec3(0.86, 0.16, 0.04);
  vec3 col = mix(cream, orange, smoothstep(0.02, 0.55, vAlong));
  col = mix(col, deep, smoothstep(0.48, 1.0, vAlong));
  col += uSunColor * (1.0 - vAlong) * 0.1;
  float alpha = mix(0.86, 0.16, vAlong);
  gl_FragColor = vec4(col, alpha);
}
`;

const armVert = /* glsl */ `
uniform float uTime;
uniform float uPhase;
uniform float uSeed;
uniform float uLength;
attribute float aAzimuth;
varying float vAlong;

${glslNoise}
${glslBellPos}

void main() {
  vAlong = uv.y;
  float t = uv.y;
  float side = uv.x * 2.0 - 1.0;
  vec3 apex = bellPos(uPhase, 0.0, 0.0);
  vec3 mouth = vec3(sin(aAzimuth) * 0.09, apex.y - 0.4, cos(aAzimuth) * 0.09);
  vec3 hang = normalize(vec3(sin(aAzimuth) * 0.48, -1.0, cos(aAzimuth) * 0.48));
  float len = uLength * (0.88 + 0.14 * sin(aAzimuth * 2.0 + uSeed));
  vec3 pos = mouth + hang * t * len;
  float wave = t * t;
  float frill = sin(t * 28.0 + uTime * 1.4 + aAzimuth * 4.0) * wave * 0.07;
  pos.x += sin(uTime * 1.15 + t * 6.2 + uSeed) * wave * 0.2 + frill * cos(aAzimuth);
  pos.z += cos(uTime * 0.82 + t * 4.4 + uSeed * 1.3) * wave * 0.18 + frill * sin(aAzimuth);
  pos += hang * sin(uPhase * 0.65 - t * 1.8) * wave * 0.08;
  vec3 tangent = normalize(vec3(cos(aAzimuth), 0.0, -sin(aAzimuth)));
  pos += tangent * side * mix(0.11, 0.02, t) * (1.0 + 0.35 * sin(t * 18.0 + uTime));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const armFrag = /* glsl */ `
uniform vec3 uSunColor;
varying float vAlong;
void main() {
  vec3 cream = vec3(1.0, 0.82, 0.62);
  vec3 orange = vec3(1.0, 0.4, 0.08);
  vec3 deep = vec3(0.9, 0.16, 0.04);
  vec3 col = mix(cream, orange, smoothstep(0.0, 0.55, vAlong));
  col = mix(col, deep, smoothstep(0.4, 1.0, vAlong) * 0.9);
  col += uSunColor * (1.0 - vAlong) * 0.12;
  gl_FragColor = vec4(col, mix(0.55, 0.18, vAlong));
}
`;

function makeLocalRibbons(
  count: number,
  segs: number,
  radius: number,
  length: number,
  width0: number,
  y0: number,
  azimuthOffset = 0
) {
  const positions = new Float32Array(count * segs * 2 * 3);
  const uvs = new Float32Array(count * segs * 2 * 2);
  const azimuths = new Float32Array(count * segs * 2);
  const index: number[] = [];

  for (let c = 0; c < count; c++) {
    const az = (c / count) * Math.PI * 2 + azimuthOffset;
    const cx = Math.sin(az) * radius;
    const cz = Math.cos(az) * radius;
    const sx = Math.cos(az);
    const sz = -Math.sin(az);

    for (let s = 0; s < segs; s++) {
      const t = s / (segs - 1);
      const x = cx * (1 - t * 0.12);
      const y = y0 - t * length;
      const z = cz * (1 - t * 0.12);
      const w = width0 * Math.pow(1 - t, 0.45);
      const v = (c * segs + s) * 2;
      positions[v * 3] = x - sx * w;
      positions[v * 3 + 1] = y;
      positions[v * 3 + 2] = z - sz * w;
      positions[(v + 1) * 3] = x + sx * w;
      positions[(v + 1) * 3 + 1] = y;
      positions[(v + 1) * 3 + 2] = z + sz * w;
      uvs[v * 2] = 0;
      uvs[v * 2 + 1] = t;
      uvs[(v + 1) * 2] = 1;
      uvs[(v + 1) * 2 + 1] = t;
      azimuths[v] = az;
      azimuths[v + 1] = az;
      if (s < segs - 1) {
        index.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.setAttribute("aAzimuth", new THREE.BufferAttribute(azimuths, 1));
  geo.setIndex(index);
  geo.computeVertexNormals();
  return geo;
}

export type JellyfishProps = {
  origin?: [number, number, number];
  scale?: number;
  phase?: number;
  speed?: number;
  radius?: number;
  theta0?: number;
};

export default function Jellyfish({
  origin = [0, 0, 0],
  scale = 1,
  phase = 0,
  speed = 1,
  radius = 6.4,
  theta0 = 0,
}: JellyfishProps) {
  const group = useRef<THREE.Group>(null);
  const bellMat = useRef<THREE.ShaderMaterial>(null);
  const tentMat = useRef<THREE.ShaderMaterial>(null);
  const armMat = useRef<THREE.ShaderMaterial>(null);
  const sim = useRef({
    time: phase * 2.4,
    seed: 10 + phase * 17.3,
    theta: theta0,
    y: origin[1],
  });

  const pulse = useMemo(
    () => ({
      uPhase: { value: 0 },
      uTime: { value: 0 },
    }),
    []
  );

  const bellUniforms = useMemo(
    () => ({
      uPhase: pulse.uPhase,
      uLightDir: { value: LIGHT_DIR.clone() },
      uSunColor: { value: SUN_COLOR.clone() },
      uFillColor: { value: FILL_COLOR.clone() },
    }),
    [pulse]
  );

  const tentUniforms = useMemo(
    () => ({
      uTime: pulse.uTime,
      uPhase: pulse.uPhase,
      uSeed: { value: phase },
      uSunColor: { value: SUN_COLOR.clone() },
      uLength: { value: 1.85 },
      uAttachZenith: { value: 1.0 },
    }),
    [phase, pulse]
  );
  const armUniforms = useMemo(
    () => ({
      uTime: pulse.uTime,
      uPhase: pulse.uPhase,
      uSeed: { value: phase + 1.7 },
      uSunColor: { value: SUN_COLOR.clone() },
      uLength: { value: 2.05 },
    }),
    [phase, pulse]
  );

  const tentGeo = useMemo(
    () => makeLocalRibbons(TENTACLES, T_SEGS, 0.92, 1.85, 0.007, -0.08),
    []
  );
  const armGeo = useMemo(
    () => makeLocalRibbons(ARMS, A_SEGS, 0.12, 2.05, 0.1, -0.12, 0.4),
    []
  );

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;

    const dt = Math.min(delta, 0.05);
    sim.current.time +=
      dt * (1 + noise3(sim.current.seed, 4.2, sim.current.time * 0.1) * 0.1) * speed;
    const phaseValue = ((sim.current.time * 0.2) % 1) * Math.PI * 2;
    pulse.uPhase.value = phaseValue;
    pulse.uTime.value = sim.current.time;
    if (bellMat.current) bellMat.current.uniforms.uPhase.value = phaseValue;
    if (tentMat.current) {
      tentMat.current.uniforms.uPhase.value = phaseValue;
      tentMat.current.uniforms.uTime.value = sim.current.time;
    }
    if (armMat.current) {
      armMat.current.uniforms.uPhase.value = phaseValue;
      armMat.current.uniforms.uTime.value = sim.current.time;
    }

    const swim = 1 + Math.sin(phaseValue + 4.4) * 0.22;
    sim.current.theta += dt * 0.1 * speed * swim;
    sim.current.y += (0.38 + Math.sin(phaseValue + 4.4) * 0.12) * dt * speed;
    if (sim.current.y > WRAP_TOP) sim.current.y -= WRAP_DEPTH;
    else if (sim.current.y < WRAP_TOP - WRAP_DEPTH) sim.current.y += WRAP_DEPTH;

    const tNoise = sim.current.time * 0.1;
    g.position.set(
      Math.cos(sim.current.theta) * radius,
      sim.current.y,
      Math.sin(sim.current.theta) * radius
    );
    g.rotation.set(
      noise3(sim.current.seed, 13.37, tNoise) * Math.PI * 0.08 - 0.16,
      sim.current.theta + Math.PI * 0.5,
      noise3(sim.current.seed, 11.37, tNoise) * Math.PI * 0.08,
      "XZY"
    );
  });

  return (
    <group ref={group} scale={scale}>
      <mesh renderOrder={2}>
        <sphereGeometry args={[1, 96, 52, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        <shaderMaterial
          ref={bellMat}
          vertexShader={bellVert}
          fragmentShader={bellFrag}
          uniforms={bellUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh rotation={[Math.PI, 0, 0]} position={[0, 0.62, 0]} renderOrder={1}>
        <sphereGeometry args={[0.28, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.7]} />
        <meshBasicMaterial
          color="#ff4a18"
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh geometry={tentGeo} renderOrder={3} frustumCulled={false}>
        <shaderMaterial
          ref={tentMat}
          vertexShader={strandVert}
          fragmentShader={tentacleFrag}
          uniforms={tentUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh geometry={armGeo} renderOrder={1} frustumCulled={false}>
        <shaderMaterial
          ref={armMat}
          vertexShader={armVert}
          fragmentShader={armFrag}
          uniforms={armUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

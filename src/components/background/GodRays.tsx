"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LIGHT_DIR } from "./medusaLights";

const rayVert = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const rayFrag = /* glsl */ `
uniform float uTime;
uniform vec3 uLightDir;
uniform float uGain;
varying vec3 vWorld;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec3 light = normalize(uLightDir);
  vec3 across = normalize(cross(light, vec3(0.02, 0.0, 1.0)));
  float u = dot(vWorld, across);
  float along = dot(vWorld, -light);

  float shafts = 0.0;
  shafts += pow(0.5 + 0.5 * sin(u * 0.42 + 0.15), 8.0);
  shafts += pow(0.5 + 0.5 * sin(u * 0.23 + 1.9), 11.0) * 0.8;
  shafts += pow(0.5 + 0.5 * sin(u * 0.71 + uTime * 0.12), 14.0) * 0.5;
  shafts += pow(0.5 + 0.5 * sin(u * 1.05 - uTime * 0.08 + along * 0.04), 18.0) * 0.28;

  float fromSurface = clamp((16.0 - vWorld.y) / 30.0, 0.0, 1.0);
  float fall = exp(-fromSurface * 2.1) * smoothstep(1.05, 0.12, fromSurface);
  fall *= step(vWorld.y, 16.5);

  float caust = 0.55 + 0.45 * sin(vWorld.x * 0.35 + vWorld.y * 0.9 - uTime * 0.55);
  caust *= 0.7 + 0.3 * sin(vWorld.z * 0.25 + uTime * 0.2);

  float dither = (hash(gl_FragCoord.xy) - 0.5) * 0.04;
  float intensity = shafts * fall * caust * uGain + dither;

  vec3 gold = vec3(1.0, 0.74, 0.34);
  vec3 hot = vec3(1.0, 0.88, 0.62);
  vec3 col = mix(gold, hot, clamp(shafts, 0.0, 1.0));
  gl_FragColor = vec4(col * max(intensity, 0.0), 1.0);
}
`;

const CURTAINS = [
  { z: 11.5, gain: 0.22 },
  { z: 4.0, gain: 0.16 },
  { z: -3.5, gain: 0.1 },
];

export default function GodRays() {
  const mats = useRef<THREE.ShaderMaterial[]>([]);
  const lightDir = useMemo(() => LIGHT_DIR.clone(), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    mats.current.forEach((m) => {
      if (m) m.uniforms.uTime.value = t;
    });
  });

  return (
    <group>
      {CURTAINS.map((c, i) => (
        <mesh key={c.z} position={[0, 3.5, c.z]} renderOrder={-7} frustumCulled={false}>
          <planeGeometry args={[42, 32, 1, 1]} />
          <shaderMaterial
            ref={(m) => {
              if (m) mats.current[i] = m;
            }}
            vertexShader={rayVert}
            fragmentShader={rayFrag}
            uniforms={{
              uTime: { value: 0 },
              uLightDir: { value: lightDir },
              uGain: { value: c.gain },
            }}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            fog={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

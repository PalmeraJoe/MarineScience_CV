"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMouseRef, useScrollProgressRef } from "@/context/SceneScrollContext";
import { particleIntensity } from "@/lib/sceneScroll";

const COUNT = 1800;

export default function BioluminescentParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const scrollRef = useScrollProgressRef();
  const mouseRef = useMouseRef();

  const { positions, velocities, phases } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);
    const phases = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 4;
      velocities[i * 3] = (Math.random() - 0.5) * 0.008;
      velocities[i * 3 + 1] = Math.random() * 0.012 + 0.004;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.006;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, velocities, phases };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  useFrame(({ clock }) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const attr = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const t = clock.elapsedTime;
    const mouse = mouseRef.current;
    const intensity = particleIntensity(scrollRef.current);

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      arr[i3] += velocities[i3] + mouse.x * 0.002 * intensity;
      arr[i3 + 1] +=
        velocities[i3 + 1] + Math.sin(t * 0.5 + phases[i]) * 0.003;
      arr[i3 + 2] += velocities[i3 + 2] + mouse.y * 0.0015 * intensity;

      if (arr[i3] > 14) arr[i3] = -14;
      if (arr[i3] < -14) arr[i3] = 14;
      if (arr[i3 + 1] > 9) arr[i3 + 1] = -9;
      if (arr[i3 + 1] < -9) arr[i3 + 1] = 9;
    }
    attr.needsUpdate = true;

    const mat = pts.material as THREE.PointsMaterial;
    mat.opacity = 0.35 + intensity * 0.45;
    mat.size = 0.04 + intensity * 0.03;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#4ecdc4"
        size={0.05}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

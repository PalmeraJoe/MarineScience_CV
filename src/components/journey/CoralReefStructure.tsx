"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Branch({
  position,
  rotation,
  scale,
  color,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  color: string;
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.08, 0.14, 0.9, 6]} />
        <meshStandardMaterial color={color} roughness={0.65} />
      </mesh>
      <mesh position={[0.15, 0.85, 0.05]} rotation={[0, 0, 0.5]}>
        <cylinderGeometry args={[0.05, 0.08, 0.55, 5]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      <mesh position={[-0.12, 0.75, -0.08]} rotation={[0.2, 0.3, -0.4]}>
        <cylinderGeometry args={[0.04, 0.07, 0.45, 5]} />
        <meshStandardMaterial color="#2a9d8f" roughness={0.55} />
      </mesh>
    </group>
  );
}

export default function CoralReefStructure({
  opacity = 1,
  pulse = 0,
}: {
  opacity?: number;
  pulse?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const branches = useMemo(
    () =>
      [
        { pos: [-2.2, -1.2, -1] as const, rot: [0, 0.4, 0] as const, s: 1.3, c: "#e76f51" },
        { pos: [-0.8, -1.4, 0.5] as const, rot: [0, -0.2, 0] as const, s: 1.6, c: "#f4a261" },
        { pos: [0.9, -1.3, -0.3] as const, rot: [0, 0.8, 0] as const, s: 1.45, c: "#e9c46a" },
        { pos: [2.4, -1.1, 0.2] as const, rot: [0, -0.5, 0] as const, s: 1.2, c: "#2a9d8f" },
        { pos: [0, -1.5, 1.2] as const, rot: [0.1, 0, 0] as const, s: 1.8, c: "#34c6f4" },
        { pos: [-1.5, -1.35, 1.4] as const, rot: [0, 0.6, 0] as const, s: 1.1, c: "#a78bfa" },
      ] as const,
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.15) * 0.08 + pulse * 0.05;
  });

  if (opacity <= 0.01) return null;

  return (
    <group ref={groupRef} scale={1 + pulse * 0.06}>
      <mesh position={[0, -1.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4.5, 32]} />
        <meshStandardMaterial color="#0c4a6e" roughness={0.9} transparent opacity={0.85 * opacity} />
      </mesh>
      {branches.map((b, i) => (
        <group key={i} visible={opacity > 0.02}>
          <Branch
            position={[b.pos[0], b.pos[1], b.pos[2]]}
            rotation={[b.rot[0], b.rot[1], b.rot[2]]}
            scale={b.s}
            color={b.c}
          />
        </group>
      ))}
    </group>
  );
}

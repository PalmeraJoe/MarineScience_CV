"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ORB_LABELS = ["UVigo", "ULPGC", "IEO-CSIC", "Data Science", "R · Python"];

export default function CVOrbCluster({ opacity = 1 }: { opacity?: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = clock.elapsedTime * 0.12;
  });

  if (opacity <= 0.01) return null;

  return (
    <group ref={groupRef}>
      {ORB_LABELS.map((_, i) => {
        const angle = (i / ORB_LABELS.length) * Math.PI * 2;
        const r = 2.2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, Math.sin(i * 1.3) * 0.4, Math.sin(angle) * r]}
          >
            <sphereGeometry args={[0.28, 16, 16]} />
            <meshStandardMaterial
              color="#34c6f4"
              emissive="#22b8e6"
              emissiveIntensity={0.45 * opacity}
              transparent
              opacity={0.85 * opacity}
            />
          </mesh>
        );
      })}
      <mesh>
        <torusGeometry args={[2.5, 0.04, 8, 64]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0.35 * opacity} />
      </mesh>
    </group>
  );
}

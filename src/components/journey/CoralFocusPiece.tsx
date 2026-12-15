"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Pieza de coral aislada — capítulo TFM2 */
export default function CoralFocusPiece({ opacity = 1 }: { opacity?: number }) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.25;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.12;
  });

  if (opacity <= 0.01) return null;

  return (
    <group ref={ref} scale={2.2 * opacity}>
      <mesh>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial
          color="#ff6b6b"
          emissive="#e76f51"
          emissiveIntensity={0.35 * opacity}
          roughness={0.4}
          flatShading
        />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 6) * Math.PI * 2) * 0.35,
            0.2 + (i % 2) * 0.15,
            Math.sin((i / 6) * Math.PI * 2) * 0.35,
          ]}
        >
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial color="#f4a261" emissive="#e9c46a" emissiveIntensity={0.2} />
        </mesh>
      ))}
      <pointLight intensity={1.2 * opacity} color="#ff8fab" distance={6} />
    </group>
  );
}

"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { getMackerelGeometry } from "@/components/charts/MackerelMarker";

export interface MackerelFish {
  id: number;
  base: THREE.Vector3;
  phase: number;
  speed: number;
}

export default function MackerelSchool({
  opacity = 1,
  onSelectFish,
  highlightId,
}: {
  opacity?: number;
  onSelectFish: (fishId: number) => void;
  highlightId?: number | null;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const geometry = useMemo(() => getMackerelGeometry(), []);

  const fish = useMemo<MackerelFish[]>(() => {
    const list: MackerelFish[] = [];
    for (let i = 0; i < 18; i++) {
      list.push({
        id: i,
        base: new THREE.Vector3(
          (Math.random() - 0.5) * 5,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 3
        ),
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.5,
      });
    }
    return list;
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current || opacity < 0.05) return;
    const t = clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      const f = fish[i];
      if (!f) return;
      child.position.x = f.base.x + Math.sin(t * f.speed + f.phase) * 0.8;
      child.position.y = f.base.y + Math.cos(t * f.speed * 0.7 + f.phase) * 0.35;
      child.position.z = f.base.z + Math.sin(t * 0.3 + f.phase) * 0.5;
      child.rotation.y = Math.atan2(
        Math.cos(t * f.speed + f.phase),
        Math.sin(t * f.speed + f.phase)
      );
    });
  });

  if (opacity <= 0.01) return null;

  return (
    <group ref={groupRef}>
      {fish.map((f) => {
        const selected = highlightId === f.id;
        return (
          <mesh
            key={f.id}
            geometry={geometry}
            scale={selected ? 1.5 : 1.1}
            onClick={(e: ThreeEvent<MouseEvent>) => {
              e.stopPropagation();
              onSelectFish(f.id);
            }}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            <meshStandardMaterial
              color={selected ? "#7dd3fc" : "#94a3b8"}
              emissive={selected ? "#34c6f4" : "#64748b"}
              emissiveIntensity={selected ? 0.9 : 0.35}
              metalness={0.25}
              roughness={0.35}
              transparent
              opacity={opacity}
            />
          </mesh>
        );
      })}
    </group>
  );
}

"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import Jellyfish from "./Jellyfish";
import WaterVolume from "./WaterVolume";

const FLOCK: {
  origin: [number, number, number];
  scale: number;
  phase: number;
  speed: number;
  radius: number;
  theta0: number;
}[] = [
  { origin: [0, 1.2, 0], scale: 1.45, phase: 0.2, speed: 0.92, radius: 6.3, theta0: 0.15 },
  { origin: [0, -1.4, 0], scale: 1.05, phase: 1.4, speed: 1.05, radius: 7.1, theta0: 1.45 },
  { origin: [0, -4.2, 0], scale: 1.12, phase: 2.1, speed: 0.88, radius: 6.6, theta0: 2.7 },
  { origin: [0, 3.4, 0], scale: 0.82, phase: 3.3, speed: 1.12, radius: 7.8, theta0: 4.1 },
  { origin: [0, -7.1, 0], scale: 0.95, phase: 4.0, speed: 0.96, radius: 7.4, theta0: 5.4 },
];

export default function AureliaWorld({
  onFlockReady,
}: {
  onFlockReady?: () => void;
}) {
  const { camera, size } = useThree();
  const scroll = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef(new THREE.Vector3(0, 0, 0));
  const signaled = useRef(false);

  const count = useMemo(
    () => (size.width < 768 ? 3 : 4),
    [size.width]
  );

  useEffect(() => {
    if (signaled.current) return;
    signaled.current = true;
    // Flock is mounted (last jellyfish included) — parent warms a few frames
    onFlockReady?.();
  }, [count, onFlockReady]);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
      scroll.current = window.scrollY / max;
    };
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  useFrame((_, delta) => {
    const p = scroll.current;
    const desiredY = -p * 8.2;
    const desiredX = mouse.current.x * 0.22;
    const desiredZ = 16.5 - p * 0.6;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredX, 2.2, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredY, 2.0, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredZ, 1.6, delta);
    target.current.set(mouse.current.x * 0.08, desiredY * 0.12, 0);
    camera.lookAt(target.current);
  });

  return (
    <>
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#02060e", 12, 38]} />
      <WaterVolume />
      {FLOCK.slice(0, count).map((j, i) => (
        <Jellyfish key={i} {...j} />
      ))}
    </>
  );
}

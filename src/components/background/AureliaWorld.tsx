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
      <BootHiddenFlock count={count} />
    </>
  );
}

const MEDUSA_STAGGER_MS = 1400;
const MEDUSA_RISE_MS = 14000;
const ENTER_FROM_Y = -15.2;

function smootherstep(t: number) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function BootHiddenFlock({ count }: { count: number }) {
  const group = useRef<THREE.Group>(null);
  const revealAt = useRef(0);
  const rises = useRef<{ t0: number; start: number }[]>([]);

  useFrame(() => {
    const node = group.current;
    if (!node) return;
    const html = document.documentElement;
    const booting =
      html.classList.contains("ocean-booting") ||
      Boolean(document.querySelector(".ocean-boot"));
    const reveal = html.classList.contains("ocean-medusas-in");
    const now = performance.now();

    const applyRise = (child: THREE.Object3D, index: number) => {
      let rise = rises.current[index];
      if (!rise) {
        rise = {
          t0: now,
          start: Math.min(0, ENTER_FROM_Y - child.position.y),
        };
        rises.current[index] = rise;
      }
      const t = Math.min(1, (now - rise.t0) / MEDUSA_RISE_MS);
      child.position.y += rise.start * (1 - smootherstep(t));
    };

    if (!booting) {
      revealAt.current = 0;
      node.visible = true;
      node.children.forEach((child, index) => {
        child.visible = true;
        if (rises.current[index]) applyRise(child, index);
      });
      return;
    }

    if (!reveal) {
      revealAt.current = 0;
      rises.current = [];
      node.visible = false;
      return;
    }

    if (!revealAt.current) revealAt.current = now;
    const elapsed = now - revealAt.current;
    const rankOf = FLOCK.slice(0, count)
      .map((jelly, index) => ({ index, y: jelly.origin[1] }))
      .sort((a, b) => b.y - a.y || a.index - b.index)
      .reduce<number[]>((ranks, item, rank) => {
        ranks[item.index] = rank;
        return ranks;
      }, []);
    node.visible = true;
    node.children.forEach((child, index) => {
      const due = elapsed >= (rankOf[index] ?? index) * MEDUSA_STAGGER_MS;
      child.visible = due;
      if (due) applyRise(child, index);
    });
  }, 1);

  return (
    <group ref={group}>
      {FLOCK.slice(0, count).map((j, i) => (
        <Jellyfish key={i} {...j} />
      ))}
    </group>
  );
}

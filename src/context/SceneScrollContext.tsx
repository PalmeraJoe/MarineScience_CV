"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useScroll, type MotionValue } from "framer-motion";

export interface MouseScene {
  x: number;
  y: number;
}

interface SceneScrollContextValue {
  scrollYProgress: MotionValue<number>;
  mouse: MouseScene;
}

const SceneScrollContext = createContext<SceneScrollContextValue | null>(null);

export function SceneScrollProvider({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  const [mouse, setMouse] = useState<MouseScene>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <SceneScrollContext.Provider value={{ scrollYProgress, mouse }}>
      {children}
    </SceneScrollContext.Provider>
  );
}

export function useSceneScroll() {
  const ctx = useContext(SceneScrollContext);
  if (!ctx) {
    throw new Error("useSceneScroll must be used within SceneScrollProvider");
  }
  return ctx;
}

/** Hook para leer scroll en useFrame — evita re-renders por frame */
export function useScrollProgressRef() {
  const { scrollYProgress } = useSceneScroll();
  const ref = useState(() => ({ current: 0 }))[0];
  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      ref.current = v;
    });
  }, [scrollYProgress, ref]);
  return ref;
}

export function useMouseRef() {
  const { mouse } = useSceneScroll();
  const ref = useState(() => ({ current: mouse }))[0];
  useEffect(() => {
    ref.current = mouse;
  }, [mouse, ref]);
  return ref;
}

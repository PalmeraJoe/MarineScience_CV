"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import * as THREE from "three";
import AureliaWorld from "./AureliaWorld";

export default function AureliaWebGLFallback() {
  const [on, setOn] = useState(true);

  useEffect(() => {
    const sync = () => setOn(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  return (
    <div className="absolute inset-0">
      <Canvas
        frameloop={on ? "always" : "never"}
        dpr={[1, 1]}
        camera={{ fov: 58, position: [0, 0, 16.5], near: 0.1, far: 80 }}
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.12;
          gl.outputColorSpace = THREE.SRGBColorSpace;
        }}
      >
        <Suspense fallback={null}>
          <AureliaWorld />
        </Suspense>
      </Canvas>
    </div>
  );
}

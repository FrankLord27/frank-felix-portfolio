"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import ParticleField from "./ParticleField";

interface HeroCanvasProps {
  /** menos nodos en pantallas pequeñas */
  count: number;
}

export default function HeroCanvas({ count }: HeroCanvasProps) {
  const scroll = useRef(0);

  // Progreso de scroll de toda la página (0..1) actualizado fuera de React.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scroll.current = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 0, 17], fov: 60 }}
      style={{ background: "transparent" }}
    >
      <fog attach="fog" args={["#0a0b0d", 13, 34]} />
      <ParticleField
        count={count}
        connectDistance={2.4}
        maxSegments={1400}
        scroll={scroll}
      />
    </Canvas>
  );
}

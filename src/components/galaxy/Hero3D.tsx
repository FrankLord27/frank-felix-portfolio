"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { identity } from "@/lib/portfolio";

const Canvas = dynamic(() => import("@react-three/fiber").then((m) => m.Canvas), { ssr: false });
const Scene = dynamic(() => import("./Scene"), { ssr: false });

/** Ancho por debajo del cual la escena usa menos estrellas. */
const LIGHT_BELOW = 900;

/**
 * Inicio: una galaxia con la red de nodos. Al bajar, un impulso de luz recorre
 * el camino de 2021 a hoy y la cámara lo sigue dentro de la red.
 */
export default function Hero3D() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [light, setLight] = useState(false);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    setReduced(matchMedia("(prefers-reduced-motion: reduce)").matches);
    setLight(innerWidth < LIGHT_BELOW);
    setReady(true);
    const el = section.current!;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const travel = r.height - innerHeight;
      progress.current = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => {
      removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <section className="g-hero" ref={section} id="top" aria-label="Inicio">
      <div className="g-stage">
        {ready && (
          <Canvas
            className="g-canvas"
            dpr={[1, light ? 1.25 : 1.75]}
            frameloop={onScreen ? "always" : "never"}
            camera={{ fov: 50, near: 0.1, far: 200, position: [-1, 1.5, 15] }}
            gl={{ antialias: !light, powerPreference: "high-performance" }}
          >
            <Scene progress={progress} reduced={reduced} light={light} />
          </Canvas>
        )}
        <div className="g-fallback" hidden={ready}>
          <h1 className="g-title">
            Frank
            <br />
            Felix
          </h1>
          <p className="g-role">Desarrollador fullstack</p>
          <p className="g-tag">Sistemas completos conectados con IA</p>
          <div className="g-actions">
            <a className="g-btn" href={`mailto:${identity.email}`}>
              Escríbeme
            </a>
            <a className="g-btn g-btn--ghost" href="#proyectos">
              Ver proyectos
            </a>
          </div>
        </div>
        <p className="g-hint" aria-hidden="true">
          Baja para recorrer el camino
        </p>
      </div>
    </section>
  );
}

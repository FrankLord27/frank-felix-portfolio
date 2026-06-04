"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";

// Code-split: el bundle de three/R3F se carga aparte y nunca bloquea el paint inicial.
const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

type Mode = "loading" | "static" | "canvas-sm" | "canvas-lg";

/** Fondo CSS: degradado radial + rejilla de puntos sutil (sin JS de cursor). */
function StaticBackdrop() {
  return (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(34,211,238,0.10), transparent 70%)",
      }}
    >
      <div className="hero-static-grid absolute inset-0" />
    </div>
  );
}

/** ¿El navegador puede crear un contexto WebGL? */
function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(
      c.getContext("webgl2") ||
      c.getContext("webgl") ||
      c.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

/**
 * Fondo global de la página: malla de partículas 3D fija detrás de todo el
 * contenido, que reacciona al scroll. Cae a un fondo CSS estático en móvil,
 * con reduced-motion o sin WebGL.
 */
export default function SceneBackground() {
  const [mode, setMode] = useState<Mode>("loading");

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const decide = () => {
      if (reduced || !hasWebGL()) return setMode("static");
      const w = window.innerWidth;
      if (w < 768) setMode("static");
      else if (w < 1280) setMode("canvas-sm");
      else setMode("canvas-lg");
    };
    decide();
    window.addEventListener("resize", decide, { passive: true });
    return () => window.removeEventListener("resize", decide);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 bg-bg" aria-hidden>
      {mode === "static" || mode === "loading" ? (
        <StaticBackdrop />
      ) : (
        <CanvasErrorBoundary fallback={<StaticBackdrop />}>
          <HeroCanvas count={mode === "canvas-lg" ? 750 : 480} />
        </CanvasErrorBoundary>
      )}
      {/* Velo sutil para mantener contraste del texto sobre las partículas */}
      <div className="absolute inset-0 bg-bg/35" />
    </div>
  );
}

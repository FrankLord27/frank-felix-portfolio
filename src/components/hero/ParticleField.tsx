"use client";

import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
  /** número de nodos */
  count: number;
  /** distancia máxima para conectar dos nodos con una línea */
  connectDistance: number;
  /** tope de segmentos de línea (presupuesto de rendimiento) */
  maxSegments: number;
  /** progreso de scroll de la página (0..1) para modular el movimiento */
  scroll?: RefObject<number>;
}

const ACCENT = new THREE.Color("#22d3ee");

/** Sprite circular suave para los puntos (canvas → textura). */
function useDotTexture(): THREE.Texture {
  return useMemo(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2,
      );
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.3, "rgba(255,255,255,0.85)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);
}

export default function ParticleField({
  count,
  connectDistance,
  maxSegments,
  scroll,
}: ParticleFieldProps) {
  const group = useRef<THREE.Group>(null);
  const dot = useDotTexture();
  const target = useRef({ x: 0, y: 0 });
  const posY = useRef(0);

  // Geometría calculada UNA sola vez (puntos + conexiones estáticas).
  const { pointGeo, lineGeo } = useMemo(() => {
    const spread = new THREE.Vector3(15, 9, 9);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const pts: THREE.Vector3[] = [];

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 2 * spread.x;
      const y = (Math.random() - 0.5) * 2 * spread.y;
      const z = (Math.random() - 0.5) * 2 * spread.z;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      pts.push(new THREE.Vector3(x, y, z));

      // variación sutil de brillo alrededor del cyan
      const v = 0.75 + Math.random() * 0.25;
      colors[i * 3] = ACCENT.r * v;
      colors[i * 3 + 1] = ACCENT.g * v;
      colors[i * 3 + 2] = ACCENT.b * v;
    }

    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    pointGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Conexiones por umbral de distancia, con tope de segmentos.
    const linePos: number[] = [];
    const d2 = connectDistance * connectDistance;
    let segments = 0;
    outer: for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dz = pts[i].z - pts[j].z;
        if (dx * dx + dy * dy + dz * dz < d2) {
          linePos.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z,
          );
          if (++segments >= maxSegments) break outer;
        }
      }
    }
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(linePos), 3),
    );

    return { pointGeo: pointGeometry, lineGeo: lineGeometry };
  }, [count, connectDistance, maxSegments]);

  // Deriva continua lenta + parallax al cursor + recorrido según scroll.
  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const sp = scroll?.current ?? 0; // 0..1 progreso de página
    // al hacer scroll la malla rota más y se desplaza: el patrón "viaja"
    target.current.x = state.pointer.y * 0.18 + sp * 0.5;
    target.current.y = state.pointer.x * 0.3 + t * 0.04 + sp * 2.4;
    const k = 1 - Math.pow(0.001, delta); // lerp estable por delta
    g.rotation.x += (target.current.x - g.rotation.x) * k;
    g.rotation.y += (target.current.y - g.rotation.y) * k;
    // desplaza el campo verticalmente para revelar nuevas zonas
    const targetY = -sp * 6;
    posY.current += (targetY - posY.current) * k;
    g.position.y = posY.current;
  });

  return (
    <group ref={group}>
      <points geometry={pointGeo}>
        <pointsMaterial
          map={dot}
          size={0.18}
          sizeAttenuation
          vertexColors
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.95}
        />
      </points>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.16}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

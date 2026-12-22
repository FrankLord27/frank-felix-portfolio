"use client";

import { useEffect } from "react";

/** Altura de la pantalla (fracción) donde la línea "llega": lo que pasa de ahí se enciende. */
const REACH = 0.6;
const DECIMALS = 4;

/** Riel de proyectos: la línea se llena al bajar y cada nodo se enciende cuando lo alcanza. */
export default function RailProgress({ targetId }: { targetId: string }) {
  useEffect(() => {
    const rail = document.getElementById(targetId);
    if (!rail) return;
    const fill = rail.querySelector<HTMLElement>(".rail__line i");
    const projs = [...rail.querySelectorAll<HTMLElement>(".proj")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      if (!fill) return;
      if (reduced) {
        fill.style.setProperty("--fill", "1");
        projs.forEach((p) => p.classList.add("on"));
        return;
      }
      const r = rail.getBoundingClientRect();
      const f = Math.min(1, Math.max(0, (innerHeight * REACH - r.top) / r.height));
      fill.style.setProperty("--fill", f.toFixed(DECIMALS));
      projs.forEach((p) => {
        const node = p.querySelector(".proj__node");
        const y = node ? node.getBoundingClientRect().top : Infinity;
        p.classList.toggle("on", y < innerHeight * REACH);
      });
    };

    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [targetId]);

  return null;
}

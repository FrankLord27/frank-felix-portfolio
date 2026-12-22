"use client";

import { useEffect, useRef } from "react";
import { frame, type Desc } from "@/lib/scene";

const NS = "http://www.w3.org/2000/svg";
/** Opacidad por debajo de la cual el texto del inicio se oculta del todo. */
const HIDDEN_BELOW = 0.01;
/** Paso máximo por cuadro (s), para que una pestaña en pausa no dé un salto. */
const MAX_DT = 0.05;
const MS = 1000;
/** Qué tan rápido el recorrido alcanza al scroll (más alto = más pegado). */
const FOLLOW = 5;
/** Diferencia mínima para dar el recorrido por alcanzado. */
const SNAP = 0.0004;
/** Lleva la posición del ratón de 0..1 a -1..1. */
const toSigned = (v: number) => (v - 0.5) * 2;
const half = (v: number) => v / 2;

function make(desc: Desc, parent: Element, store: Element[] | null) {
  const [tag, attrs, kids] = desc;
  const el = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  if (Array.isArray(kids)) kids.forEach((k) => make(k, el, null));
  else if (kids != null) el.textContent = kids;
  parent.appendChild(el);
  if (store) store.push(el);
}

function apply(desc: Desc, el: Element) {
  const [, attrs, kids] = desc;
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  if (Array.isArray(kids)) kids.forEach((k, i) => apply(k, el.children[i]));
}

/**
 * Inicio: la red con el camino de 2021 a hoy. Se queda fija mientras bajas;
 * el scroll mueve un impulso por el camino y la cámara lo sigue en 3D.
 * La foto empieza en la meta "Hoy" y se encoge hasta la barra.
 */
export default function HeroJourney() {
  const heroRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLParagraphElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.remove("no-js");
    const svg = svgRef.current!;
    const hero = heroRef.current!;
    const copy = copyRef.current!;
    const tagline = tagRef.current!;
    const hint = hintRef.current!;
    const photo = photoRef.current!;
    const defsEl = svg.querySelector("defs")!;
    const gEl = svg.querySelector("g")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, built = false;
    let defsNodes: Element[] = [], elNodes: Element[] = [];
    let pTarget = 0, p = 0, mx = 0, my = 0, mxT = 0, myT = 0;
    let last = performance.now();
    let raf = 0;

    const draw = (time: number) => {
      const fr = frame(p, W, H, { time, mouseX: mx, mouseY: my });
      if (!built) {
        defsEl.replaceChildren();
        gEl.replaceChildren();
        defsNodes = [];
        elNodes = [];
        fr.defs.forEach((d) => make(d, defsEl, defsNodes));
        fr.els.forEach((d) => make(d, gEl, elNodes));
        built = true;
      } else {
        fr.defs.forEach((d, i) => apply(d, defsNodes[i]));
        fr.els.forEach((d, i) => apply(d, elNodes[i]));
      }
      const op = String(fr.textOpacity);
      copy.style.opacity = op;
      copy.style.visibility = fr.textOpacity < HIDDEN_BELOW ? "hidden" : "visible";
      tagline.style.opacity = op;
      hint.style.opacity = op;
      const s = fr.photo.size;
      photo.style.width = photo.style.height = `${s}px`;
      photo.style.transform = `translate(${fr.photo.x - half(s)}px, ${fr.photo.y - half(s)}px)`;
    };

    const resize = () => {
      W = innerWidth;
      H = innerHeight;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      built = false;
      if (reduced) draw(0);
    };

    const progress = () => {
      const total = hero.offsetHeight - innerHeight;
      return total > 0 ? Math.min(1, Math.max(0, scrollY / total)) : 0;
    };

    const loop = (now: number) => {
      const dt = Math.min(MAX_DT, (now - last) / MS);
      last = now;
      // amortiguado: el recorrido sigue al scroll con suavidad, sin saltos
      const k = 1 - Math.exp(-dt * FOLLOW);
      p += (pTarget - p) * k;
      if (Math.abs(pTarget - p) < SNAP) p = pTarget;
      mx += (mxT - mx) * k;
      my += (myT - my) * k;
      draw(now / MS);
      raf = requestAnimationFrame(loop);
    };

    const onScroll = () => { pTarget = progress(); };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mxT = toSigned(e.clientX / W);
      myT = toSigned(e.clientY / H);
    };

    resize();
    addEventListener("resize", resize);
    if (reduced) {
      draw(0);
    } else {
      addEventListener("scroll", onScroll, { passive: true });
      addEventListener("pointermove", onPointer);
      pTarget = p = progress();
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("scroll", onScroll);
      removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <>
      <div className="photo" id="photo" ref={photoRef}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/frank.jpg" alt="Frank Felix Rodriguez" />
      </div>

      <header className="hero" id="top" ref={heroRef}>
        <div className="hero__stage">
          <svg
            className="net"
            ref={svgRef}
            role="img"
            aria-label="Mi camino desde 2021 hasta hoy, con mis proyectos como nodos del recorrido"
          >
            <defs />
            <g />
          </svg>

          <div className="copy" ref={copyRef}>
            <h1 className="title">
              <span>FRANK</span>
              <span>FELIX</span>
            </h1>
            <p className="role">
              <span className="role__main">Desarrollador fullstack</span>
              <br />
              <span className="role__accent">Sistemas completos conectados con IA</span>
            </p>
            <div className="rule" />
            <ul className="legend">
              <li>
                <LegendDot color="#3ea6ff" />
                <div>
                  <b style={{ color: "var(--blue)" }}>BASE</b>
                  <span>Lo que domino.<br />Mi stack de siempre.</span>
                </div>
              </li>
              <li>
                <LegendDot color="#9a86ff" />
                <div>
                  <b style={{ color: "var(--violet)" }}>EN DESARROLLO</b>
                  <span>Lo que estoy<br />construyendo.</span>
                </div>
              </li>
              <li>
                <svg viewBox="0 0 26 26" aria-hidden="true">
                  <circle cx="13" cy="13" r="10" fill="none" stroke="#f2b13a" strokeWidth="1.5" strokeDasharray="4 3" />
                  <circle cx="13" cy="13" r="3.6" fill="#f2b13a" />
                </svg>
                <div>
                  <b style={{ color: "var(--amber)" }}>POR EXPLORAR</b>
                  <span>Ideas que<br />vienen.</span>
                </div>
              </li>
            </ul>
          </div>

          <p className="tagline" ref={tagRef}>
            PIENSO. CONSTRUYO. CONECTO. <em>ENTREGO.</em>
          </p>
          <p className="hint" ref={hintRef}>
            <i />
            Baja para recorrer el camino
          </p>
        </div>
      </header>
    </>
  );
}

function LegendDot({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 26 26" aria-hidden="true">
      <circle cx="13" cy="13" r="10" fill="none" stroke={color} strokeWidth="1.6" />
      <circle cx="13" cy="13" r="4.5" fill={color} />
    </svg>
  );
}

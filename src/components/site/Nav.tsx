"use client";

import { useEffect, useRef } from "react";
import { identity, nav } from "@/lib/portfolio";

/** Píxeles bajados antes de que la barra se recoja. */
const RETRACT_AFTER = 96;

/** Barra que se recoge al bajar y vuelve al subir. */
export default function Nav() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        el.dataset.retracted = String(y > RETRACT_AFTER && y > last);
        el.dataset.scrolled = String(y > 8);
        last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="bar" ref={ref} data-retracted="false" data-scrolled="false">
      <div className="container bar__in">
        <a className="bar__mark" href="#top">
          Frank Felix
        </a>
        <nav aria-label="Principal">
          <ul className="bar__links">
            {nav
              .filter((n) => n.href !== "#contacto")
              .map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
          </ul>
        </nav>
        <a className="bar__cta" href={`mailto:${identity.email}`}>
          Escríbeme
        </a>
      </div>
    </header>
  );
}

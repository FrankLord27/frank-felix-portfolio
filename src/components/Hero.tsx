import { identity } from "@/lib/data";

export default function Hero() {
  return (
    <header
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden"
    >
      {/* El fondo de partículas 3D es global (ver SceneBackground en la página). */}

      {/* Foreground 2D — renderizado en servidor, pinta de inmediato (LCP) */}
      <div className="wrap relative z-10 pointer-events-none">
        <p className="font-mono text-xs sm:text-sm tracking-[0.18em] text-accent">
          {identity.eyebrow}
        </p>

        <h1 className="mt-6 max-w-[14ch] text-[clamp(2.75rem,9vw,6.5rem)] font-bold leading-[0.95] tracking-tight text-text">
          Frank Felix
          <br />
          Rodriguez
        </h1>

        <p className="mt-7 max-w-xl text-[clamp(1.05rem,2.2vw,1.5rem)] leading-relaxed text-text-2">
          {identity.tagline.map((part, i) =>
            part.em ? (
              <strong key={i} className="font-medium text-text">
                {part.text}
              </strong>
            ) : (
              <span key={i}>{part.text}</span>
            ),
          )}
        </p>

        <div className="pointer-events-auto mt-10 flex flex-wrap gap-4">
          <a
            href="#proyectos"
            className="group inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 font-mono text-sm font-medium text-bg transition-transform duration-200 hover:-translate-y-0.5"
          >
            Ver proyectos
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center gap-2 rounded-lg border border-border-bright px-6 py-3.5 font-mono text-sm text-text transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            Servicios técnicos
          </a>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="wrap absolute inset-x-0 bottom-8 z-10">
        <span className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-text-3">
          SCROLL
          <span className="h-px w-12 bg-border-bright" />
        </span>
      </div>
    </header>
  );
}

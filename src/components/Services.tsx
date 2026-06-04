import type { ServiceIcon } from "@/lib/data";
import { services } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

function SvcIcon({ name }: { name: ServiceIcon }) {
  const p = {
    fill: "none",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const paths: Record<ServiceIcon, React.ReactNode> = {
    chip: (
      <g {...p}>
        <rect x="6" y="6" width="12" height="12" />
        <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
      </g>
    ),
    wave: (
      <g {...p}>
        <path d="M2 12h4l2-7 4 14 2-7h8" />
      </g>
    ),
    cpu: (
      <g {...p}>
        <rect x="7" y="7" width="10" height="10" rx="1" />
        <rect x="10.5" y="10.5" width="3" height="3" />
        <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
      </g>
    ),
    net: (
      <g {...p}>
        <rect x="9" y="3" width="6" height="5" rx="1" />
        <rect x="3" y="16" width="6" height="5" rx="1" />
        <rect x="15" y="16" width="6" height="5" rx="1" />
        <path d="M12 8v4M12 12H6v4M12 12h6v4" />
      </g>
    ),
    shield: (
      <g {...p}>
        <path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z" />
        <path d="M9 12l2 2 4-4" />
      </g>
    ),
    server: (
      <g {...p}>
        <rect x="3" y="4" width="18" height="7" rx="1" />
        <rect x="3" y="13" width="18" height="7" rx="1" />
        <path d="M7 7.5h.01M7 16.5h.01" />
      </g>
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
    >
      {paths[name]}
    </svg>
  );
}

export function Services() {
  return (
    <section id="servicios" className="border-b border-border py-24 sm:py-32">
      <div className="wrap">
        <SectionHeader
          eyebrow="Servicios técnicos"
          title="Banco de"
          dim="diagnóstico."
          tone="amber"
        />

        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border-bright bg-surface">
            {/* Riel de estado tipo terminal */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5 font-mono text-[11.5px] tracking-[0.1em] text-text-3">
              <span className="flex items-center gap-2.5 text-amber">
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber shadow-[0_0_10px_var(--amber-glow)]" />
                ESTACIÓN ACTIVA
              </span>
              <span>BENCH · LA VEGA, RD</span>
              <span className="flex gap-1">
                {[1, 1, 1, 1, 0, 0, 0].map((on, i) => (
                  <i
                    key={i}
                    className={
                      on
                        ? "h-3 w-[3px] bg-amber"
                        : "h-3 w-[3px] bg-border-bright"
                    }
                  />
                ))}
              </span>
            </div>

            {/* Rejilla de servicios (gaps de 1px = líneas de separación) */}
            <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
              {services.map((svc, i) => (
                <div
                  key={svc.name}
                  className="group/svc relative bg-surface px-6 py-7 transition-colors duration-300 hover:bg-hover"
                >
                  <span className="font-mono text-[11px] tracking-[0.1em] text-text-3">
                    SVC.{String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mt-4 flex h-10 w-10 items-center justify-center border border-border-bright text-text-3 transition-colors duration-300 group-hover/svc:border-amber group-hover/svc:text-amber">
                    <SvcIcon name={svc.icon} />
                  </div>
                  <h3 className="mt-4 font-mono text-base font-medium text-text">
                    {svc.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-3">
                    {svc.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.08em] text-text-3 opacity-0 transition-opacity duration-300 group-hover/svc:opacity-100">
                    <span className="text-amber">●</span>
                    {svc.readout}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

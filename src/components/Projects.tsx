import type { CSSProperties } from "react";
import { projects } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Projects() {
  return (
    <section id="proyectos" className="border-b border-border py-24 sm:py-32">
      <div className="wrap">
        <SectionHeader
          eyebrow="Proyectos"
          title="Construido"
          dim="y desplegado."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => {
            const style = { "--brand": `#${project.accent}` } as CSSProperties;
            return (
              <Reveal key={project.title} delay={(i % 3) * 0.08}>
                <article
                  style={style}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)] hover:shadow-[0_18px_50px_-24px_var(--brand)]"
                >
                  <span className="h-1 w-full bg-[var(--brand)]" />

                  {/* Placeholder estilizado: panel con tinte de marca, NO un render figurativo */}
                  <div
                    className="hero-static-grid relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-border"
                    style={{
                      background:
                        "linear-gradient(135deg, color-mix(in srgb, var(--brand) 16%, transparent), transparent 70%)",
                    }}
                  >
                    <span className="px-4 text-center font-mono text-lg font-medium text-text/85">
                      {project.title}
                    </span>
                    <span className="absolute bottom-3 left-3 font-mono text-[10px] tracking-wider text-text-3">
                      [VISTA PREVIA]
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-mono text-xs text-text-3">
                      {project.tag}
                    </span>
                    <h3 className="mt-2 text-xl font-semibold text-text">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-2">
                      {project.desc}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-text-2"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>

                    <span className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-text-2 transition-colors group-hover:text-[var(--brand)]">
                      Ver caso
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

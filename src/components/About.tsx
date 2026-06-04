import { identity } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { TiltImage } from "./TiltImage";

const META = [
  { k: "Nombre", v: "Frank Felix Rodriguez" },
  { k: "Base", v: identity.location },
  { k: "Estado", v: "Operativo", accent: true },
];

export function About() {
  return (
    <section id="sobre" className="border-b border-border py-24 sm:py-32">
      <div className="wrap">
        <SectionHeader
          eyebrow="Sobre mí"
          title="Un perfil,"
          dim="tres disciplinas."
        />

        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,0.85fr)_1fr] md:gap-16">
          <Reveal>
            <div className="rounded-2xl border border-border bg-surface p-4">
              <TiltImage
                src="/taller.jpeg"
                alt="Frank Felix en su banco de trabajo de reparación de hardware"
                className="relative aspect-[3/4] w-full overflow-hidden rounded-lg"
                sizes="(max-width: 768px) 100vw, 360px"
              />
              <dl className="mt-5 space-y-3 font-mono text-[13px]">
                {META.map((row) => (
                  <div
                    key={row.k}
                    className="flex justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <dt className="text-text-3">{row.k}</dt>
                    <dd className={row.accent ? "text-amber" : "text-text"}>
                      {row.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.05}>
              <p className="text-[clamp(1.25rem,2.4vw,1.75rem)] font-medium leading-snug text-text">
                Empecé arreglando lo que otros daban por muerto — y nunca dejé
                de bajar una capa más.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="max-w-[52ch]">
                Doy{" "}
                <strong className="font-medium text-text">
                  soporte IT en el entorno escolar
                </strong>{" "}
                y mantengo equipos bajo cumplimiento{" "}
                <strong className="font-medium text-text">MINERD</strong>, desde
                la red hasta cada estación de trabajo. Es el día a día que me
                mantiene cerca del problema real.
              </p>
            </Reveal>
            <Reveal delay={0.19}>
              <p className="max-w-[52ch]">
                Como{" "}
                <strong className="font-medium text-text">
                  desarrollador independiente
                </strong>{" "}
                construyo productos fullstack de extremo a extremo: SaaS
                multi-tenant, marketplaces y monorepos en producción, no demos.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <p className="max-w-[52ch]">
                Y bajo del software al silicio:{" "}
                <strong className="font-medium text-text">
                  reparo motherboards y programo BIOS
                </strong>{" "}
                a nivel de componente. Hoy ese instinto lo aplico a la{" "}
                <span className="text-accent">IA</span> — LLMs self-hosted,
                tooling propio y sistemas multi-agente que ejecutan trabajo
                real.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

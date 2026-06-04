import { identity } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  const cells = [
    {
      k: "Email",
      v: identity.email,
      href: `mailto:${identity.email}`,
    },
    {
      k: "GitHub",
      v: `@${identity.handle}`,
      href: identity.github,
      external: true,
    },
    { k: "Ubicación", v: identity.location },
  ];

  return (
    <section id="contacto" className="py-24 sm:py-32">
      <div className="wrap">
        <SectionHeader eyebrow="Contacto" title="¿Trabajamos juntos?" />

        <Reveal>
          <a
            href={`mailto:${identity.email}`}
            className="group inline-flex items-center gap-4 text-[clamp(2.5rem,8vw,5.5rem)] font-bold leading-none tracking-tight text-text transition-colors hover:text-accent"
          >
            Hablemos
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
            {cells.map((cell) => (
              <div key={cell.k} className="bg-surface px-6 py-8">
                <span className="font-mono text-xs uppercase tracking-wider text-text-3">
                  {cell.k}
                </span>
                <div className="mt-3">
                  {cell.href ? (
                    <a
                      href={cell.href}
                      {...(cell.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-lg font-medium text-text transition-colors hover:text-accent"
                    >
                      {cell.v}
                      {cell.external ? " ↗" : ""}
                    </a>
                  ) : (
                    <span className="text-lg font-medium text-text">
                      {cell.v}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <footer className="wrap mt-24 flex flex-wrap justify-between gap-3 border-t border-border pt-8 font-mono text-xs text-text-3">
        <span>© 2026 {identity.name}</span>
        <span>Hardware · Software · IA — {identity.locationShort}</span>
      </footer>
    </section>
  );
}

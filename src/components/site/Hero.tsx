import { identity, projects, type Project } from "@/lib/portfolio";

/** Carril de color de cada estado, en los tonos del tema. */
const LANE: Record<string, string> = {
  "En desarrollo": "var(--lane-2)",
  Publicado: "var(--lane-4)",
  "En uso": "var(--lane-3)",
};
/** Cuántas tecnologías se ven por proyecto en el índice. */
const STACK_SHOWN = 3;

function Row({ p, lead }: { p: Project; lead: boolean }) {
  return (
    <li className={lead ? "idx__row idx__row--lead" : "idx__row"}>
      <a href={`#p-${p.id}`} className="idx__link">
        <span className="idx__name">{p.title}</span>
        <span className="idx__what">{p.tag}</span>
        <span className="idx__state">
          <span className="clip" style={{ "--c": LANE[p.label] } as React.CSSProperties}>
            {p.label}
          </span>
        </span>
        <span className="idx__stack">{p.stack.slice(0, STACK_SHOWN).join(", ")}</span>
      </a>
    </li>
  );
}

/** Inicio: el titular arriba y los cuatro proyectos como índice sobre la hoja de trabajo. */
export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="t-hero">
      <div className="container hero__in">
        <div className="hero__head">
          <h1 id="t-hero">Sistemas completos, conectados con IA.</h1>
          <div className="hero__side">
            <p className="lead">Desarrollador fullstack en {identity.location}, desde 2021.</p>
            <div className="hero__actions">
              <a className="cap" href={`mailto:${identity.email}`}>
                <span className="cap__well" aria-hidden="true">
                  <span className="cap__dome" />
                </span>
                Escríbeme
              </a>
              <a className="pill" href={identity.github} target="_blank" rel="noopener noreferrer">
                Ver en GitHub
              </a>
            </div>
          </div>
        </div>
        <div className="sheet">
          <ol className="idx" aria-label="Proyectos">
            <li className="idx__row idx__row--head" aria-hidden="true">
              <span className="idx__name">Proyecto</span>
              <span className="idx__what">Qué es</span>
              <span className="idx__state">Estado</span>
              <span className="idx__stack">Con qué está hecho</span>
            </li>
            {projects.map((p, i) => (
              <Row key={p.id} p={p} lead={i === 0} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

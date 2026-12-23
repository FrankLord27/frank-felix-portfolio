import {
  aiItems,
  aiLogos,
  identity,
  itItems,
  projects,
  services,
  software,
  type Project,
  type Tech,
} from "@/lib/portfolio";

/** Carril de color de cada estado, en los tonos del tema. */
export const LANE: Record<string, string> = {
  "En desarrollo": "var(--lane-2)",
  Publicado: "var(--lane-4)",
  "En uso": "var(--lane-3)",
};
const LOGO = 24;
const byId = (id: string) => projects.find((p) => p.id === id) as Project;

function State({ p }: { p: Project }) {
  return (
    <p className="state">
      <span className="clip" style={{ "--c": LANE[p.label] } as React.CSSProperties}>
        {p.label}
      </span>
      <span>{p.detail}</span>
    </p>
  );
}

/** Pantalla de venta de Plexi POS, armada con datos de ejemplo hasta que llegue el video. */
function PlexiScreen() {
  const items = [
    { n: "Arroz 5 lb", q: 2, t: "RD$ 500.00" },
    { n: "Aceite 1 L", q: 1, t: "RD$ 300.00" },
    { n: "Café 1 lb", q: 1, t: "RD$ 250.00" },
    { n: "Agua 1 galón", q: 3, t: "RD$ 150.00" },
  ];
  return (
    <figure
      className="shot"
      data-slot="plexi"
      data-kind="product"
      data-alt="Video de una venta en Plexi POS, en PC y en celular"
    >
      <div className="pos" aria-label="Pantalla de venta de Plexi POS con datos de ejemplo">
        <div className="pos__top">
          <span className="pos__shop">Colmado Ejemplo</span>
          <span className="pos__box">Caja 1, sucursal Centro</span>
        </div>
        <ul className="pos__items">
          {items.map((i) => (
            <li key={i.n}>
              <span>{i.n}</span>
              <span className="num">{i.q}</span>
              <span className="num">{i.t}</span>
            </li>
          ))}
        </ul>
        <div className="pos__foot">
          <div className="pos__sum">
            <span>Total</span>
            <span className="num pos__total">RD$ 1,200.00</span>
          </div>
          <div className="pos__opts">
            <span className="clip" style={{ "--c": "var(--lane-1)" } as React.CSSProperties}>
              e-CF de consumo
            </span>
            <span className="clip" style={{ "--c": "var(--lane-3)" } as React.CSSProperties}>
              Ticket 80 mm
            </span>
          </div>
          <span className="pos__pay">Cobrar</span>
        </div>
      </div>
    </figure>
  );
}

/** Reserva en la app de QuialGo, armada con datos de ejemplo hasta que llegue la grabación. */
function QuialgoScreen() {
  return (
    <figure
      className="shot shot--tall"
      data-slot="quialgo"
      data-kind="product"
      data-alt="Grabación de las apps de QuialGo, la del cliente y la del rent car"
    >
      <div className="rent" aria-label="Reserva en la app de QuialGo con datos de ejemplo">
        <span className="rent__where">Punta Cana</span>
        <span className="rent__car">Sedán compacto</span>
        <span className="rent__by">Rent Car Ejemplo</span>
        <dl className="rent__facts">
          <div>
            <dt>Recogida</dt>
            <dd>Aeropuerto</dd>
          </div>
          <div>
            <dt>Días</dt>
            <dd className="num">3</dd>
          </div>
        </dl>
        <span className="rent__go">Reservar</span>
      </div>
    </figure>
  );
}

function Tile({ p, children, wide = false }: { p: Project; children?: React.ReactNode; wide?: boolean }) {
  return (
    <article className={`tile tile--${p.id}`} id={`p-${p.id}`} aria-labelledby={`t-${p.id}`}>
      {children}
      <div className="tile__text">
        <State p={p} />
        <h3 id={`t-${p.id}`}>{p.title}</h3>
        <p className="tile__tag">{p.tag}</p>
        {wide && <p className="tile__desc">{p.desc}</p>}
        <p className="tile__stack">{p.stack.join(", ")}</p>
        {p.link && (
          <a className="tile__link" href={p.link.href} target="_blank" rel="noopener noreferrer">
            {p.link.label}
          </a>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const plexi = byId("plexi");
  const quialgo = byId("quialgo");
  const lordkit = byId("lordkit");
  const gen = byId("generador");
  return (
    <section className="sec" id="proyectos" aria-labelledby="t-proyectos">
      <div className="container">
        <header className="head head--split">
          <h2 id="t-proyectos">Lo que estoy construyendo</h2>
          <p className="lead">Dos productos en camino y dos que ya se usan.</p>
        </header>
        <div className="bento">
          <Tile p={plexi} wide>
            <PlexiScreen />
          </Tile>
          <Tile p={quialgo} wide>
            <QuialgoScreen />
          </Tile>
          <Tile p={lordkit} wide>
            <figure className="shot shot--img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lordkit.media.kind === "image" ? lordkit.media.src : ""}
                alt={lordkit.media.label}
                width="1200"
                height="675"
                loading="lazy"
              />
            </figure>
          </Tile>
          <article className="tile tile--generador" id={`p-${gen.id}`} aria-labelledby={`t-${gen.id}`}>
            <p className="figure tile__figure num">408</p>
            <p className="tile__figcap">estudiantes de 18 cursos, año escolar 2026-2027</p>
            <div className="tile__text">
              <State p={gen} />
              <h3 id={`t-${gen.id}`}>{gen.title}</h3>
              <p className="tile__desc">{gen.desc}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Logos({ items }: { items: Tech[] }) {
  return (
    <ul className="logos">
      {items.map((t) => (
        <li key={t.slug}>
          <svg viewBox="0 0 24 24" width={LOGO} height={LOGO} aria-hidden="true">
            <path fill="currentColor" d={t.path} />
          </svg>
          {t.label}
        </li>
      ))}
    </ul>
  );
}

export function Stack() {
  return (
    <section className="sec sec--l" id="stack" aria-labelledby="t-stack">
      <div className="container rows">
        <header className="head rows__head">
          <h2 id="t-stack">Con qué construyo</h2>
          <p className="lead">Lo que uso todos los días.</p>
        </header>
        <div className="rows__body">
          <div className="row">
            <h3>Software</h3>
            <div>
              <p className="row__line">Aplicaciones fullstack de extremo a extremo, monorepos y APIs.</p>
              <Logos items={software} />
            </div>
          </div>
          <div className="row">
            <h3>IA y automatización</h3>
            <div>
              <p className="row__line">Modelos en mis propios equipos, agentes y herramientas propias.</p>
              <Logos items={aiLogos} />
              <ul className="words">
                {aiItems.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="sec" id="sobre" aria-labelledby="t-sobre">
      <div className="container split">
        <figure className="portrait" data-slot="retrato" data-alt="Retrato de Frank Felix Rodriguez">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/taller.jpeg" alt="Frank Felix Rodriguez" width="864" height="864" loading="lazy" />
        </figure>
        <div className="split__text">
          <h2 id="t-sobre">Sobre mí</h2>
          <p className="lead">Desde 2021 construyo productos completos, de la base de datos a la pantalla.</p>
          <p>
            Empecé como desarrollador independiente, haciendo todo a mano antes de que existieran las
            herramientas de IA. Hoy construyo sistemas con varios negocios en una sola instalación, apps
            móviles y APIs: Plexi POS y QuialGo son los más grandes.
          </p>
          <p>
            Uso la IA como parte del equipo: modelos en mis propios equipos, agentes y herramientas propias
            como ai-lordkit, que comparto como código abierto.
          </p>
          <dl className="facts">
            <div>
              <dt>Base</dt>
              <dd>{identity.location}</dd>
            </div>
            <div>
              <dt>Desarrollando desde</dt>
              <dd className="num">2021</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Support() {
  return (
    <section className="sec band" id="soporte" aria-labelledby="t-soporte">
      <div className="container">
        <header className="head head--split">
          <h2 id="t-soporte">Soporte IT y hardware</h2>
          <p className="lead">Aparte del desarrollo, trabajo como técnico de IT en un colegio y reparo equipos.</p>
        </header>
        <table className="table">
          <caption className="visually-hidden">Servicios de soporte IT y hardware</caption>
          <tbody>
            {services.map((s) => (
              <tr key={s.name}>
                <th scope="row">{s.name}</th>
                <td>{s.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="band__also">También: {itItems.join(", ")}.</p>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="sec close" id="contacto" aria-labelledby="t-contacto">
      <div className="container close__in">
        <h2 id="t-contacto">Hablemos de tu sistema</h2>
        <p className="lead">¿Tienes un sistema en mente? Escríbeme y lo vemos.</p>
        <a className="close__mail" href={`mailto:${identity.email}`}>
          {identity.email}
        </a>
        <ul className="close__links">
          <li>
            <a href={identity.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={identity.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="container foot__in">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="foot__face" src="/frank.jpg" alt="" width="48" height="48" loading="lazy" />
        <p className="foot__sign">
          Gracias por pasar.
          <br />
          {identity.name}, {identity.location}, diciembre de 2026.
        </p>
      </div>
    </footer>
  );
}

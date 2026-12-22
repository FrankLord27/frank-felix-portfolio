import {
  aiItems,
  aiLogos,
  identity,
  itItems,
  projects,
  services,
  software,
  type Media,
  type Project,
  type Tech,
} from "@/lib/portfolio";
import RailProgress from "./RailProgress";

/** Color de cada estado: violeta en desarrollo, verde en uso (igual que en la red del inicio). */
const STATUS_COLOR: Record<Project["status"], string> = { dev: "#9a86ff", use: "#3fe07a" };
const DOT_SMALL = 18;
const LOGO_SIZE = 26;

function NodeDot({ color, size }: { color: string; size: number }) {
  return (
    <svg className="dot" viewBox="0 0 26 26" width={size} height={size} aria-hidden="true">
      <circle cx="13" cy="13" r="10" fill="none" stroke={color} strokeWidth="1.6" />
      <circle cx="13" cy="13" r="4.5" fill={color} />
    </svg>
  );
}

function ProjectMedia({ media }: { media: Media }) {
  if (media.kind === "image") {
    return (
      <figure className="media media--img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.src} alt={media.label} loading="lazy" />
      </figure>
    );
  }
  return (
    <figure className="media media--pending">
      <div className="media__hint">
        <svg viewBox="0 0 64 40" width="64" height="40" aria-hidden="true">
          <path d="M8 32 L22 22 L34 26 L46 12 L56 8" fill="none" stroke="#3b414b" strokeWidth="1.4" />
          <circle cx="8" cy="32" r="3.5" fill="#3ea6ff" />
          <circle cx="22" cy="22" r="3" fill="#2a3039" stroke="#4a515c" />
          <circle cx="34" cy="26" r="3" fill="#2a3039" stroke="#4a515c" />
          <circle cx="46" cy="12" r="3" fill="#2a3039" stroke="#4a515c" />
          <circle cx="56" cy="8" r="3.5" fill="#3fe07a" />
        </svg>
        <p>{media.label}</p>
      </div>
    </figure>
  );
}

function ProjectRow({ p }: { p: Project }) {
  const color = STATUS_COLOR[p.status];
  return (
    <article className="proj" id={`p-${p.id}`} style={{ "--c": color } as React.CSSProperties}>
      <span className="proj__node" aria-hidden="true" />
      <ProjectMedia media={p.media} />
      <div className="proj__info">
        <p className="status">
          <NodeDot color={color} size={DOT_SMALL} />
          <b>{p.label}</b>
          <span>{p.detail}</span>
        </p>
        <h3>{p.title}</h3>
        <p className="proj__tag">{p.tag}</p>
        <p className="proj__desc">{p.desc}</p>
        <ul className="pills">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {p.link && (
          <a className="link" href={p.link.href} target="_blank" rel="noopener noreferrer">
            {p.link.label}
          </a>
        )}
      </div>
    </article>
  );
}

function TechList({ items }: { items: Tech[] }) {
  return (
    <ul className="tech">
      {items.map((t) => (
        <li key={t.slug}>
          <span className="tech__ring">
            <svg viewBox="0 0 24 24" width={LOGO_SIZE} height={LOGO_SIZE} aria-hidden="true">
              <path fill={t.color} d={t.path} />
            </svg>
          </span>
          {t.label}
        </li>
      ))}
    </ul>
  );
}

export function Projects() {
  return (
    <section className="sec" id="proyectos" aria-labelledby="t-proyectos">
      <div className="wrap">
        <header className="sec__head">
          <h2 id="t-proyectos">Proyectos</h2>
          <p>Los nodos del camino, uno por uno. El color dice en qué punto está cada uno.</p>
        </header>
        <div className="rail" id="rail">
          <div className="rail__line" aria-hidden="true">
            <i />
          </div>
          {projects.map((p) => (
            <ProjectRow key={p.id} p={p} />
          ))}
        </div>
        <RailProgress targetId="rail" />
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section className="sec" id="stack" aria-labelledby="t-stack">
      <div className="wrap">
        <header className="sec__head">
          <h2 id="t-stack">Stack</h2>
          <p>Lo que uso todos los días para construir.</p>
        </header>
        <div className="track">
          <div className="track__head">
            <h3>Software</h3>
            <p>Aplicaciones fullstack de extremo a extremo, monorepos y APIs.</p>
          </div>
          <TechList items={software} />
        </div>
        <div className="track">
          <div className="track__head">
            <h3>IA y automatización</h3>
            <p>Modelos en mis propios equipos, agentes y herramientas propias.</p>
          </div>
          <div className="track__body">
            <TechList items={aiLogos} />
            <ul className="pills pills--lg">
              {aiItems.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="sec" id="sobre" aria-labelledby="t-sobre">
      <div className="wrap about">
        <header className="sec__head">
          <h2 id="t-sobre">Sobre mí</h2>
        </header>
        <dl className="facts">
          <div>
            <dt>Nombre</dt>
            <dd>{identity.name}</dd>
          </div>
          <div>
            <dt>Base</dt>
            <dd>{identity.location}</dd>
          </div>
          <div>
            <dt>Desarrollando desde</dt>
            <dd className="hl">2021</dd>
          </div>
        </dl>
        <div className="about__text">
          <p className="lede">Desde 2021 construyo productos completos, de la base de datos a la pantalla.</p>
          <p>
            Empecé como desarrollador independiente, haciendo todo a mano antes de que existieran las
            herramientas de IA. Hoy construyo sistemas con varios negocios en una sola instalación, apps
            móviles y APIs: Plexi POS y QuialGo son los más grandes.
          </p>
          <p>
            Uso la IA como parte del equipo: modelos en mis propios equipos, agentes y herramientas
            propias como ai-lordkit, que comparto como código abierto.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Support() {
  return (
    <section className="sec sec--it" id="soporte" aria-labelledby="t-soporte">
      <div className="wrap">
        <header className="sec__head">
          <h2 id="t-soporte">Soporte IT y hardware</h2>
          <p>Aparte del desarrollo, trabajo como técnico de IT en un colegio y reparo equipos.</p>
        </header>
        <ul className="services">
          {services.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ul>
        <ul className="pills pills--lg">
          {itItems.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="sec sec--contact" id="contacto" aria-labelledby="t-contacto">
      <div className="wrap">
        <h2 id="t-contacto" className="contact__title">
          HABLEMOS
        </h2>
        <p className="contact__lead">¿Tienes un sistema en mente? Escríbeme y lo vemos.</p>
        <a className="contact__mail" href={`mailto:${identity.email}`}>
          {identity.email}
        </a>
        <ul className="contact__links">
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
      <footer className="foot wrap">
        <p>{identity.name}</p>
        <p>{identity.location}</p>
      </footer>
    </section>
  );
}

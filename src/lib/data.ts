/* Contenido y sistema de marca · Portafolio Frank Felix Rodriguez */

export interface TechLogo {
  /** slug de simpleicons.org (cdn.simpleicons.org) */
  slug: string;
  label: string;
  /** color de marca oficial sin '#' */
  color: string;
}

export interface Track {
  idx: string;
  name: string;
  desc: string;
  logos: TechLogo[];
  chips: string[];
}

export interface Project {
  tag: string;
  title: string;
  desc: string;
  stack: string[];
  /** color de marca de la tecnología principal (acento superior de la card), sin '#' */
  accent: string;
}

export type ServiceIcon = "chip" | "wave" | "cpu" | "net" | "shield" | "server";

export interface Service {
  name: string;
  desc: string;
  icon: ServiceIcon;
  readout: string;
}

export interface NavItem {
  href: string;
  label: string;
}

/* ---- Logos de tecnología (color de marca oficial) ---- */
const NEXT: TechLogo = { slug: "nextdotjs", label: "Next.js", color: "FFFFFF" };
const NEST: TechLogo = { slug: "nestjs", label: "NestJS", color: "E0234E" };
const PRISMA: TechLogo = { slug: "prisma", label: "Prisma", color: "5A67D8" };
const TS: TechLogo = {
  slug: "typescript",
  label: "TypeScript",
  color: "3178C6",
};
const TW: TechLogo = {
  slug: "tailwindcss",
  label: "Tailwind",
  color: "38BDF8",
};
const PG: TechLogo = {
  slug: "postgresql",
  label: "PostgreSQL",
  color: "4169E1",
};
const REDIS: TechLogo = { slug: "redis", label: "Redis", color: "FF4438" };
const TURBO: TechLogo = {
  slug: "turborepo",
  label: "Turborepo",
  color: "EF4444",
};
const OLLAMA: TechLogo = { slug: "ollama", label: "Ollama", color: "FFFFFF" };
const DOCKER: TechLogo = { slug: "docker", label: "Docker", color: "2496ED" };
const LINUX: TechLogo = { slug: "ubuntu", label: "Kubuntu", color: "E95420" };
const MINIO: TechLogo = { slug: "minio", label: "MinIO", color: "C72E49" };

export const identity = {
  name: "Frank Felix Rodriguez",
  handle: "FrankLord27",
  location: "La Vega, República Dominicana",
  locationShort: "La Vega, RD",
  email: "frankfelix122@gmail.com",
  github: "https://github.com/FrankLord27",
  eyebrow: "DESARROLLADOR FULLSTACK · TÉCNICO DE HARDWARE · IA",
  tagline: [
    { text: "Reparo el ", em: false },
    { text: "hardware", em: true },
    { text: ". Construyo el ", em: false },
    { text: "software", em: true },
    { text: ". Despliego la ", em: false },
    { text: "IA", em: true },
    { text: ".", em: false },
  ] as { text: string; em: boolean }[],
};

export const nav: NavItem[] = [
  { href: "#sobre", label: "SOBRE MÍ" },
  { href: "#habilidades", label: "HABILIDADES" },
  { href: "#proyectos", label: "PROYECTOS" },
  { href: "#servicios", label: "SERVICIOS" },
  { href: "#contacto", label: "CONTACTO" },
];

export const tracks: Track[] = [
  {
    idx: "01",
    name: "Software",
    desc: "Aplicaciones fullstack de extremo a extremo, monorepos y APIs en producción.",
    logos: [NEXT, NEST, PRISMA, TS, TW, PG, REDIS, TURBO],
    chips: [],
  },
  {
    idx: "02",
    name: "Hardware",
    desc: "Diagnóstico y reparación a nivel de componente. Donde otros descartan, yo recupero.",
    logos: [],
    chips: [
      "Programación / flasheo de BIOS",
      "Diagnóstico de motherboards",
      "Ensamblaje de PC",
      "Reparación a nivel de componente",
      "Infraestructura de red",
    ],
  },
  {
    idx: "03",
    name: "IA & Automatización",
    desc: "LLMs self-hosted, agentes y tooling propio que ejecuta trabajo real.",
    logos: [OLLAMA],
    chips: [
      "Open WebUI",
      "OpenCode",
      "Skills propios de Claude Code",
      "Sistemas multi-agente",
      "Prompt engineering",
    ],
  },
  {
    idx: "04",
    name: "Infraestructura",
    desc: "Despliegues on-premise, contenedores y administración de servidores y red.",
    logos: [LINUX, DOCKER, MINIO],
    chips: ["Administración de red", "Windows Server", "Cumplimiento MINERD"],
  },
];

/** logos del marquee de habilidades (color de marca) */
export const marquee: TechLogo[] = [
  NEXT,
  NEST,
  TS,
  PRISMA,
  PG,
  TW,
  REDIS,
  TURBO,
  DOCKER,
  LINUX,
  OLLAMA,
  MINIO,
];

export const projects: Project[] = [
  {
    tag: "SaaS B2B · Multi-tenant",
    title: "SUMMIT",
    stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "Turborepo"],
    accent: "E0234E",
    desc: "Plataforma helpdesk + gestión de activos IT multi-tenant: tickets, inventario de equipos y SLAs para múltiples organizaciones desde una sola base de código.",
  },
  {
    tag: "Marketplace · Turismo RD",
    title: "QuialGo",
    stack: ["Next.js", "Stripe Connect", "Prisma", "PostgreSQL"],
    accent: "635BFF",
    desc: "Marketplace de renta de vehículos para turismo en República Dominicana, con pagos divididos y onboarding de anfitriones vía Stripe Connect.",
  },
  {
    tag: "CMS + Sitio público",
    title: "Escuela Madre Engracia Luna",
    stack: ["Turborepo", "Next.js", "Tailwind", "Prisma"],
    accent: "38BDF8",
    desc: "Monorepo Turborepo con CMS a medida y sitio público para la escuela: noticias, calendario y contenido editable por el personal sin tocar código.",
  },
  {
    tag: "Agencia · Audiovisual",
    title: "Digital Production",
    stack: ["Next.js", "Anime.js", "Tailwind"],
    accent: "F5A524",
    desc: "Sitio de agencia audiovisual con motion design dirigido por Anime.js: portafolio de video, animaciones de scroll y transiciones cinemáticas.",
  },
  {
    tag: "Sistema multi-agente",
    title: "Agentes para SUMMIT",
    stack: ["Claude Code", "Multi-agente", "TypeScript"],
    accent: "D97757",
    desc: "Sistema de agentes de Claude Code que automatiza tareas de desarrollo y operación sobre la base de código de SUMMIT con roles especializados.",
  },
  {
    tag: "Tooling · Open Source",
    title: "Librería de Skills",
    stack: ["Claude Code", "Skills", "Automatización"],
    accent: "D97757",
    desc: "Colección de skills propios de Claude Code reutilizables: flujos de trabajo, plantillas y automatizaciones empaquetadas para acelerar cada proyecto.",
  },
];

export const services: Service[] = [
  {
    name: "Programación de BIOS",
    desc: "Flasheo y recuperación de firmware en equipos bloqueados o corruptos.",
    icon: "chip",
    readout: "FLASH · OK",
  },
  {
    name: "Reparación a nivel de placa",
    desc: "Diagnóstico de motherboards y reemplazo de componentes con estación de soldadura.",
    icon: "wave",
    readout: "DIAG · 12V",
  },
  {
    name: "Ensamblaje de PC",
    desc: "Armado y optimización de equipos a medida según carga de trabajo.",
    icon: "cpu",
    readout: "BUILD · POST",
  },
  {
    name: "Montaje de red",
    desc: "Cableado estructurado, switching y configuración de infraestructura de red.",
    icon: "net",
    readout: "LINK · UP",
  },
  {
    name: "Equipos MINERD",
    desc: "Mantenimiento y cumplimiento de equipos del entorno educativo público.",
    icon: "shield",
    readout: "COMPLY · OK",
  },
  {
    name: "IA on-premise",
    desc: "Despliegue de LLMs self-hosted y herramientas de IA en infraestructura local.",
    icon: "server",
    readout: "INFER · LIVE",
  },
];

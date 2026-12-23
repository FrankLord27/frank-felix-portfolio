import Hero3D from "@/components/galaxy/Hero3D";
import { About, Contact, Projects, Stack, Support } from "@/components/banner/Sections";
import { nav } from "@/lib/portfolio";

export default function Page() {
  return (
    <>
      <nav className="nav" aria-label="Principal">
        <a className="nav__name" href="#top">
          Frank Felix
        </a>
        <ul className="nav__links">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href}>{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <Hero3D />
      <main>
        <Projects />
        <Stack />
        <About />
        <Support />
        <Contact />
      </main>
    </>
  );
}

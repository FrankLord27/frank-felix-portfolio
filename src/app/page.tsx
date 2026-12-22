import HeroJourney from "@/components/banner/HeroJourney";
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
      <HeroJourney />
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

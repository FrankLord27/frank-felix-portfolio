import Hero from "@/components/site/Hero";
import Nav from "@/components/site/Nav";
import { About, Contact, Footer, Projects, Stack, Support } from "@/components/site/Sections";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Stack />
        <About />
        <Support />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import { tracks } from "@/lib/data";
import { Logo } from "./Logo";
import { Marquee } from "./Marquee";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Skills() {
  return (
    <section id="habilidades" className="border-b border-border py-24 sm:py-32">
      <div className="wrap">
        <SectionHeader
          eyebrow="Habilidades"
          title="Cuatro tracks,"
          dim="mismo peso."
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {tracks.map((track, i) => (
            <Reveal key={track.idx} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-surface/60 p-6 transition-colors duration-300 hover:border-border-bright">
                <span className="font-mono text-base font-medium text-accent">
                  {track.idx}
                </span>
                <h3 className="mt-3 text-2xl font-semibold text-text">
                  {track.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-text-2">
                  {track.desc}
                </p>

                <div className="mt-auto pt-6">
                  {track.logos.length > 0 && (
                    <div className="grid grid-cols-2 gap-2">
                      {track.logos.map((logo) => (
                        <Logo key={logo.label} logo={logo} variant="card" />
                      ))}
                    </div>
                  )}
                  {track.chips.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {track.chips.map((chip) => (
                        <li
                          key={chip}
                          className="rounded-md border border-border bg-bg px-3 py-1.5 font-mono text-xs text-text-2 transition-colors hover:border-accent hover:text-text"
                        >
                          {chip}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-16 sm:mt-20">
        <Marquee />
      </div>
    </section>
  );
}

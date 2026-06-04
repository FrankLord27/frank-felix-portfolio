import { marquee } from "@/lib/data";
import { Logo } from "./Logo";

export function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/40 py-7">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-bg to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-bg to-transparent sm:w-32" />
      <div className="marquee-track flex w-max items-center gap-16">
        {row.map((logo, i) => (
          <Logo key={`${logo.slug}-${i}`} logo={logo} variant="row" />
        ))}
      </div>
    </div>
  );
}

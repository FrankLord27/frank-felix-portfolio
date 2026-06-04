import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  /** parte atenuada del título (segunda mitad) */
  dim?: string;
  tone?: "cyan" | "amber";
}

export function SectionHeader({
  eyebrow,
  title,
  dim,
  tone = "cyan",
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 max-w-3xl sm:mb-16">
      <div className="mb-5 flex items-center gap-4">
        <span
          className={cn(
            "font-mono text-sm font-medium uppercase tracking-[0.15em]",
            tone === "amber" ? "text-amber" : "text-accent",
          )}
        >
          {eyebrow}
        </span>
        <span className="h-px flex-1 bg-border-bright" />
      </div>
      <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.1] text-text">
        {title} {dim && <span className="text-text-3">{dim}</span>}
      </h2>
    </Reveal>
  );
}

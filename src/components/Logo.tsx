import type { CSSProperties } from "react";
import type { TechLogo } from "@/lib/data";

interface LogoProps {
  logo: TechLogo;
  variant?: "card" | "row";
}

/**
 * Logo de tecnología en su color de marca oficial (cdn.simpleicons.org).
 * El hover/borde/glow usan el color de marca, nunca el cyan global.
 */
export function Logo({ logo, variant = "card" }: LogoProps) {
  const src = `https://cdn.simpleicons.org/${logo.slug}/${logo.color}`;
  const style = { "--brand": `#${logo.color}` } as CSSProperties;

  if (variant === "row") {
    return (
      <span
        style={style}
        className="group flex shrink-0 items-center gap-3 transition-colors"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={logo.label}
          width={26}
          height={26}
          loading="lazy"
          decoding="async"
          className="h-[26px] w-[26px] object-contain opacity-90 transition-opacity group-hover:opacity-100"
        />
        <span className="font-mono text-sm font-medium text-text-2 transition-colors group-hover:text-[var(--brand)]">
          {logo.label}
        </span>
      </span>
    );
  }

  return (
    <div
      style={style}
      className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-surface/60 px-3 py-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)] hover:shadow-[0_12px_36px_-12px_var(--brand)]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={logo.label}
        width={36}
        height={36}
        loading="lazy"
        decoding="async"
        className="h-9 w-9 object-contain"
      />
      <span className="font-mono text-xs font-medium text-text-2 transition-colors group-hover:text-text">
        {logo.label}
      </span>
    </div>
  );
}

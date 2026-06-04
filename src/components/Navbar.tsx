"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { identity, nav } from "@/lib/data";

export function Navbar() {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        stuck
          ? "border-b border-border bg-bg/70 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="wrap flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-2.5 font-mono text-sm">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="font-medium text-text">FRANK FELIX</span>
          <span className="text-text-3">/ {identity.handle}</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[13px] tracking-wide text-text-2 transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

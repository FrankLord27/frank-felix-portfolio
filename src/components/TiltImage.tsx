"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import type { PointerEvent } from "react";

interface TiltImageProps {
  src: string;
  alt: string;
  /** clase del contenedor (controla aspect-ratio / tamaño) */
  className?: string;
  priority?: boolean;
  sizes?: string;
}

const SPRING = { stiffness: 150, damping: 15, mass: 0.4 };

export function TiltImage({
  src,
  alt,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 40vw",
}: TiltImageProps) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), SPRING);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), SPRING);

  // Solo cursor (mouse). En touch / reduced-motion no se inclina.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      whileHover={reduce ? undefined : { scale: 1.02 }}
      transition={{ duration: 0.2 }}
      style={
        reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }
      }
      className={className}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </motion.div>
  );
}

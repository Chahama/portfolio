"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useSpring } from "framer-motion";

import { cn } from "@/lib/utils";

/**
 * The vertical rail of a timeline. The accent line fills as the reader scrolls
 * through the entries, showing how far along the story they are.
 */
export function TimelineProgress({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} aria-hidden="true" className={cn("absolute w-px bg-border", className)}>
      <m.div
        className="absolute inset-0 origin-top bg-primary"
        style={{ scaleY: reduceMotion ? 1 : scaleY }}
      />
    </div>
  );
}

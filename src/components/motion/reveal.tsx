"use client";

import { m } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds to wait before the reveal starts; use small steps (0.05–0.15) to stagger siblings. */
  delay?: number;
  as?: "div" | "section" | "li" | "article";
  id?: string;
  "aria-labelledby"?: string;
};

/**
 * Fades content in once, the first time it scrolls into view.
 * Content stays visible without JavaScript (see the <noscript> rule in the root layout),
 * and movement is dropped when the visitor prefers reduced motion.
 */
export function Reveal({ children, className, delay = 0, as = "div", ...rest }: RevealProps) {
  const Component = m[as];
  return (
    <Component
      {...rest}
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Component>
  );
}

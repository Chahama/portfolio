"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { ThemeProvider } from "next-themes";

/**
 * App-wide client providers.
 * - next-themes toggles the `dark` class on <html> and follows the OS preference by default.
 * - LazyMotion loads only the animation features we use (keeps the JS bundle small).
 * - MotionConfig respects the visitor's "reduce motion" setting.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}

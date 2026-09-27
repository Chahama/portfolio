"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // The theme is only known on the client; avoid a hydration mismatch on aria-pressed.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Dark mode"
      aria-pressed={mounted ? isDark : undefined}
      title={mounted ? (isDark ? "Switch to light mode" : "Switch to dark mode") : undefined}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Sun className="!size-5 dark:hidden" aria-hidden="true" />
      <Moon className="hidden !size-5 dark:block" aria-hidden="true" />
    </Button>
  );
}

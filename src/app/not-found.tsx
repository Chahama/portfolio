import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container py-20 md:py-32">
      <p className="font-display text-7xl font-bold tracking-tight text-primary [font-stretch:82%] md:text-8xl">
        404
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-4 max-w-prose text-lead text-muted-foreground">
        The link may be broken, or the page may have moved. Everything else is one click away.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">Back home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/projects">See my projects</Link>
        </Button>
      </div>
    </section>
  );
}

"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container py-20 md:py-32">
      <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
        This page didn&apos;t load
      </h1>
      <p className="mt-4 max-w-prose text-lead text-muted-foreground">
        Something went wrong while loading it. Try again, or go back to the home page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button onClick={reset}>Try again</Button>
        <Button asChild variant="outline">
          <Link href="/">Go to the home page</Link>
        </Button>
      </div>
    </section>
  );
}

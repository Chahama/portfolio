"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { m, useInView, useReducedMotion } from "framer-motion";
import {
  Activity,
  FileText,
  Pause,
  Play,
  ScanText,
  UserCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Stage = {
  id: string;
  label: string;
  tech: string;
  title: string;
  detail: string;
  icon: LucideIcon;
};

// The invoice-reading platform from the TALYS internship (see content/experience.ts).
const stages: Stage[] = [
  {
    id: "receive",
    label: "Receive",
    tech: "FastAPI",
    title: "An invoice arrives",
    detail: "Invoices come in through a FastAPI service and enter the platform.",
    icon: FileText,
  },
  {
    id: "orchestrate",
    label: "Orchestrate",
    tech: "Airflow",
    title: "The workflow starts",
    detail: "Airflow orchestrates every processing step as a workflow.",
    icon: Workflow,
  },
  {
    id: "extract",
    label: "Extract",
    tech: "Python, MLflow",
    title: "The fields are read",
    detail:
      "A computer vision and OCR pipeline reads the invoice. The models are tracked in MLflow.",
    icon: ScanText,
  },
  {
    id: "review",
    label: "Review",
    tech: "Angular",
    title: "A person validates",
    detail:
      "Human in the loop: people confirm or correct the extracted results in an Angular interface.",
    icon: UserCheck,
  },
  {
    id: "monitor",
    label: "Monitor",
    tech: "Prometheus, Grafana",
    title: "The models are monitored",
    detail: "Prometheus and Grafana track how the models and the pipeline behave in production.",
    icon: Activity,
  },
];

const STEP_MS = 1700;
const EASE = [0.22, 1, 0.36, 1] as const;

export function PipelineDemo() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  // null = follow the default: play, unless the visitor prefers reduced motion.
  const [playChoice, setPlayChoice] = useState<boolean | null>(null);

  const playing = playChoice ?? !reduceMotion;
  const running = playing && inView;
  const last = stages.length - 1;

  useEffect(() => {
    if (!running) return;
    const delay = active === last ? STEP_MS * 2 : STEP_MS;
    const id = window.setTimeout(() => setActive((a) => (a >= last ? 0 : a + 1)), delay);
    return () => window.clearTimeout(id);
  }, [running, active, last]);

  const progress = active / last;

  const selectStage = (index: number) => {
    setActive(index);
    setPlayChoice(false);
  };

  return (
    <section
      ref={ref}
      aria-labelledby="pipeline-heading"
      className="overflow-hidden rounded-xl border bg-card"
    >
      <div className="flex items-center justify-between gap-4 border-b px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <h2 id="pipeline-heading" className="font-sans text-[0.9375rem] font-semibold">
            Invoice reading pipeline
          </h2>
          <p className="text-[0.8125rem] text-muted-foreground">
            The MLOps platform I designed at TALYS, summer 2026
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setPlayChoice(!playing)}
          className="shrink-0 text-muted-foreground hover:text-foreground"
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          <span>{playing ? "Pause" : "Play"}</span>
          <span className="sr-only"> the pipeline animation</span>
        </Button>
      </div>

      <div className="diagram-canvas px-4 py-6 sm:px-6 md:py-10">
        <div className="relative">
          {/* Rails: vertical on phones, horizontal from md. Centered on the 44px stage icons. */}
          <div
            aria-hidden="true"
            className="absolute bottom-[22px] left-[21px] top-[22px] w-0.5 bg-border md:hidden"
          >
            <m.div
              className="absolute inset-0 origin-top bg-primary"
              initial={false}
              animate={{ scaleY: progress }}
              transition={{ duration: 0.6, ease: EASE }}
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-[21px] hidden h-0.5 bg-border md:block"
          >
            <m.div
              className="absolute inset-0 origin-left bg-primary"
              initial={false}
              animate={{ scaleX: progress }}
              transition={{ duration: 0.6, ease: EASE }}
            />
          </div>

          <ol className="relative grid grid-cols-1 gap-3 md:grid-cols-5 md:gap-0">
            {stages.map((stage, i) => {
              const state = i < active ? "done" : i === active ? "active" : "next";
              const Icon = stage.icon;
              return (
                <li key={stage.id}>
                  <button
                    type="button"
                    onClick={() => selectStage(i)}
                    aria-pressed={i === active}
                    className="group flex w-full items-center gap-4 rounded-lg text-left md:flex-col md:gap-3 md:px-2 md:text-center"
                  >
                    <span
                      className={cn(
                        "relative flex size-11 shrink-0 items-center justify-center rounded-full border-2 transition-[background-color,border-color,color,box-shadow] duration-300",
                        state === "active" &&
                          "border-primary bg-primary text-primary-foreground shadow-[0_0_0_6px_hsl(var(--primary)/0.14)]",
                        state === "done" && "border-primary bg-card text-primary",
                        state === "next" &&
                          "border-border bg-card text-muted-foreground group-hover:border-primary/60",
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block text-[0.9375rem] font-semibold transition-colors",
                          state === "next" ? "text-muted-foreground" : "text-foreground",
                        )}
                      >
                        {stage.label}
                      </span>
                      <span className="block text-[0.8125rem] text-muted-foreground">
                        {stage.tech}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        {/* Every description occupies the same grid cell, so the panel keeps the height of the
            longest one and the page never shifts while the animation plays. */}
        <div className="grid" aria-live={playing ? "off" : "polite"}>
          {stages.map((stage, i) => (
            <m.div
              key={stage.id}
              className={cn("[grid-area:1/1]", i !== active && "invisible")}
              aria-hidden={i !== active}
              initial={false}
              animate={{ opacity: i === active ? 1 : 0, y: i === active ? 0 : 4 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <p className="font-medium">{stage.title}</p>
              <p className="mt-0.5 max-w-prose text-[0.9375rem] text-muted-foreground">
                {stage.detail}
              </p>
            </m.div>
          ))}
        </div>
        <Link
          href="/experience#talys"
          className="link-underline shrink-0 text-[0.9375rem] font-medium"
        >
          Read about this internship
        </Link>
      </div>
    </section>
  );
}

import { ChevronDown, ChevronRight } from "lucide-react";

import type { FlowStage } from "@/content/projects";
import { cn } from "@/lib/utils";

type FlowDiagramProps = {
  caption: string;
  stages: FlowStage[];
  className?: string;
};

/** A static left-to-right (top-to-bottom on phones) diagram of how a system works. */
export function FlowDiagram({ caption, stages, className }: FlowDiagramProps) {
  return (
    <figure className={cn("diagram-canvas rounded-lg border bg-muted/50 p-4 sm:p-5", className)}>
      <ol className="flex flex-col items-stretch md:flex-row">
        {stages.map((stage, i) => (
          <li key={stage.label} className="flex flex-col items-center md:flex-1 md:flex-row">
            <div className="w-full rounded-md border bg-card px-3 py-2.5 md:h-full">
              <p className="text-sm font-semibold leading-snug">{stage.label}</p>
              <p className="mt-0.5 text-[0.8125rem] leading-snug text-muted-foreground">
                {stage.detail}
              </p>
            </div>
            {i < stages.length - 1 ? (
              <span aria-hidden="true" className="flex shrink-0 items-center text-primary">
                <ChevronDown className="my-1 size-4 md:hidden" />
                <ChevronRight className="mx-1 hidden size-4 md:block" />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-[0.8125rem] text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

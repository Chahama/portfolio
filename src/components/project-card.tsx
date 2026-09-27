import { ArrowUpRight } from "lucide-react";

import { GithubIcon } from "@/components/icons";
import { FlowDiagram } from "@/components/flow-diagram";
import { TechTags } from "@/components/tech-tags";
import { Button } from "@/components/ui/button";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  const { repo, demo } = project.links ?? {};

  return (
    <article
      id={project.id}
      aria-labelledby={`${project.id}-title`}
      className="rounded-xl border bg-card p-5 sm:p-8"
    >
      <header>
        {project.period ? (
          <p className="text-sm font-medium text-muted-foreground">{project.period}</p>
        ) : null}
        <h2
          id={`${project.id}-title`}
          className="mt-1 font-display text-2xl font-semibold tracking-tight md:text-3xl"
        >
          {project.title}
        </h2>
        <p className="mt-3 max-w-prose text-lead text-muted-foreground">{project.summary}</p>
      </header>

      <FlowDiagram
        caption={project.flow.caption}
        stages={project.flow.stages}
        className="mt-6 md:mt-8"
      />

      <div className="mt-6 grid gap-8 md:mt-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <h3 className="font-sans text-base font-semibold">What it does</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-5">
          <h3 className="font-sans text-base font-semibold">Built with</h3>
          <TechTags
            items={project.stack}
            label={`Technologies used in ${project.title}`}
            className="mt-3"
          />
          {repo || demo ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {repo ? (
                <Button asChild variant="outline" size="sm">
                  <a href={repo} target="_blank" rel="noopener noreferrer">
                    <GithubIcon />
                    Source code
                    <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                  </a>
                </Button>
              ) : null}
              {demo ? (
                <Button asChild variant="outline" size="sm">
                  <a href={demo} target="_blank" rel="noopener noreferrer">
                    <ArrowUpRight aria-hidden="true" />
                    Live demo
                    <span className="sr-only"> of {project.title} (opens in a new tab)</span>
                  </a>
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

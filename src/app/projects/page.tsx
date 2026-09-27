import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects",
  description: `Projects by ${profile.fullName}: an automated Git-to-Kubernetes deployment platform with Kafka, and a freelancer matching platform with machine learning recommendations.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        lead={
          <>
            Systems I designed and built alongside my studies. For the invoice-reading MLOps
            platform, see{" "}
            <Link href="/experience#talys" className="link-underline text-foreground">
              my internship at TALYS
            </Link>
            .
          </>
        }
      />
      <div className="container grid gap-8 md:gap-10">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i === 0 ? 0 : 0.05}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </>
  );
}

import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { PageHeader } from "@/components/page-header";
import { TechTags } from "@/components/tech-tags";
import { profile } from "@/content/profile";
import { skillCategories } from "@/content/skills";
import { pageMetadata } from "@/lib/seo";
import { getSkillEvidence } from "@/lib/skills";

export const metadata = pageMetadata({
  title: "Skills",
  description: `Technical skills of ${profile.fullName} in machine learning, MLOps, backend, DevOps, frontend and databases, with the projects where each one was used.`,
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        title="Skills"
        lead="The tools I work with, grouped by where they sit in a system. Each one links to the internship or project where I used it."
      />

      <div className="container">
        {skillCategories.map((category) => {
          const skills = category.skills.map((skill) => ({
            ...skill,
            evidence: getSkillEvidence(skill),
          }));
          const applied = skills.filter((s) => s.evidence.length > 0);
          const other = skills.filter((s) => s.evidence.length === 0);
          const headingId = `${category.id}-heading`;

          return (
            <Reveal
              as="section"
              key={category.id}
              aria-labelledby={headingId}
              className="grid gap-6 border-t py-10 md:grid-cols-12 md:py-14"
            >
              <div className="md:col-span-4">
                <h2 id={headingId} className="font-display text-2xl font-semibold tracking-tight">
                  {category.name}
                </h2>
                <p className="mt-2 text-muted-foreground">{category.description}</p>
              </div>

              <div className="md:col-span-8">
                {applied.length > 0 ? (
                  <ul className="divide-y rounded-lg border bg-card">
                    {applied.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex flex-col gap-1 px-4 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                      >
                        <span className="font-semibold">{skill.name}</span>
                        <span className="text-[0.9375rem] text-muted-foreground sm:text-right">
                          Used in{" "}
                          {skill.evidence.map((e, i) => (
                            <span key={e.id}>
                              {i > 0 ? (i === skill.evidence.length - 1 ? " and " : ", ") : null}
                              <Link href={e.href} className="link-underline text-foreground">
                                {e.label}
                              </Link>
                            </span>
                          ))}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {other.length > 0 ? (
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-[0.9375rem] text-muted-foreground">Also worked with</span>
                    <TechTags
                      items={other.map((s) => s.name)}
                      label={`More ${category.name} skills`}
                    />
                  </div>
                ) : null}
              </div>
            </Reveal>
          );
        })}

        <Reveal
          as="section"
          aria-labelledby="languages-heading"
          className="grid gap-6 border-t py-10 md:grid-cols-12 md:py-14"
        >
          <div className="md:col-span-4">
            <h2
              id="languages-heading"
              className="font-display text-2xl font-semibold tracking-tight"
            >
              Languages
            </h2>
            <p className="mt-2 text-muted-foreground">Comfortable working in all three.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3 md:col-span-8">
            {profile.languages.map((l) => (
              <li key={l.name} className="rounded-lg border bg-card px-4 py-3.5">
                <span className="block font-semibold">{l.name}</span>
                <span className="block text-[0.9375rem] text-muted-foreground">{l.level}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </>
  );
}

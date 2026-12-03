import Link from "next/link";
import { Download } from "lucide-react";

import { PipelineDemo } from "@/components/home/pipeline-demo";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/page-header";
import { TechTags } from "@/components/tech-tags";
import { Button } from "@/components/ui/button";
import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillCategories } from "@/content/skills";
import { publicAsset } from "@/lib/public-assets";
import { formatList } from "@/lib/utils";

export default function HomePage() {
  // The button appears once public/cv.pdf exists (see src/content/profile.ts).
  const resumeUrl = publicAsset(profile.resumeUrl);
  const [latestExperience] = experiences;
  const currentStudies = education.find((e) => e.current) ?? education[0];

  const recentWork = [
    ...(latestExperience
      ? [
          {
            id: latestExperience.id,
            href: `/experience#${latestExperience.id}`,
            context: latestExperience.company,
            period: latestExperience.period,
            title: latestExperience.title,
            summary: latestExperience.summary,
            stack: latestExperience.stack,
          },
        ]
      : []),
    ...projects.map((p) => ({
      id: p.id,
      href: `/projects#${p.id}`,
      context: "Project",
      period: p.period,
      title: p.title,
      summary: p.summary,
      stack: p.stack,
    })),
  ];

  const facts = [
    {
      term: "Studying",
      detail: currentStudies
        ? `${currentStudies.school}, ${currentStudies.period}`
        : profile.school,
    },
    { term: "Focus", detail: profile.specialization },
    { term: "Based in", detail: profile.location },
    { term: "Languages", detail: formatList(profile.languages.map((l) => l.name)) },
  ];

  return (
    <>
      <section aria-labelledby="intro-heading" className="container pt-10 sm:pt-14 md:pt-20">
        <h1
          id="intro-heading"
          className="font-display text-[clamp(2.75rem,10.5vw,8.5rem)] font-bold leading-[0.88] tracking-[-0.025em] [font-stretch:86%] md:text-[clamp(3rem,8.6vw,8.5rem)]"
        >
          <span className="block">{profile.givenName}</span>
          <span className="block">{profile.familyName}</span>
        </h1>

        {/* Side by side only from xl: the three actions need ~500px on one row. */}
        <div className="mt-8 grid gap-8 md:mt-10 xl:grid-cols-12 xl:items-end">
          <p className="max-w-prose text-lead text-muted-foreground md:text-xl md:leading-relaxed xl:col-span-6">
            <span className="text-foreground">
              {profile.specialization} student at{" "}
              <span className="whitespace-nowrap">{profile.school}</span>.
            </span>{" "}
            {profile.tagline}
          </p>
          <div className="flex flex-wrap gap-3 xl:col-span-6 xl:justify-end">
            <Button asChild size="lg">
              <Link href="/projects">See my projects</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact me</Link>
            </Button>
            {resumeUrl ? (
              <Button asChild size="lg" variant="outline">
                <a href={resumeUrl} download>
                  <Download aria-hidden="true" />
                  Download CV
                </a>
              </Button>
            ) : null}
          </div>
        </div>

        <div className="mt-12 animate-fade-in [animation-delay:120ms] md:mt-16">
          <PipelineDemo />
        </div>
      </section>

      <section aria-labelledby="availability-heading" className="container mt-24 md:mt-32">
        <Reveal className="grid gap-10 border-t pt-10 md:grid-cols-12 md:pt-14">
          <div className="md:col-span-7">
            <h2
              id="availability-heading"
              className="font-display text-3xl font-semibold tracking-tight md:text-4xl"
            >
              {profile.availability.headline}
            </h2>
            <p className="mt-4 max-w-prose text-lead text-muted-foreground">
              {profile.availability.detail}
            </p>
            <Link href="/about" className="link-underline mt-6 inline-block font-medium">
              More about me
            </Link>
          </div>
          <dl className="grid grid-cols-1 gap-6 min-[420px]:grid-cols-2 md:col-span-5">
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt className="text-sm text-muted-foreground">{fact.term}</dt>
                <dd className="mt-1 font-medium">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section aria-labelledby="work-heading" className="container mt-24 md:mt-32">
        <Reveal>
          <SectionHeading
            id="work-heading"
            title="Recent work"
            description="An internship in production machine learning, and three projects in microservices, deployment automation and recommendation."
            action={
              <Link href="/projects" className="link-underline shrink-0 font-medium">
                All projects
              </Link>
            }
          />
        </Reveal>
        <ul className="mt-10 border-t">
          {recentWork.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.06} className="relative border-b">
              <div className="grid gap-3 py-7 md:grid-cols-12 md:gap-6 md:py-8">
                <p className="text-sm text-muted-foreground md:col-span-3 md:pt-1.5">
                  <span className="block font-medium text-foreground">{item.context}</span>
                  {item.period ? <span className="block">{item.period}</span> : null}
                </p>
                <div className="md:col-span-6">
                  <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                    <Link
                      href={item.href}
                      className="transition-colors after:absolute after:inset-0 after:rounded-md hover:text-primary focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-prose text-muted-foreground">{item.summary}</p>
                </div>
                <TechTags
                  items={item.stack.slice(0, 4)}
                  variant="subtle"
                  className="md:col-span-3 md:justify-end md:pt-1.5"
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="toolbox-heading" className="container mt-24 md:mt-32">
        <Reveal>
          <SectionHeading
            id="toolbox-heading"
            title="Toolbox"
            description="Grouped by where each tool sits in a system."
            action={
              <Link href="/skills" className="link-underline shrink-0 font-medium">
                Where I used each skill
              </Link>
            }
          />
        </Reveal>
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <Reveal key={category.id} delay={(i % 3) * 0.06}>
              <h3 className="border-t pt-4 font-sans text-base font-semibold">{category.name}</h3>
              <TechTags
                items={category.skills.map((s) => s.name)}
                label={`${category.name} skills`}
                className="mt-4"
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="contact-heading" className="container mt-24 md:mt-32">
        <Reveal className="rounded-xl border bg-card p-6 sm:p-10 md:flex md:items-end md:justify-between md:gap-10">
          <div>
            <h2
              id="contact-heading"
              className="font-display text-3xl font-semibold tracking-tight md:text-4xl"
            >
              Working on something I could help with?
            </h2>
            <p className="mt-3 max-w-prose text-muted-foreground">
              Tell me about the internship or project. You can also email me at{" "}
              <a href={`mailto:${profile.email}`} className="link-underline text-foreground">
                {profile.email}
              </a>
              .
            </p>
          </div>
          <Button asChild size="lg" className="mt-6 shrink-0 md:mt-0">
            <Link href="/contact">Send me a message</Link>
          </Button>
        </Reveal>
      </section>
    </>
  );
}

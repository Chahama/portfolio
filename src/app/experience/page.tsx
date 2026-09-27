import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { PageHeader, SectionHeading } from "@/components/page-header";
import { TechTags } from "@/components/tech-tags";
import { Timeline, TimelineItem } from "@/components/timeline/timeline";
import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Experience",
  description: `Internships of ${profile.fullName}: MLOps and computer vision at TALYS, mobile development at Tagamuta Valley, and web development training at INNOVUP.`,
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        title="Experience"
        lead="Three internships, from web development training and a mobile app to designing a machine learning platform that runs in production."
      />

      <section aria-labelledby="internships-heading" className="container">
        <h2 id="internships-heading" className="sr-only">
          Internships
        </h2>
        <Timeline label="Internships">
          {experiences.map((job) => (
            <TimelineItem key={job.id} id={job.id} period={job.period}>
              <p className="font-medium">
                {job.company}
                <span className="font-normal text-muted-foreground">
                  , {job.kind.toLowerCase()}
                </span>
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight md:text-[1.75rem] md:leading-tight">
                {job.title}
              </h3>
              <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <TechTags
                items={job.stack}
                label={`Technologies used at ${job.company}`}
                className="mt-5"
              />
            </TimelineItem>
          ))}
        </Timeline>
      </section>

      <section aria-labelledby="academic-heading" className="container mt-24 md:mt-32">
        <Reveal>
          <SectionHeading
            id="academic-heading"
            title="Academic path"
            description="The degrees behind this experience."
            action={
              <Link href="/about#education-heading" className="link-underline shrink-0 font-medium">
                More on my education
              </Link>
            }
          />
        </Reveal>
        <Timeline label="Academic path" className="mt-12">
          {education.map((item) => (
            <TimelineItem key={item.id} period={item.period} current={item.current}>
              <h3 className="font-display text-xl font-semibold tracking-tight">{item.degree}</h3>
              <p className="mt-1 text-muted-foreground">{item.school}</p>
            </TimelineItem>
          ))}
        </Timeline>
      </section>
    </>
  );
}

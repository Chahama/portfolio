import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { PageHeader, SectionHeading } from "@/components/page-header";
import { Timeline, TimelineItem } from "@/components/timeline/timeline";
import { Button } from "@/components/ui/button";
import { education } from "@/content/education";
import { profile } from "@/content/profile";
import { publicAsset } from "@/lib/public-assets";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${profile.fullName}: ${profile.specialization.toLowerCase()} student at ${profile.school}, education and what I'm looking for.`,
  path: "/about",
});

export default function AboutPage() {
  // Hidden until the files are added to /public (see src/content/profile.ts).
  const photo = publicAsset(profile.photo);
  const resumeUrl = publicAsset(profile.resumeUrl);

  return (
    <>
      <PageHeader
        title="About me"
        lead={`${profile.specialization} student at ${profile.school}, focused on machine learning systems that run in production.`}
      />

      <section aria-label="Profile" className="container">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="space-y-5 text-lead leading-relaxed md:col-span-7">
            <p>{profile.summary}</p>
            <p className="text-muted-foreground">
              My path started with a bachelor&apos;s degree in information technology at the Higher
              Institute of Technological Studies of Siliana. Along the way I trained in full-stack
              web development at INNOVUP, then built a mobile application for a dental clinic during
              my end-of-studies internship at Tagamuta Valley. At TEK-UP I moved toward artificial
              intelligence: in summer 2026 I designed an MLOps platform at TALYS that reads invoices
              automatically, with a human review step and model monitoring.
            </p>
          </Reveal>

          <Reveal as="div" delay={0.08} className="md:col-span-5">
            <aside aria-label="Quick facts" className="rounded-xl border bg-card p-6">
              {photo ? (
                <Image
                  src={photo}
                  alt={`Portrait of ${profile.fullName}`}
                  width={640}
                  height={640}
                  sizes="(min-width: 768px) 360px, 100vw"
                  className="mb-6 aspect-square w-full rounded-lg object-cover"
                />
              ) : null}
              <dl className="grid gap-5">
                {profile.availability.open ? (
                  <div>
                    <dt className="text-sm text-muted-foreground">Availability</dt>
                    <dd className="mt-1 font-medium">{profile.availability.headline}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-sm text-muted-foreground">Currently</dt>
                  <dd className="mt-1 font-medium">
                    {profile.studyYear}, {profile.school}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Specialization</dt>
                  <dd className="mt-1 font-medium">{profile.specialization}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Based in</dt>
                  <dd className="mt-1 font-medium">{profile.location}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Languages</dt>
                  <dd className="mt-1">
                    <ul className="grid gap-1">
                      {profile.languages.map((l) => (
                        <li key={l.name} className="flex justify-between gap-4">
                          <span className="font-medium">{l.name}</span>
                          <span className="text-muted-foreground">{l.level}</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
              {resumeUrl ? (
                <Button asChild variant="outline" className="mt-6 w-full">
                  <a href={resumeUrl} download>
                    <Download aria-hidden="true" />
                    Download CV
                  </a>
                </Button>
              ) : null}
            </aside>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="education-heading" className="container mt-24 md:mt-32">
        <Reveal>
          <SectionHeading
            id="education-heading"
            title="Education"
            description="From a mathematics baccalaureate to an engineering degree in software engineering and AI."
          />
        </Reveal>
        <Timeline label="Education" className="mt-12">
          {education.map((item) => (
            <TimelineItem key={item.id} id={item.id} period={item.period} current={item.current}>
              <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                {item.degree}
              </h3>
              <p className="mt-1 font-medium">
                {item.school}
                {item.location ? `, ${item.location}` : null}
              </p>
              {item.detail ? <p className="mt-2 text-muted-foreground">{item.detail}</p> : null}
            </TimelineItem>
          ))}
        </Timeline>
      </section>

      <section aria-labelledby="looking-heading" className="container mt-24 md:mt-32">
        <Reveal className="grid gap-6 border-t pt-10 md:grid-cols-12 md:pt-14">
          <h2
            id="looking-heading"
            className="font-display text-3xl font-semibold tracking-tight md:col-span-5 md:text-4xl"
          >
            What I&apos;m looking for
          </h2>
          <div className="md:col-span-7">
            <p className="text-lead font-medium">{profile.availability.headline}.</p>
            <p className="mt-2 max-w-prose text-lead text-muted-foreground">
              {profile.availability.detail}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/contact">Contact me</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/experience">See my experience</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

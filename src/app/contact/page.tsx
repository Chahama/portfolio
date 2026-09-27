import { Mail, MapPin } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { SocialIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/seo";
import { formatList } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Contact ${profile.fullName} about an end-of-studies internship (PFE), a role or a project.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        lead="Hiring for an end-of-studies internship, or want to talk about a project? Send me a message and I'll reply by email."
      />

      <div className="container grid gap-12 md:grid-cols-12">
        <section aria-labelledby="form-heading" className="md:col-span-7">
          <h2 id="form-heading" className="sr-only">
            Send a message
          </h2>
          <div className="rounded-xl border bg-card p-5 sm:p-8">
            <ContactForm fallbackEmail={profile.email} />
          </div>
        </section>

        <aside aria-labelledby="direct-heading" className="md:col-span-5">
          <h2 id="direct-heading" className="font-display text-2xl font-semibold tracking-tight">
            Other ways to reach me
          </h2>
          <ul className="mt-6 divide-y border-y">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-4 py-4 transition-colors"
              >
                <Mail className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm text-muted-foreground">Email</span>
                  <span className="block truncate font-medium group-hover:text-primary">
                    {profile.email}
                  </span>
                </span>
              </a>
            </li>
            {profile.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4 transition-colors"
                >
                  <SocialIcon icon={s.icon} className="size-5 shrink-0 text-primary" />
                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">{s.label}</span>
                    <span className="block truncate font-medium group-hover:text-primary">
                      {s.handle}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4 py-4">
              <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <span className="block text-sm text-muted-foreground">Based in</span>
                <span className="block font-medium">{profile.location}</span>
              </span>
            </li>
          </ul>
          <p className="mt-6 text-muted-foreground">
            I work in {formatList(profile.languages.map((l) => l.name))}. Write in whichever you
            prefer.
          </p>
        </aside>
      </div>
    </>
  );
}

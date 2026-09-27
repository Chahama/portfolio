import Link from "next/link";

import { SocialIcon } from "@/components/icons";
import { profile } from "@/content/profile";
import { navItems } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t md:mt-32">
      <div className="container grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-lg font-semibold tracking-tight">{profile.fullName}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {profile.specialization} student at {profile.school}
          </p>
          <a href={`mailto:${profile.email}`} className="link-underline mt-4 inline-block text-sm">
            {profile.email}
          </a>
        </div>

        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-2 md:col-span-3 md:justify-end">
          {profile.socials.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-10 items-center justify-center rounded-md border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                <SocialIcon icon={s.icon} className="size-[18px]" />
                <span className="sr-only">{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="container border-t py-6 text-sm text-muted-foreground">
        © {year} {profile.fullName}
      </div>
    </footer>
  );
}

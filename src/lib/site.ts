import { profile } from "@/content/profile";

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  // Provided automatically by Vercel at build and run time.
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercelUrl) return `https://${vercelUrl}`;

  return "http://localhost:3000";
}

export const siteConfig = {
  url: resolveSiteUrl(),
  name: profile.fullName,
  shortName: profile.familyName,
  description: `${profile.fullName}, ${profile.title.toLowerCase()} at ${profile.schoolShort} specializing in ${profile.specialization.toLowerCase()}. ${profile.tagline}`,
  locale: "en_US",
  keywords: [
    profile.fullName,
    "Software Engineering",
    "Artificial Intelligence",
    "MLOps",
    "Machine Learning",
    "Computer Vision",
    "OCR",
    "PFE internship",
    "End-of-studies internship",
    "TEK-UP",
    "Spring Boot",
    "Angular",
    "Kubernetes",
    "Tunisia",
  ],
} as const;

export const navItems = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
] as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

/** True when `pathname` is the nav item's page or one of its sub-pages. */
export function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

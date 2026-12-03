import { profile } from "@/content/profile";

/**
 * NEXT_PUBLIC_SITE_URL wins (e.g. a custom domain); otherwise the production URL from
 * profile.ts. Local and preview builds therefore also point canonical URLs at production,
 * which keeps search engines from indexing duplicates.
 */
function resolveSiteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim() || profile.siteUrl;
  return url.replace(/\/+$/, "");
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

/**
 * Personal details used across the site (hero, footer, metadata, contact page).
 * Edit this file first when customizing the portfolio.
 */

export type SocialLink = {
  label: string;
  href: string;
  /** Visible text, e.g. the username or address. */
  handle: string;
  icon: "github" | "linkedin" | "mail";
};

export const profile = {
  /** Full name, given names first. */
  fullName: "Mohamed Amine Chahem",
  familyName: "Chahem",
  givenName: "Mohamed Amine",

  title: "Software Engineering Student",
  specialization: "Software Engineering & Artificial Intelligence",
  school: "TEK-UP University",
  schoolShort: "TEK-UP",
  studyYear: "3rd year, engineering cycle",
  // TODO: confirm the city you want to show.
  location: "Tunis, Tunisia",

  /**
   * Production URL, without a trailing slash. Used for canonical URLs, sitemap.xml, robots.txt
   * and Open Graph metadata. The NEXT_PUBLIC_SITE_URL environment variable overrides it: set
   * that in Vercel (or change this value) when you connect a custom domain.
   */
  siteUrl: "https://portfolio-eight-gamma-j6glr40e5s.vercel.app",

  /** One-line positioning used in the hero and in SEO descriptions. */
  tagline:
    "I build machine learning systems that make it to production, from OCR pipelines to Kubernetes deployments.",

  summary:
    "Engineering student specializing in Software Engineering and Artificial Intelligence, with strong skills in software development, machine learning, computer vision and MLOps. Serious, motivated and analytical, I am looking for an end-of-studies internship (PFE) where I can apply my technical knowledge, deepen my expertise and contribute to innovative projects in an international environment.",

  /** What the visitor should know about availability (Home, About and Contact pages). */
  availability: {
    open: true,
    // TODO: confirm the duration and start date of your PFE.
    headline: "Available for a 6-month end-of-studies internship (PFE) starting February 2027",
    detail:
      "In software engineering, machine learning or MLOps. Open to international teams, on-site or remote.",
  },

  /**
   * Public email shown on the site and used as a fallback when the contact form
   * is not configured.
   */
  email: "chahama69@gmail.com",

  /**
   * CV download (Home hero and About page). The button only appears when the file exists,
   * so the site never shows a broken link. Set to null to remove the button entirely.
   */
  // TODO: add your CV as public/cv.pdf.
  resumeUrl: "/cv.pdf" as string | null,

  /**
   * Portrait on the About page (square, at least 640×640). Hidden until the file exists.
   */
  // TODO: add your photo as public/profile.jpg.
  photo: "/profile.jpg" as string | null,

  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Chahama",
      handle: "Chahama",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/amine-chahem-1055732a5",
      handle: "Amine Chahem",
      icon: "linkedin",
    },
  ] satisfies SocialLink[],

  languages: [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "Fluent" },
    { name: "English", level: "Professional" },
  ],
} as const;

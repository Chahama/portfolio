import type { MetadataRoute } from "next";

import { profile } from "@/content/profile";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: profile.familyName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F5F6F8",
    theme_color: "#4338CA",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}

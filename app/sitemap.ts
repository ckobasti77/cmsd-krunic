import type { MetadataRoute } from "next";

// TODO(owner): swap the domain with the canonical one (see SITE_URL in app/layout.tsx).
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/mohs-hirurgija", "/privatnost"].map((p) => ({
    url: `https://www.cmsd.rs${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
  }));
}

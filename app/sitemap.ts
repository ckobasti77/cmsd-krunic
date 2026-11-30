import type { MetadataRoute } from "next";

// TODO(owner): swap the domain with the canonical one (see SITE_URL in app/layout.tsx).
export default function sitemap(): MetadataRoute.Sitemap {
  // No hreflang / per-locale URLs on purpose: locale is a client-side toggle on a
  // single URL set (localStorage). Fake alternates would be worse than none; add
  // localized routes + hreflang only when translated URLs actually exist.
  return ["", "/mohs-hirurgija", "/privatnost"].map((p) => ({
    url: `https://www.cmsd.rs${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
  }));
}

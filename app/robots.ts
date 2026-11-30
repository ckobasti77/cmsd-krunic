import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // TODO(owner): swap the domain with the canonical one (see SITE_URL in app/layout.tsx).
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://www.cmsd.rs/sitemap.xml",
  };
}

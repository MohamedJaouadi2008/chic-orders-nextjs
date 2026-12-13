import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mylady.lovable.app";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/gestion-de-commande-3xCCM21/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

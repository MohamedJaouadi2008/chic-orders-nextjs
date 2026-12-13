import type { MetadataRoute } from "next";
import { supabaseServer } from "@/integrations/supabase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mylady.lovable.app";
  const { data: products } = await supabaseServer
    .from("products")
    .select("slug, updated_at")
    .eq("is_active", true);

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/boutique`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...(products || []).map((product) => ({
      url: `${baseUrl}/produit/${product.slug}`,
      lastModified: product.updated_at ? new Date(product.updated_at) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}

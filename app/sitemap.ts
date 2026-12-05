import type { MetadataRoute } from "next";
import { industries, services } from "@/content/site";
import { isPublicCompanySite, siteOrigin } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublicCompanySite()) return [];

  const paths = [
    "/", "/about", "/solutions", "/industries", "/jobs", "/hire-workforce",
    "/career", "/contact", "/candidate-support", "/privacy",
    ...industries.map(({ slug }) => `/industries/${slug}`),
    ...services.map(({ slug }) => `/solutions/${slug}`),
  ];

  return paths.map(path => ({ url: new URL(path, siteOrigin).href }));
}

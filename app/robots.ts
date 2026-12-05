import type { MetadataRoute } from "next";
import { isPublicCompanySite, siteOrigin } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  if (!isPublicCompanySite()) return { rules: { userAgent: "*", disallow: "/" } };

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/staging", "/design-preview"] },
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}

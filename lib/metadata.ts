import type { Metadata } from "next";
import { isDemo } from "@/content/site";

export const siteTitle = "ARMS Talent Partners";
export const siteDescription = "Workforce sourcing, deployment, attendance coordination and payroll support — connecting businesses with people and people with opportunities.";
export const siteOrigin = "https://armstalentpartners.com";

export function isPublicCompanySite() {
  return process.env.NEXT_PUBLIC_SITE_LAUNCH_READY === "true"
    && process.env.ARMS_PRIVATE_STAGING !== "true"
    && !isDemo;
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    ...(isPublicCompanySite() ? { alternates: { canonical: path } } : {}),
  };
}

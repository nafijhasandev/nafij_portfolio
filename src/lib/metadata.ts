import type { Metadata } from "next";
import { profile, type Project } from "@/content/portfolio";

const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
  : undefined);

export function pageMetadata(project?: Project): Metadata {
  const label = project?.sample ? "Sample project · " : "";
  const title = project
    ? label + project.title + " | " + profile.name
    : profile.name + " | " + profile.role;
  const description = project ? label + project.problem : profile.description;
  const path = project ? "/projects/" + project.slug : "/";
  const url = origin ? new URL(path, origin) : undefined;
  return {
    metadataBase: new URL(origin || "http://localhost:3000"),
    title,
    description,
    authors: [{ name: profile.name }],
    alternates: url ? { canonical: url } : undefined,
    openGraph: { type: "website", siteName: profile.name, title, description, url },
    twitter: { card: "summary_large_image", title, description },
  };
}

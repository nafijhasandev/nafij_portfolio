import type { Metadata } from "next";
import { profile, type Project } from "@/content/portfolio";
import { sitePath } from "./site-path";

const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
  : undefined);

export function pageMetadata(project?: Project): Metadata {
  const title = project
    ? project.title + " | " + profile.name
    : profile.name + " (nafijhasandev) | " + profile.role;
  const description = project?.summary ??
    "Nafij Hasan, also known as nafijhasan and nafijhasandev, creator of nafij_portfolio. " +
    profile.description;
  const path = project ? "/projects/" + project.slug : "/";
  const url = origin ? new URL(sitePath(path), origin).href : undefined;
  const image = new URL(sitePath("/opengraph-image.png"), origin || "http://localhost:3000").href;
  return {
    metadataBase: new URL(sitePath("/"), origin || "http://localhost:3000"),
    title,
    description,
    authors: [{ name: profile.name }],
    robots: { index: true, follow: true },
    alternates: url ? { canonical: url } : undefined,
    openGraph: { type: "website", siteName: profile.name, title, description, url,
      images: [{ url: image, width: 1200, height: 630, alt: profile.name }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

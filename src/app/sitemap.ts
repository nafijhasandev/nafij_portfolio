import type { MetadataRoute } from "next";
import { projects } from "@/content/portfolio";
import { sitePath } from "@/lib/site-path";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL
    ? new URL(sitePath("/"), process.env.SITE_URL)
    : new URL("https://nafijhasandev.github.io/nafij_portfolio/");
  return ["", ...projects.map(project => "projects/" + project.slug + "/")]
    .map(path => ({ url: new URL(path, base).href }));
}

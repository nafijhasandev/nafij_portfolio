import type { MetadataRoute } from "next";
import { projects } from "@/content/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = new URL(process.env.SITE_URL || "https://nafijhasandev.github.io/");
  return ["", ...projects.map(project => "projects/" + project.slug + "/")]
    .map(path => ({ url: new URL(path, base).href }));
}

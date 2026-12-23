import type { NextConfig } from "next";

const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/nafij_portfolio" : "";

const config: NextConfig = {
  ...(pages ? { output: "export", trailingSlash: true, distDir: ".next-pages" } : {}),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  devIndicators: false,
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
};

export default config;

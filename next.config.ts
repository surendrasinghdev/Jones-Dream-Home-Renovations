import type { NextConfig } from "next";

// GitHub Pages serves the site from the repository name. On a real domain, build with NEXT_PUBLIC_BASE_PATH="" .
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/Jones-Dream-Home-Renovations";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
export default config;

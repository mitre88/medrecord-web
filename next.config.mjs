import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root to this project (multiple lockfiles exist on disk).
  outputFileTracingRoot: path.resolve(process.cwd()),
  // Static export — produces a fully static `out/` directory.
  // Works identically on Vercel and GitHub Pages (the reviewer-facing
  // Privacy / Support URLs must stay live regardless of host).
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Allow overriding the base path for GitHub Pages project sites
  // (e.g. /medrecord-web). Empty by default for root domains / Vercel.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  reactStrictMode: true,
};

export default nextConfig;

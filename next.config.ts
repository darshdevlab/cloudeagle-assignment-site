import type { NextConfig } from "next";

// Static export: every page is prerendered HTML; media is served from /public locally and from Vercel Blob in production.
const nextConfig: NextConfig = { output: "export", trailingSlash: false, images: { unoptimized: true } };
export default nextConfig;

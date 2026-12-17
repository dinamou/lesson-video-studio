import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@lesson-video-studio/video-schema"],
  // These packages use Node-only tooling and inspect their own runtime files.
  // Keeping them external prevents Next's browser-oriented webpack parser from
  // traversing esbuild's declaration files (main.d.ts) during the app build.
  serverExternalPackages: ["@remotion/bundler", "@remotion/renderer", "esbuild"]
};

export default nextConfig;

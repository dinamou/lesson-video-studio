import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  transpilePackages: ["@lesson-video-studio/video-schema"],
  serverExternalPackages: ["@remotion/renderer", "@remotion/bundler"]
};
export default nextConfig;

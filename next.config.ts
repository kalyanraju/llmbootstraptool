import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/llmbootstrap",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;

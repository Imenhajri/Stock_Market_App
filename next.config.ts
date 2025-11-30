import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  turbopack: {
    // Ensure Turbopack treats this project folder as the root, avoiding
    // confusion with other lockfiles in parent directories.
    root: __dirname,
  },
};

export default nextConfig;

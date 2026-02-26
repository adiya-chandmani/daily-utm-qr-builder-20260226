import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Prevent Next from accidentally treating a parent folder as the monorepo root.
    root: __dirname,
  },
};

export default nextConfig;

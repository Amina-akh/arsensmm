import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    /** Явный корень проекта при нескольких lockfile в родительских папках */
    root: process.cwd(),
  },
};

export default nextConfig;

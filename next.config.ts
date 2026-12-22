import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Office colleagues open the dev server by this PC's LAN address.
  allowedDevOrigins: ["192.168.1.16"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

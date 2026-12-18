import type { NextConfig } from "next";

// Production photos live on our own domain. R2_PUBLIC_URL adds the bucket
// for the current environment, such as the r2.dev bucket in development.
const photoHosts = [
  ...new Set(["https://media.hatchhavenacres.com", process.env.R2_PUBLIC_URL]),
].filter((host): host is string => !!host);

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  images: {
    remotePatterns: photoHosts.map((host) => new URL(`${host}/products/**`)),
  },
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

import type { NextConfig } from "next";

// Production photos live on our own domain. R2_PUBLIC_URL adds the bucket
// for the current environment, such as the r2.dev bucket in development.
const photoHosts = [
  ...new Set(["https://media.hatchhavenacres.com", process.env.R2_PUBLIC_URL]),
].filter((host): host is string => !!host);

// Old hatchhavenacres.com addresses, so links and search rankings carry over.
// These slugs were misspelled on the old site and are fixed in the new catalog.
const renamedProducts = {
  "black-swanaustrarian-swan": "black-swan",
  "colbalt-blue-indian-ringneck": "cobalt-blue-indian-ringneck",
  "golden-patridge-brahma": "golden-partridge-brahma",
  "red-buorbon-turkey": "red-bourbon-turkey",
  cupuchine: "capuchine",
  // Duplicates of the pair listings, now deleted.
  jacobin: "jacobin-pigeon-pair-hh-brd-001",
  "buff-brahma": "buff-brahma-chicken-pair-hh-bra-001",
  "golden-sebright-bantam": "golden-sebright-bantam-pair-hh-seb-002",
};

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      ...Object.entries(renamedProducts).map(([from, to]) => ({
        source: `/products/${from}`,
        destination: `/catalog/${to}`,
        permanent: true,
      })),
      {
        source: "/products",
        destination: "/catalog?category=bird",
        permanent: true,
      },
      {
        source: "/products/:slug",
        destination: "/catalog/:slug",
        permanent: true,
      },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  images: {
    remotePatterns: photoHosts.map((host) => new URL(`${host}/products/**`)),
    // unoptimized: true,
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

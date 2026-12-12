import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // This URL drew search impressions but no such guide exists;
        // send it to the insurance tool it was clearly looking for.
        source: "/guide/trip-cancellation-insurance-canada",
        destination: "/travel-insurance",
        permanent: true,
      },
    ];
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

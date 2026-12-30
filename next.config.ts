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
      {
        // Search results point at /destinations/cuba, but the Cuba
        // guide lives under /country — send visitors to the real page.
        source: "/destinations/cuba",
        destination: "/country/cuba",
        permanent: true,
      },
      {
        // Same pattern: "eta uk" / "uk eta" search results point at
        // /destinations/united-kingdom, but the UK guide lives under
        // /country — send visitors to the real page instead of a 404.
        source: "/destinations/united-kingdom",
        destination: "/country/united-kingdom",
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

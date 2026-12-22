import type { NextConfig } from "next";

// Images are cached for 1 hour so they are not re-fetched unnecessarily.
const IMAGE_CACHE_SECONDS = 60 * 60;

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    // Cache optimized /_next/image responses (and disk cache) for 1 hour.
    minimumCacheTTL: IMAGE_CACHE_SECONDS,
  },
  async headers() {
    return [
      {
        // Static assets in /public/assets (project screenshots, icons, etc.)
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${IMAGE_CACHE_SECONDS}, must-revalidate`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;

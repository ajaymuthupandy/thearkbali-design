import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the dev-mode "N" badge — it floats over the bottom-left of the footer
  devIndicators: false,
  images: {
    // Fewer widths = fewer resized copies for Vercel to generate and cache (default list goes up to 3840px)
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [128, 256, 384],
    // Photos never change under the same file name, so keep resized copies for 31 days
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;

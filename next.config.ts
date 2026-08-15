import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow local images from public directory
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
  },
  // Suppress hydration warnings for theme script
  reactStrictMode: true,
  devIndicators: false,
};

export default nextConfig;

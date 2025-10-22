import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
      // Add your Medusa backend domain when ready
      // {
      //   protocol: 'https',
      //   hostname: 'your-medusa-backend.com',
      // },
    ],
  },
};

export default nextConfig;

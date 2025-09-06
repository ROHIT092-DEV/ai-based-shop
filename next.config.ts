import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn-icons-png.flaticon.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // (if you also use Unsplash logos)
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com', // (if you use Cloudinary)
      },
    ],
  },
};

export default nextConfig;

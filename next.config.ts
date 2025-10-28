import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   images: {
    domains: [
      "images.unsplash.com", // Unsplash images
      "plus.unsplash.com",   // (Optional: another Unsplash CDN)
      "cdn.pixabay.com",
      "source.unsplash.com"
    // (Optional: if you use Pixabay)
    ],
  },
};

export default nextConfig;

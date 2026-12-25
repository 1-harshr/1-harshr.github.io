import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages become folders with an index.html, so GitHub Pages finds /peakbud with or without the last slash.
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;

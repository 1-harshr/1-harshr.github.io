/** @type {import("next").NextConfig} */
const nextConfig = {
  // Pages become folders with an index.html, so GitHub Pages finds /peakbud with or without the last slash.
  // Keep this file .mjs: the deploy step (actions/configure-pages) doesn't read a .ts config and would replace it.
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;

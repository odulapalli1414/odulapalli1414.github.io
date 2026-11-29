import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export so GitHub Pages can host the site
  output: "export",
  images: { unoptimized: true },
  // Tailwind v4 runs through the Turbopack loader in this project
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

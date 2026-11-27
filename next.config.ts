import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: {
    // Serve pre-optimized public files without the Next.js image server.
    unoptimized: true,
    qualities: [75, 80, 85, 90],
  },
};

export default nextConfig;

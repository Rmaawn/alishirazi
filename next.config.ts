import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Small, self-contained production image for Docker / self-hosting.
  output: "standalone",
  // Self-hosted, Iran-resilient: no remote image domains by default.
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Allow importing GLB/GLTF as URLs when needed (handled by R3F loaders from /public).
  experimental: {
    optimizePackageImports: ["framer-motion", "@react-three/drei"],
  },
};

export default withNextIntl(nextConfig);

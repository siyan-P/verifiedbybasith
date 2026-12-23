import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: {
    deviceSizes: [320, 480, 640, 768, 1024, 1440, 1920],
    qualities: [75, 85],
    imageSizes: [160, 240],
  },
};

export default config;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
    ],
  },
  webpack(config) {
    // Return plain string URLs for local image imports used in <img> tags
    const fileLoaderRule = config.module.rules.find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (rule: any) => rule.test && rule.test.test?.(".svg")
    );
    void fileLoaderRule;
    return config;
  },
};

export default nextConfig;

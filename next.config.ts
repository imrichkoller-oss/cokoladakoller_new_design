import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.DOCKER_BUILD === "1" ? { output: "standalone" } : {}),
  allowedDevOrigins: [
    "new.cokoladakoller.sk",
    "test.cokoladakoller.sk",
    "cokoladakoller.sk",
    "*.cokoladakoller.sk",
  ],
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cokoladakoller.sk",
      },
    ],
  },
};

export default nextConfig;

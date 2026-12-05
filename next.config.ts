import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/resources",
        destination: "https://blog.vitaltechmyanmar.com",
        permanent: true,
      },
      {
        source: "/resources/:slug*",
        destination: "https://blog.vitaltechmyanmar.com",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

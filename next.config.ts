import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  async redirects() {
    return [
      {
        source: "/go/linkedin",
        destination: "/?utm_source=linkedin&utm_medium=profile",
        permanent: false,
      },
      {
        source: "/go/x",
        destination: "/?utm_source=x&utm_medium=bio",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

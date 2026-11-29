import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/channel-logo.png",
        destination: "/api/channel-logo",
      },
      {
        source: "/email-signature-logo.jpg",
        destination: "/api/email-signature-logo",
      },
      {
        source: "/games/:slug.jpg",
        destination: "/api/game-art/:slug",
      },
      {
        source: "/playlists/:slug.jpg",
        destination: "/api/playlist-art/:slug",
      },
    ];
  },
};

export default nextConfig;

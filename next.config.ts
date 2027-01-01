import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // English and the other languages have separate root layouts, so dead links
    // need a page that stands on its own: app/global-not-found.tsx
    globalNotFound: true,
  },
};

export default nextConfig;

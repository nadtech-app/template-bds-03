import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // keep the source site's URLs (/vi/trang-chu/ etc.)
  trailingSlash: true,
  experimental: { globalNotFound: true },
};

export default nextConfig;

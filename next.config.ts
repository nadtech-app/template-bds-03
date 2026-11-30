import type { NextConfig } from "next";
const nextConfig: NextConfig = { output: "standalone", trailingSlash: true, experimental: { globalNotFound: true } };
export default nextConfig;

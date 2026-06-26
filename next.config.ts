import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow HMR when opening the dev site from your LAN IP (not just localhost).
  allowedDevOrigins: ["192.168.0.212"],
};

export default nextConfig;

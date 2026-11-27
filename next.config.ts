import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ["10.97.4.113"], // เปลี่ยนเป็น IP ของคุณที่ได้จาก ipconfig
};

export default nextConfig;
import type { NextConfig } from "next";

// Pro GitHub Pages běží web v podsložce (např. /palety-vit-web). Lokálně bez ní.
const base = process.env.NEXT_PUBLIC_BASE || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: base,
  images: { unoptimized: true },
};

export default nextConfig;

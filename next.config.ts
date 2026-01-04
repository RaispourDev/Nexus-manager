import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // use absolute path for turbopack.root to avoid workspace inference issues
    root: path.resolve(__dirname),
  },
};

export default nextConfig;

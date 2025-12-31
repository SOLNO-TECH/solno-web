import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Add empty turbopack config to silence the warning
  turbopack: {},
  
  webpack: (config, { dir }) => {
    // Ensure modules are resolved from the project directory, not parent directories
    config.resolve.modules = [
      path.resolve(dir, "node_modules"),
      ...(config.resolve.modules || []),
    ];
    
    // Set the context to the project directory
    config.context = dir;
    
    return config;
  },
};

export default nextConfig;

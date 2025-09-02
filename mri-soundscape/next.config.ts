import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  experimental: {
    outputFileTracingRoot: undefined,
  },
  // Enable audio file support
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(mp3|wav|m4a|ogg)$/,
      type: 'asset/resource',
      generator: {
        filename: 'static/audio/[name].[hash][ext]'
      }
    });
    return config;
  },
};

export default nextConfig;

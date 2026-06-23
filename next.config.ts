import type { NextConfig } from 'next';

const config: NextConfig = {
  experimental: {
    optimizePackageImports: ['@react-pdf/renderer'],
  },
};

export default config;

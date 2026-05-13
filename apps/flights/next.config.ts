import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: {
    root: '../../',
  },
  transpilePackages: ['@repo/ui', '@repo/auth', '@repo/types', '@repo/hooks'],
};

export default nextConfig;
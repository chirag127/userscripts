import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX({
  configPath: 'source.config.ts',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

export default withMDX(nextConfig);

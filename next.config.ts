import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  experimental: {
    optimizeCss: true,
  },
  images: {
    domains: ['res.cloudinary.com','lh3.googleusercontent.com'], 
  },
  webpack: (config, { dev }) => {
    if (!dev) {
      config.resolve.alias['react-devtools'] = false;
      config.resolve.alias['react-devtools-core'] = false;
      config.resolve.alias['react-devtools-shared'] = false;
    }
    return config;
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Enable React Concurrent features
  experimental: {
    optimizeCss: true,
  },
  // Optimize for production
  swcMinify: true,
  // Enable static optimization where possible
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Performance optimizations
  images: {
    formats: ['image/webp', 'image/avif'],
  },
}

module.exports = nextConfig


/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // External image hosts (e.g. news source favicons) can be added here as needed.
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['via.placeholder.com', 'res.cloudinary.com'],
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.optimization.minimize = true;
    }
    return config;
  },
};

export default nextConfig;

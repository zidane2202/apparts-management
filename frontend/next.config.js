/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Autorise toutes les images https pour le dev
      },
    ],
  },
};

export default nextConfig;
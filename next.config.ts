import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  // Erros de TypeScript e de lint NÃO são ignorados no build: o deploy
  // deve falhar quando houver erro de tipo, em vez de subir quebrado.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;

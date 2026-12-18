import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // Keep the live preview independent of production verification.
  ...(process.env.NODE_ENV === 'development' ? { distDir: '.next-dev' } : {}),
  // Opt-in (utilisé par le Dockerfile) : émet .next/standalone pour un runtime
  // conteneur minimal. Sans la variable, `next build` + `next start` restent
  // inchangés — les déploiements Nixpacks/npm existants ne sont pas affectés.
  ...(process.env.NEXT_OUTPUT_STANDALONE ? { output: 'standalone' as const } : {}),
  images: {
    qualities: [60, 75, 85, 88],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.pixieset.com' },
      { protocol: 'https', hostname: 'i.ytimg.com' },
    ],
  },
};

export default nextConfig;

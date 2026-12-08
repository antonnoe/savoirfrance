import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Geef dit cadeau (tooldozen): de cadeaulink savoirfrance.fr/cadeau/<slug>/ toont de doos van tooldozen.
  async rewrites() {
    return [{ source: '/cadeau/:slug/', destination: 'https://tooldozen.vercel.app/cadeau/:slug/' }, { source: '/cadeau/:slug', destination: 'https://tooldozen.vercel.app/cadeau/:slug/' }]
  },
}

export default nextConfig

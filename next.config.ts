import type { NextConfig } from 'next';

// HomeRepairHow is fully static: every page is generated at build time and
// exported as plain HTML/CSS/JS (out/), so it can be hosted on Firebase
// Hosting, Vercel, or any static host behind a custom domain. No server,
// no database, no accounts.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;

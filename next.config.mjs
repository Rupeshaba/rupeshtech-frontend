// On Termux/Android, Watchpack tries to watch restricted ancestor directories
// (/data, /data/data, /) and logs harmless EACCES errors. Hide only those lines.
const originalConsoleError = console.error;
console.error = (...args) => {
  if (typeof args[0] === 'string' && args[0].startsWith('Watchpack Error')) return;
  originalConsoleError(...args);
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_DIST_DIR || '.next',
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  async rewrites() {
    const backend = (process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001').replace(/\/+$/, '');
    return [
      { source: '/api/media/:path*', destination: `${backend}/api/media/:path*` },
    ];
  },
  async redirects() {
    return [
      { source: '/jobs', destination: '/latest-jobs', permanent: true },
      { source: '/results', destination: '/result', permanent: true },
    ];
  },
  webpack: (config) => {
    config.resolve.alias = { ...config.resolve.alias, canvas: false };
    // Termux/Android filesystems don't support webpack's persistent cache snapshots,
    // which floods the log with "Unable to snapshot resolve dependencies".
    config.cache = { type: 'memory' };
    return config;
  },
};

export default nextConfig;

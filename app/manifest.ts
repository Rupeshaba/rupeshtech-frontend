import type { MetadataRoute } from 'next';
import { ensureContent, getSiteSync } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  await ensureContent();
  const site = getSiteSync();
  return {
    name: `${site.name} — ${site.tagline}`,
    short_name: site.name,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F8FC',
    theme_color: '#1746C8',
    orientation: 'portrait',
    categories: ['education', 'jobs', 'utilities', 'productivity'],
    icons: [
      ...(site.faviconUrl?.trim()
        ? [{
            src: site.faviconUrl.trim(),
            sizes: 'any',
            type: /\.svg$/i.test(site.faviconUrl) ? 'image/svg+xml' : /\.ico$/i.test(site.faviconUrl) ? 'image/x-icon' : undefined,
            purpose: 'any' as const,
          }]
        : []),
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}

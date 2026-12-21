import type { MetadataRoute } from 'next';
import { ensureContent, getSiteSync, getCategories, getAllPosts, getTools } from '@/lib/content';

export const dynamic = 'force-dynamic';

function postDate(p: { updatedAt?: string; publishedAt: string }) {
  return new Date(p.updatedAt ?? p.publishedAt);
}

function latestDate(list: { updatedAt?: string; publishedAt: string }[]): Date {
  const times = list.map((p) => postDate(p).getTime()).filter((n) => Number.isFinite(n));
  return times.length ? new Date(Math.max(...times)) : new Date('2025-01-01');
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await ensureContent();
  const site = getSiteSync();
  const categories = getCategories();
  const posts = getAllPosts();
  const tools = getTools();
  const base = site.url;
  const contentDate = latestDate(posts);

  const staticPages = [
    { path: '', priority: 1, freq: 'daily' as const },
    { path: '/tools', priority: 0.6, freq: 'monthly' as const },
    { path: '/categories', priority: 0.7, freq: 'weekly' as const },
    { path: '/about', priority: 0.4, freq: 'monthly' as const },
    { path: '/contact', priority: 0.4, freq: 'monthly' as const },
    { path: '/privacy', priority: 0.3, freq: 'yearly' as const },
    { path: '/terms', priority: 0.3, freq: 'yearly' as const },
    { path: '/disclaimer', priority: 0.3, freq: 'yearly' as const },
    { path: '/correction-policy', priority: 0.3, freq: 'yearly' as const },
  ];

  const entries: MetadataRoute.Sitemap = [
    ...staticPages.map((p) => ({
      url: `${base}${p.path}`,
      lastModified:
        p.path === '' || p.path === '/categories' || p.path === '/tools' ? contentDate : contentDate,
      changeFrequency: p.freq,
      priority: p.priority,
    })),
    ...categories.map((c) => {
      const inCat = posts.filter((p) => p.category === c.slug);
      return {
        url: `${base}/${c.slug}`,
        lastModified: inCat.length ? latestDate(inCat) : contentDate,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      };
    }),
    ...posts.map((p) => ({
      url: `${base}/${p.category}/${p.slug}`,
      lastModified: postDate(p),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...tools
      .filter((t) => t.available)
      .map((t) => ({
        url: `${base}/tools/${t.category}/${t.slug}`,
        lastModified: contentDate,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
  ];

  return entries;
}

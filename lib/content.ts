import 'server-only';
import fallbackContent from '@/data/fallback-content.json';
import type { CategoryDef, Post, SiteConfig, ToolMeta } from '@/lib/types';

export interface ContentSnapshot {
  site: SiteConfig;
  categories: CategoryDef[];
  tools: ToolMeta[];
  posts: Post[];
}

const FALLBACK_SITE: SiteConfig = {
  name: 'RupeshTech',
  domain: 'rupeshtech.in',
  url: 'https://rupeshtech.in',
  tagline: 'Sarkari Jobs, Results, Admit Cards & Free Tools',
  taglineHi: 'सरकारी नौकरी, रिजल्ट, एडमिट कार्ड और फ्री टूल्स',
  description:
    'RupeshTech (rupeshtech.in) — India ki trusted website for latest sarkari jobs, results, admit cards, answer keys, admission, syllabus, scholarship, sarkari yojana plus free PDF, image and form-filling tools.',
  descriptionHi:
    'RupeshTech (rupeshtech.in) — भारत की भरोसेमंद वेबसाइट: लेटेस्ट सरकारी नौकरी, रिजल्ट, एडमिट कार्ड, आंसर की, एडमिशन, सिलेबस, स्कॉलरशिप, सरकारी योजना और फ्री PDF/इमेज टूल्स।',
  logoUrl: '',
  faviconUrl: '',
  email: 'contact@rupeshtech.in',
  whatsappChannel: 'https://whatsapp.com/channel/',
  telegram: 'https://t.me/',
  youtube: 'https://youtube.com/',
  instagram: 'https://instagram.com/',
  facebook: 'https://facebook.com/',
  twitter: 'https://x.com/',
};

function sortByDate(a: Post, b: Post) {
  return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
}

function normalizeSite(raw: Partial<SiteConfig> | null): SiteConfig {
  const merged = { ...FALLBACK_SITE, ...(raw ?? {}) } as SiteConfig;
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '');
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    merged.url = envUrl;
    try {
      merged.domain = new URL(envUrl).hostname.replace(/^www\./, '');
    } catch {
      // Keep the backend/fallback domain when the env value is not a valid URL.
    }
  } else {
    merged.url = (merged.url || FALLBACK_SITE.url).replace(/\/+$/, '');
    merged.domain = merged.domain || FALLBACK_SITE.domain;
  }
  merged.logoUrl = typeof merged.logoUrl === 'string' ? merged.logoUrl : '';
  merged.faviconUrl = typeof merged.faviconUrl === 'string' ? merged.faviconUrl : '';
  return merged;
}

export function getBackendUrl(): string {
  return (
    process.env.BACKEND_URL
    || process.env.NEXT_PUBLIC_BACKEND_URL
    || 'http://localhost:3001'
  ).replace(/\/+$/, '');
}

function normalizeSnapshot(raw: Partial<ContentSnapshot> | null): ContentSnapshot {
  return {
    site: normalizeSite(raw?.site ?? null),
    categories: Array.isArray(raw?.categories) ? raw.categories : [],
    tools: Array.isArray(raw?.tools) ? raw.tools : [],
    posts: Array.isArray(raw?.posts) ? [...raw.posts].sort(sortByDate) : [],
  };
}

let current: ContentSnapshot = normalizeSnapshot(fallbackContent as unknown as Partial<ContentSnapshot>);
let lastFailureAt = 0;
let inFlight: Promise<ContentSnapshot> | null = null;

const FETCH_TIMEOUT_MS = 5_000;
const RETRY_AFTER_MS = 30_000;

export async function ensureContent(): Promise<ContentSnapshot> {
  if (Date.now() - lastFailureAt < RETRY_AFTER_MS) return current;
  if (inFlight) return inFlight;
  inFlight = (async () => {
    try {
      const res = await fetch(`${getBackendUrl()}/api/public/content`, {
        next: { revalidate: 30 },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!res.ok) throw new Error(`Backend responded with ${res.status}`);
      current = normalizeSnapshot((await res.json()) as Partial<ContentSnapshot>);
      lastFailureAt = 0;
    } catch {
      // Keep serving the bundled fallback or last good snapshot. Back off so a
      // sleeping Render backend does not slow every page request.
      lastFailureAt = Date.now();
    } finally {
      inFlight = null;
    }
    return current;
  })();
  return inFlight;
}

export function getSiteSync(): SiteConfig {
  return current.site;
}

export function getCategories(): CategoryDef[] {
  return current.categories;
}

export function getCategory(slug: string): CategoryDef | undefined {
  return current.categories.find((c) => c.slug === slug);
}

export function getTools(): ToolMeta[] {
  return current.tools;
}

export function getAllPosts(): Post[] {
  return current.posts;
}

export function getPostsByCategory(category: string): Post[] {
  return current.posts.filter((p) => p.category === category);
}

export function getPost(category: string, slug: string): Post | undefined {
  return current.posts.find((p) => p.category === category && p.slug === slug);
}

export function getPostBySlug(slug: string): Post | undefined {
  return current.posts.find((p) => p.slug === slug);
}

export function getFeatured(limit = 6): Post[] {
  return current.posts.filter((p) => p.featured).slice(0, limit);
}

export function getTrending(limit = 8): Post[] {
  return [...current.posts].sort((a, b) => (b.views ?? 0) - (a.views ?? 0)).slice(0, limit);
}

export function getLatest(limit = 12): Post[] {
  return current.posts.slice(0, limit);
}

export function getRelated(post: Post, limit = 4): Post[] {
  const sameCat = current.posts.filter((p) => p.category === post.category && p.slug !== post.slug);
  const byTag = current.posts.filter(
    (p) =>
      p.slug !== post.slug &&
      p.category !== post.category &&
      p.tags?.some((t) => post.tags?.includes(t)),
  );
  return [...sameCat, ...byTag].slice(0, limit);
}

export function getCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const c of current.categories) counts[c.slug] = 0;
  for (const p of current.posts) counts[p.category] = (counts[p.category] ?? 0) + 1;
  return counts;
}

export function getAllTags(): { tag: string; count: number }[] {
  const map = new Map<string, number>();
  for (const p of current.posts) {
    for (const t of p.tags ?? []) map.set(t, (map.get(t) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

export interface SearchResult {
  post: Post;
  score: number;
}

export function searchPosts(query: string): Post[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const scored: SearchResult[] = [];
  for (const p of current.posts) {
    const haystack = [
      p.title,
      p.titleHi ?? '',
      p.excerpt,
      p.excerptHi ?? '',
      p.organization ?? '',
      p.state ?? '',
      p.postName ?? '',
      ...(p.tags ?? []),
    ]
      .join(' ')
      .toLowerCase();
    let score = 0;
    for (const term of terms) {
      if (p.title.toLowerCase().includes(term)) score += 5;
      if (haystack.includes(term)) score += 2;
      if ((p.tags ?? []).some((t) => t.toLowerCase().includes(term))) score += 3;
    }
    if (score > 0) scored.push({ post: p, score });
  }
  return scored.sort((a, b) => b.score - a.score || sortByDate(a.post, b.post)).map((s) => s.post);
}

export function getTool(category?: string, slug?: string): ToolMeta | undefined {
  if (slug && category) {
    return (
      current.tools.find((t) => t.category === category && t.slug === slug)
      ?? current.tools.find((t) => t.slug === slug)
    );
  }
  if (slug) return current.tools.find((t) => t.slug === slug);
  return undefined;
}

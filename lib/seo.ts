import type { Metadata } from 'next';
import { getSiteSync } from '@/lib/content';
import type { Post } from '@/lib/types';
import { getPostStatus } from '@/lib/contentStatus';
import { configuredSocials } from '@/lib/siteSocials';

function absoluteAsset(siteUrl: string, value: string | undefined, fallback: string): string {
  const raw = (value ?? '').trim();
  if (!raw) return `${siteUrl}${fallback}`;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `${siteUrl}${raw.startsWith('/') ? raw : `/${raw}`}`;
}

export function getDefaultMetadata(): Metadata {
  const site = getSiteSync();
  return {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Sarkari Jobs, Results, Admit Cards & Free Tools`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    'sarkari result',
    'sarkari job',
    'government jobs',
    'latest jobs',
    'admit card',
    'result',
    'answer key',
    'sarkari yojana',
    'scholarship',
    'pdf tools',
    'image resizer',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [{ url: '/og/og-default.png', width: 1200, height: 630, alt: `${site.name} — Sarkari Jobs, Results & Free Tools` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ['/og/og-default.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: '/' },
  ...(site.faviconUrl?.trim()
    ? {
        icons: {
          icon: [{ url: site.faviconUrl.trim() }],
          shortcut: [site.faviconUrl.trim()],
          apple: [site.faviconUrl.trim()],
        },
      }
    : {}),
  };
}

export function articleMetadata(post: Post): Metadata {
  const site = getSiteSync();
  const path = `/${post.category}/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: `${site.url}${path}`,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      images: [{ url: '/og/og-default.png', width: 1200, height: 630, alt: `${post.title} — ${site.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: ['/og/og-default.png'],
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  const site = getSiteSync();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.url}`,
    })),
  };
}

export function organizationJsonLd() {
  const site = getSiteSync();
  const sameAs = configuredSocials(site).map((social) => social.href);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    description: site.description,
    email: site.email,
    logo: {
      '@type': 'ImageObject',
      url: absoluteAsset(site.url, site.logoUrl, '/icons/icon-512.png'),
      width: 512,
      height: 512,
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteJsonLd() {
  const site = getSiteSync();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    url: site.url,
    publisher: { '@id': `${site.url}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${site.url}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function articleJsonLd(post: Post) {
  const site = getSiteSync();
  const path = `/${post.category}/${post.slug}`;
  const url = `${site.url}${path}`;
  const status = getPostStatus(post);
  const isJobPosting =
    post.category === 'latest-jobs' &&
    !status.expired &&
    status.hasOfficialLink &&
    Boolean(post.lastDate);
  const base = {
    '@context': 'https://schema.org',
    '@type': isJobPosting ? 'JobPosting' : 'NewsArticle',
    description: post.excerpt,
    dateModified: post.updatedAt ?? post.publishedAt,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Organization', name: site.name, url: site.url },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
      logo: { '@type': 'ImageObject', url: absoluteAsset(site.url, site.logoUrl, '/icons/icon-512.png') },
    },
  } as Record<string, unknown>;

  if (isJobPosting) {
    base.title = post.postName ?? post.title;
    base.datePosted = post.publishedAt;
    base.validThrough = post.lastDate;
    base.employmentType = 'FULL_TIME';
    base.hiringOrganization = {
      '@type': 'Organization',
      name: post.organization ?? site.name,
    };
    base.jobLocation = {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
        addressRegion: post.state ?? 'India',
      },
    };
  } else {
    base.headline = post.title;
    base.datePublished = post.publishedAt;
  }
  return base;
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

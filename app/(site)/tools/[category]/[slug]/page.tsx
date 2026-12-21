import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ensureContent, getTool, getSiteSync } from '@/lib/content';
import { ToolRenderer } from '@/components/tools/registry';
import { ToolLayout } from '@/components/tools/ToolLayout';
import { ComingSoon } from '@/components/tools/ComingSoon';
import { JsonLd } from '@/components/ui';
import { breadcrumbJsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  await ensureContent();
  const site = getSiteSync();
  const { category, slug } = await params;
  const tool = getTool(category, slug);
  if (!tool) return {};
  const path = `/tools/${tool.category}/${tool.slug}`;
  return {
    title: `${tool.name} — Free Online Tool`,
    description: `${tool.description} ${tool.available ? '100% free, no signup, works in your browser.' : 'Coming soon.'}`,
    alternates: { canonical: path },
    openGraph: {
      title: `${tool.name} — ${site.name}`,
      description: tool.description,
      url: `${site.url}${path}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tool.name} — ${site.name}`,
      description: tool.description,
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  await ensureContent();
  const site = getSiteSync();
  const { category, slug } = await params;
  const tool = getTool(category, slug);
  if (!tool) notFound();

  const path = `/tools/${tool.category}/${tool.slug}`;

  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    description: tool.description,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any (Web Browser)',
    browserRequirements: 'Requires JavaScript',
    url: `${site.url}${path}`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
  };

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'Tools', url: '/tools' },
          { name: tool.name, url: path },
        ])}
      />
      <JsonLd data={appJsonLd} />
      <ToolLayout tool={tool}>
        {tool.available ? <ToolRenderer slug={tool.slug} /> : <ComingSoon tool={tool} />}
      </ToolLayout>
    </>
  );
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui';
import { T } from '@/components/i18n/T';
import { ArticleBody, BPList, FAQSection, ImportantLinks, KVTable, SectionCard, TocList, VacancyTable, extractHeadings } from '@/components/ArticleSections';
import { getBackendUrl } from '@/lib/content';
import type { Post } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Preview — RupeshTech Admin',
  robots: { index: false, follow: false, nocache: true },
};

export const dynamic = 'force-dynamic';

interface PreviewPayload {
  post: Post;
  status: string;
  expiresAt: string;
}

async function getPreview(token: string): Promise<PreviewPayload | null> {
  const res = await fetch(
    `${getBackendUrl()}/api/public/preview/${encodeURIComponent(token)}`,
    { cache: 'no-store' },
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Preview is unavailable.');
  return (await res.json()) as PreviewPayload;
}

export default async function PreviewPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const preview = await getPreview(token);
  if (!preview) notFound();
  const { post, status, expiresAt } = preview;
  const headings = extractHeadings(post.body);
  const isPublished = status === 'published';

  return (
    <div className="min-h-screen bg-bg-soft pb-16">
      <div className="sticky top-0 z-40 border-b border-warning-300 bg-warning-50">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs font-semibold text-warning-900">
          <span>Signed preview · status: <strong className="uppercase">{status}</strong> · this page is noindex and expires {new Date(expiresAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
          <span>{isPublished ? 'Live version may differ from saved state.' : 'Not visible on the public site.'}</span>
        </div>
      </div>
      <header className="hero-royal py-7 text-white sm:py-9">
        <Container>
          <p className="text-xs font-bold uppercase tracking-wider text-white/70">{post.category} · {formatDate(post.publishedAt)}{post.lastDate ? ` · Last date ${formatDate(post.lastDate)}` : ''}</p>
          <h1 className="mt-2 max-w-4xl font-display text-2xl font-extrabold leading-tight sm:text-4xl">{post.title}</h1>
          {post.titleHi ? <p className="mt-2 max-w-3xl text-base font-semibold text-white/80">{post.titleHi}</p> : null}
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/80">{post.excerpt}</p>
        </Container>
      </header>
      <Container className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0 space-y-4">
          {post.links?.length ? (
            <SectionCard title="Important Links">
              <ImportantLinks links={post.links} />
            </SectionCard>
          ) : null}
          {post.body?.length ? (
            <SectionCard title="Details"><ArticleBody body={post.body} /></SectionCard>
          ) : (
            <div className="surface p-5 text-sm text-muted">No body content yet.</div>
          )}
          {post.dates?.length ? <SectionCard title="Important Dates"><KVTable rows={post.dates} /></SectionCard> : null}
          {post.fee?.length ? <SectionCard title="Application Fee"><KVTable rows={post.fee} /></SectionCard> : null}
          {post.ageLimit?.length ? <SectionCard title="Age Limit"><KVTable rows={post.ageLimit} /></SectionCard> : null}
          {post.vacancy?.length ? <SectionCard title="Vacancy Details"><VacancyTable rows={post.vacancy} /></SectionCard> : null}
          {post.eligibility?.length ? <SectionCard title="Eligibility"><BPList items={post.eligibility} /></SectionCard> : null}
          {post.selection?.length ? <SectionCard title="Selection Process"><BPList items={post.selection} /></SectionCard> : null}
          {post.howToApply?.length ? <SectionCard title="How to Apply"><BPList items={post.howToApply} ordered /></SectionCard> : null}
          {post.faqs?.length ? <FAQSection faqs={post.faqs} /> : null}
        </div>
        <aside className="min-w-0 space-y-4">
          <div className="surface p-4 text-xs leading-relaxed text-muted">
            <p className="font-bold text-text-soft">Preview details</p>
            <p className="mt-1">Slug: <code className="break-all">/{post.category}/{post.slug}</code></p>
            <p className="mt-1">Updated: {post.updatedAt ? formatDate(post.updatedAt) : '—'}</p>
            <p className="mt-1">Links with empty URLs render as unavailable, exactly like the public site.</p>
          </div>
          {headings.length ? <div className="surface p-4"><TocList headings={headings} /><span className="sr-only"><T en="On this page" hi="इस पेज पर" /></span></div> : null}
        </aside>
      </Container>
    </div>
  );
}

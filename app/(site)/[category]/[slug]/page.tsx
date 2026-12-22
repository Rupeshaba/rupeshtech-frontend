import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Building2,
  MapPin,
  ArrowLeft,
  AlertTriangle,
  Clock,
  AlertCircle,
  ListTree,
  ShieldCheck,
} from 'lucide-react';
import { ensureContent, getCategory, getPost, getRelated } from '@/lib/content';
import { getPostStatus, isNewPost } from '@/lib/contentStatus';
import { articleMetadata, articleJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo';
import { Container, JsonLd } from '@/components/ui';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CategoryIcon } from '@/components/CategoryIcon';
import { FreshBadge, StatusBadge } from '@/components/StatusBadge';
import { Countdown } from '@/components/Countdown';
import { PostRow } from '@/components/PostCard';
import { ArticleShare } from '@/components/ArticleShare';
import { T } from '@/components/i18n/T';
import {
  ArticleBody,
  SectionCard,
  KVTable,
  VacancyTable,
  BPList,
  ImportantLinks,
  FAQSection,
  TocList,
  extractHeadings,
  sectionIcons,
} from '@/components/ArticleSections';
import { formatDate } from '@/lib/utils';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  await ensureContent();
  const { category, slug } = await params;
  const post = getPost(category, slug);
  if (!post) return {};
  return articleMetadata(post);
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  await ensureContent();
  const { category, slug } = await params;
  const post = getPost(category, slug);
  if (!post) notFound();

  const cat = getCategory(post.category);
  const related = getRelated(post, 4);
  const path = `/${post.category}/${post.slug}`;
  const status = getPostStatus(post);
  const isNew = isNewPost(post);
  const headings = extractHeadings(post.body);
  const hasStructuredDetails = Boolean(
    post.dates?.length ||
      post.fee?.length ||
      post.ageLimit?.length ||
      post.vacancy?.length ||
      post.eligibility?.length ||
      post.selection?.length ||
      post.howToApply?.length ||
      post.links?.length ||
      post.faqs?.length,
  );

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: cat?.en ?? 'Updates', url: `/${post.category}` },
          { name: post.title, url: path },
        ])}
      />
      {post.faqs?.length ? <JsonLd data={faqJsonLd(post.faqs)} /> : null}

      <section className="border-b border-border bg-surface">
        <Container className="py-3 sm:py-4">
          <Breadcrumbs
            items={[
              { name: cat?.en ?? 'Updates', nameHi: cat?.hi, href: `/${post.category}` },
              { name: post.title, nameHi: post.titleHi },
            ]}
          />
          <header className="mt-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {cat ? (
                <Link href={`/${cat.slug}`} style={{ backgroundColor: cat.color }} className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white">
                  <CategoryIcon name={cat.icon} className="h-3.5 w-3.5" aria-hidden="true" />
                  <T en={cat.en} hi={cat.hi} />
                </Link>
              ) : null}
              <StatusBadge badge={post.badge} />
              {isNew && post.badge !== 'new' ? <FreshBadge /> : null}
              {status.expired ? <span className="rounded bg-danger-600 px-2 py-1 text-[10px] font-extrabold uppercase text-white"><T en="Closed" hi="बंद" /></span> : status.closingSoon ? <span className="rounded bg-danger-600 px-2 py-1 text-[10px] font-extrabold uppercase text-white"><T en="Closing Soon" hi="जल्द बंद" /></span> : null}
              {post.lastDate ? <Countdown lastDate={post.lastDate} /> : null}
            </div>
            <h1 className="mt-2 font-display text-[1.35rem] font-extrabold leading-[1.25] tracking-tight text-primary-900 dark:text-primary-100 sm:text-[1.85rem]">
              <T en={post.title} hi={post.titleHi} />
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-muted sm:text-xs">
              <span className="font-bold text-danger-600 dark:text-danger-300"><T en="Post Date:" hi="पोस्ट तिथि:" /> {formatDate(post.publishedAt)}</span>
              {post.updatedAt ? <span><T en="Updated:" hi="अपडेट:" /> {formatDate(post.updatedAt)}</span> : null}
              {post.organization ? <span className="inline-flex items-center gap-1"><Building2 className="h-3.5 w-3.5" aria-hidden="true" /> {post.organization}</span> : null}
              {post.state ? <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {post.state}</span> : null}
            </div>
            <div className="mt-2"><ArticleShare path={path} title={post.title} /></div>
          </header>
        </Container>
      </section>

      <Container className="py-3 sm:py-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_290px]">
          <article className="min-w-0">
            {status.expired ? (
              <div
                role="status"
                className="mb-5 flex gap-3 rounded-card border border-danger-200 bg-danger-50 p-4 text-sm dark:border-danger-500/25 dark:bg-danger-500/10"
              >
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger-600 dark:text-danger-400" aria-hidden="true" />
                <div>
                  <p className="font-bold text-danger-800 dark:text-danger-200">
                    <T en="Applications Closed" hi="आवेदन बंद हो चुके हैं" />
                  </p>
                  <p className="mt-1 leading-relaxed text-danger-700 dark:text-danger-200/85">
                    <T
                      en={`This notification closed on ${formatDate(post.lastDate ?? '')}. The information below is kept for reference only — please do not apply using this page.`}
                      hi={`यह सूचना ${formatDate(post.lastDate ?? '')} को बंद हो चुकी है। नीचे दी जानकारी केवल संदर्भ के लिए है — कृपया इस पेज से आवेदन न करें।`}
                    />
                  </p>
                </div>
              </div>
            ) : null}


            {status.closingSoon && !status.expired ? (
              <div
                role="status"
                className="mb-5 flex items-center gap-2.5 rounded-card border border-danger-200/80 bg-danger-50 px-4 py-3 text-sm font-bold text-danger-800 dark:border-danger-500/25 dark:bg-danger-500/10 dark:text-danger-200"
              >
                <Clock className="h-4 w-4 shrink-0 text-danger-600 dark:text-danger-400" aria-hidden="true" />
                <span>
                  <T en="Application window closes soon — last date:" hi="आवेदन की अंतिम तिथि नज़दीक है:" />{' '}
                  <strong>{formatDate(post.lastDate ?? '')}</strong>
                  {status.daysLeft !== null ? (
                    <>
                      {' '}
                      ({status.daysLeft === 0 ? (
                        <T en="today" hi="आज" />
                      ) : (
                        <T en={`${status.daysLeft} days left`} hi={`${status.daysLeft} दिन बाकी`} />
                      )})
                    </>
                  ) : null}
                </span>
              </div>
            ) : null}



            {post.excerpt ? (
              <div className="mb-3 rounded-md border border-primary-100 bg-primary-50/70 px-3 py-2.5 dark:border-primary-500/20 dark:bg-primary-500/10">
                <p className="text-[13px] font-medium leading-relaxed text-text sm:text-sm"><T en={post.excerpt} hi={post.excerptHi} /></p>
              </div>
            ) : null}

            {post.body?.length ? (
              <div className="prose-article mb-4">
                <ArticleBody body={post.body} />
              </div>
            ) : null}

            {hasStructuredDetails ? (
              <div className="flex flex-col gap-3 sm:gap-4">
                {post.dates?.length ? (
                  <SectionCard title="Important Dates" titleHi="महत्वपूर्ण तिथियां" icon={sectionIcons.dates} tone="dates">
                    <KVTable rows={post.dates} />
                  </SectionCard>
                ) : null}

                {post.fee?.length ? (
                  <SectionCard title="Application Fee" titleHi="आवेदन शुल्क" icon={sectionIcons.fee} tone="fee">
                    <KVTable rows={post.fee} />
                  </SectionCard>
                ) : null}

                {post.ageLimit?.length ? (
                  <SectionCard title="Age Limit" titleHi="आयु सीमा" icon={sectionIcons.age} tone="age">
                    <KVTable rows={post.ageLimit} />
                  </SectionCard>
                ) : null}

                {post.vacancy?.length ? (
                  <SectionCard title="Vacancy Details" titleHi="पदों का विवरण" icon={sectionIcons.vacancy} tone="vacancy">
                    <VacancyTable rows={post.vacancy} />
                  </SectionCard>
                ) : null}

                {post.eligibility?.length ? (
                  <SectionCard title="Eligibility / Qualification" titleHi="पात्रता / योग्यता" icon={sectionIcons.vacancy} tone="eligibility">
                    <BPList items={post.eligibility} />
                  </SectionCard>
                ) : null}

                {post.selection?.length ? (
                  <SectionCard title="Selection Process" titleHi="चयन प्रक्रिया" icon={sectionIcons.selection} tone="selection">
                    <BPList items={post.selection} ordered />
                  </SectionCard>
                ) : null}

                {post.howToApply?.length ? (
                  <SectionCard title="How to Apply Online" titleHi="ऑनलाइन आवेदन कैसे करें" icon={sectionIcons.dates} tone="apply">
                    <BPList items={post.howToApply} ordered />
                  </SectionCard>
                ) : null}

                {post.faqs?.length ? <FAQSection faqs={post.faqs} /> : null}
              </div>
            ) : null}

            {post.tags?.length ? (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                  <T en="Tags:" hi="टैग:" />
                </span>
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="rounded-pill border border-border bg-surface px-2.5 py-1 text-xs font-medium text-text-soft transition-colors hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-500/10"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            ) : null}

            <p className="mt-4 flex items-start gap-2 rounded-md border border-border bg-surface-2/50 px-3 py-2.5 text-[11px] leading-relaxed text-muted sm:text-xs">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                <T
                  en="Details are compiled from official notifications. Confirm dates, fees and eligibility on the official website before applying."
                  hi="जानकारी आधिकारिक अधिसूचनाओं से संकलित है। आवेदन से पहले तिथि, शुल्क और योग्यता आधिकारिक वेबसाइट पर जरूर जांचें।"
                />
              </span>
            </p>

            {post.links?.length ? (
              <section className="mt-4 overflow-hidden rounded-lg border border-primary-200/80 bg-surface shadow-sm dark:border-primary-500/25">
                <div className="border-b border-primary-100 bg-primary-700 px-3 py-2.5 text-white dark:border-primary-500/25 sm:px-4">
                  <h2 className="font-display text-[15px] font-extrabold tracking-tight sm:text-base">
                    <T en="Important Links" hi="महत्वपूर्ण लिंक" />
                  </h2>
                </div>
                <div className="p-3 sm:p-4">
                  <ImportantLinks links={post.links} />

                </div>
              </section>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/${post.category}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:underline dark:text-primary-300"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />{' '}
                <T en={`Back to ${cat?.en ?? 'Updates'}`} hi={`${cat?.hi ?? 'अपडेट'} पर वापस`} />
              </Link>
              <Link
                href="/correction-policy"
                className="text-xs font-semibold text-muted hover:text-primary-600 hover:underline dark:hover:text-primary-300"
              >
                <T en="Report a correction in this post" hi="इस पोस्ट में सुधार बताएं" />
              </Link>
            </div>
          </article>

          <aside className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:self-start">
            {headings.length > 0 ? (
              <div className="surface pointer-events-auto hidden p-3 lg:block">
                <TocList headings={headings} />
              </div>
            ) : null}

            {related.length ? (
              <div className="surface p-4">
                <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-muted">
                  <T en="Related Updates" hi="संबंधित अपडेट" />
                </h2>
                <div className="-mx-2">
                  {related.map((p) => (
                    <PostRow key={p.slug} post={p} />
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>

        {related.length ? (
          <div className="mt-14">
            <h2 className="mb-4 flex items-center gap-2 font-display text-h2 font-bold tracking-tight text-navy dark:text-text">
              <ListTree className="h-5 w-5 text-primary-600 dark:text-primary-300" aria-hidden="true" />
              <T en="You May Also Like" hi="ये भी देखें" />
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/${p.category}/${p.slug}`}
                  className="group surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-card-hover dark:hover:border-primary-500/30"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-300">
                    {getCategory(p.category)?.en}
                  </span>
                  <h3 className="mt-1 line-clamp-2 font-display text-sm font-bold leading-snug text-navy transition-colors group-hover:text-primary-600 dark:text-text dark:group-hover:text-primary-300">
                    <T en={p.title} hi={p.titleHi} />
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                    <T en={p.excerpt} hi={p.excerptHi} />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </>
  );
}

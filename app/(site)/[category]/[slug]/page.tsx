import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Building2,
  MapPin,
  CalendarDays,
  ArrowLeft,
  Wrench,
  Sparkles,
  Users,
  Link2,
  AlertTriangle,
  Clock,
  AlertCircle,
  ListTree,
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { ensureContent, getCategory, getPost, getRelated } from '@/lib/content';
import { getPostStatus, isNewPost } from '@/lib/contentStatus';
import { articleMetadata, articleJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo';
import { Container, JsonLd, ButtonLink } from '@/components/ui';
import { PageHero } from '@/components/PageHero';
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


type ArticleIntent = 'job' | 'result' | 'admit' | 'answer' | 'admission' | 'scholarship' | 'info';

const INTENT_CTA: Record<ArticleIntent, { en: string; hi: string }> = {
  job: { en: 'Apply Online', hi: 'ऑनलाइन आवेदन करें' },
  result: { en: 'Check Result', hi: 'रिजल्ट देखें' },
  admit: { en: 'Download Admit Card', hi: 'एडमिट कार्ड डाउनलोड करें' },
  answer: { en: 'View Answer Key', hi: 'आंसर की देखें' },
  admission: { en: 'Apply for Admission', hi: 'एडमिशन के लिए आवेदन करें' },
  scholarship: { en: 'Apply for Scholarship', hi: 'स्कॉलरशिप के लिए आवेदन करें' },
  info: { en: 'Official Website', hi: 'आधिकारिक वेबसाइट' },
};

const INTENT_ORDER: Record<ArticleIntent, Record<string, number>> = {
  job: { links: 20, dates: 30, fee: 40, age: 50, vacancy: 60, eligibility: 70, selection: 80, howto: 90, body: 100, faq: 110 },
  result: { links: 20, body: 30, dates: 60, fee: 70, age: 80, vacancy: 90, eligibility: 100, selection: 110, howto: 120, faq: 130 },
  admit: { links: 20, dates: 30, body: 40, howto: 60, fee: 70, age: 80, vacancy: 90, eligibility: 100, selection: 110, faq: 130 },
  answer: { links: 20, body: 30, dates: 60, eligibility: 70, howto: 80, fee: 90, age: 100, vacancy: 110, selection: 120, faq: 130 },
  admission: { links: 20, dates: 30, eligibility: 40, fee: 50, body: 70, vacancy: 80, age: 90, selection: 100, howto: 110, faq: 120 },
  scholarship: { links: 20, dates: 30, eligibility: 40, body: 70, fee: 80, age: 90, vacancy: 100, selection: 110, howto: 120, faq: 130 },
  info: { links: 20, dates: 30, fee: 40, age: 50, vacancy: 60, eligibility: 70, selection: 80, howto: 90, body: 100, faq: 110 },
};

function getArticleIntent(category?: string): ArticleIntent {
  switch (category) {
    case 'latest-jobs': return 'job';
    case 'result': return 'result';
    case 'admit-card': return 'admit';
    case 'answer-key': return 'answer';
    case 'admission': return 'admission';
    case 'scholarship': return 'scholarship';
    default: return 'info';
  }
}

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
  const showMobileBar = Boolean(status.primaryHref) && !status.expired;
  const intent = getArticleIntent(post.category);
  const cta = INTENT_CTA[intent];
  const order = INTENT_ORDER[intent];
  const facts = [
    post.organization ? { key: 'org', en: 'Organization', hi: 'विभाग', value: post.organization } : null,
    post.totalPosts ? { key: 'vacancies', en: 'Vacancies', hi: 'कुल पद', value: post.totalPosts } : null,
    post.qualification?.length ? { key: 'qual', en: 'Qualification', hi: 'योग्यता', value: post.qualification.join(', ') } : null,
    post.lastDate ? { key: 'date', en: 'Last Date', hi: 'अंतिम तिथि', value: formatDate(post.lastDate) } : null,
    post.state ? { key: 'state', en: 'State', hi: 'राज्य', value: post.state } : null,
  ].filter((f): f is NonNullable<typeof f> => Boolean(f)).slice(0, 4);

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

      <PageHero
        breadcrumbs={[
          { name: cat?.en ?? 'Updates', nameHi: cat?.hi, href: `/${post.category}` },
          { name: post.title, nameHi: post.titleHi },
        ]}
        title={post.title}
        titleHi={post.titleHi}
      >
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {cat ? (
            <Link
              href={`/${cat.slug}`}
              className="inline-flex items-center gap-1.5 rounded-pill border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-white/20"
            >
              <CategoryIcon name={cat.icon} className="h-3.5 w-3.5" aria-hidden="true" />
              <T en={cat.en} hi={cat.hi} />
            </Link>
          ) : null}
          <StatusBadge badge={post.badge} />
          {isNew && post.badge !== 'new' ? (
            <FreshBadge className="border-white/25 bg-white/15 text-white dark:border-white/25 dark:bg-white/15 dark:text-white" />
          ) : null}
          {status.expired ? (
            <span className="inline-flex items-center gap-1 rounded-pill bg-danger-500 px-2.5 py-1 text-[11px] font-bold text-white">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <T en="Applications Closed" hi="आवेदन बंद" />
            </span>
          ) : status.closingSoon ? (
            <span className="inline-flex items-center gap-1 rounded-pill bg-danger-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <T en="Closing Soon" hi="जल्द बंद" />
            </span>
          ) : status.unverified ? (
            <span className="inline-flex items-center gap-1 rounded-pill border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <T en="Official Link Unavailable" hi="आधिकारिक लिंक उपलब्ध नहीं" />
            </span>
          ) : null}
          {post.lastDate ? <Countdown lastDate={post.lastDate} /> : null}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/80">
          {post.organization ? (
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" /> {post.organization}
            </span>
          ) : null}
          {post.state ? (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {post.state}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />{' '}
            <T en="Published" hi="प्रकाशित" /> {formatDate(post.publishedAt)}
          </span>
          {post.updatedAt ? (
            <span className="inline-flex items-center gap-1.5">
              <T en="Updated" hi="अपडेटेड" /> {formatDate(post.updatedAt)}
            </span>
          ) : null}
          {post.verifiedAt ? (
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <T en="Verified on" hi="सत्यापित तिथि" /> {formatDate(post.verifiedAt)}
            </span>
          ) : null}
        </div>

        <div className="mt-4 max-w-3xl rounded-card border border-white/15 bg-white/[0.09] p-4 sm:p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gold-300">
            <T en="Quick answer" hi="संक्षेप में जवाब" />
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-white/90 sm:text-[15px]">
            <T en={post.excerpt} hi={post.excerptHi} />
          </p>
          {facts.length ? (
            <dl className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/10 pt-3.5 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.key} className="min-w-0">
                  <dt className="text-[11px] font-medium leading-tight text-white/60"><T en={f.en} hi={f.hi} /></dt>
                  <dd className="mt-0.5 text-[13px] font-bold leading-snug text-white">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        {status.primaryHref && !status.expired ? (
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <a
              href={status.primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-btn bg-white px-5 text-sm font-bold text-navy transition-colors hover:bg-primary-50"
            >
              <T en={cta.en} hi={cta.hi} />
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="text-xs text-white/70">
              <T en="Opens the official website" hi="आधिकारिक वेबसाइट खुलेगी" />
            </span>
          </div>
        ) : null}

        <div className="mt-4">
          <ArticleShare path={path} title={post.title} />
        </div>
      </PageHero>

      <Container className="py-6 sm:py-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* ---------------- Main ---------------- */}
          <article className="min-w-0 pb-16 lg:pb-0">
            <div className="flex flex-col gap-5">
              {status.expired ? (
                <div
                  role="status"
                  className="flex gap-3 rounded-card border border-danger-200 bg-danger-50 p-4 text-sm dark:border-danger-500/25 dark:bg-danger-500/10"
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

              {status.unverified && !status.expired ? (
                <div
                  role="status"
                  className="flex gap-3 rounded-card border border-warning-200/80 bg-warning-50 p-4 text-sm dark:border-warning-500/25 dark:bg-warning-500/10"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning-600 dark:text-warning-400" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-warning-800 dark:text-warning-200">
                      <T en="Official link not available yet" hi="आधिकारिक लिंक अभी उपलब्ध नहीं है" />
                    </p>
                    <p className="mt-1 leading-relaxed text-warning-800/90 dark:text-warning-200/80">
                      <T
                        en="We have not confirmed a working official link for this update yet, so no apply/download button is shown. Details are compiled from the official notification — always verify on the official website before applying."
                        hi="इस अपडेट के लिए काम करने वाला आधिकारिक लिंक अभी सत्यापित नहीं हुआ है, इसलिए आवेदन/डाउनलोड बटन नहीं दिखाया गया है। जानकारी आधिकारिक अधिसूचना से संकलित है — आवेदन से पहले आधिकारिक वेबसाइट पर ज़रूर जांचें।"
                      />
                    </p>
                  </div>
                </div>
              ) : null}

              {status.closingSoon && !status.expired ? (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-card border border-danger-200/80 bg-danger-50 px-4 py-3 text-sm font-bold text-danger-800 dark:border-danger-500/25 dark:bg-danger-500/10 dark:text-danger-200"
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

              {headings.length > 0 ? (
                <div style={{ order: 1 }} className="surface p-4 lg:hidden">
                  <TocList headings={headings} />
                </div>
              ) : null}

              {post.links?.length ? (
                <SectionCard
                  title="Important Links"
                  titleHi="जरूरी लिंक"
                  order={order.links}
                  icon={<Sparkles className="h-5 w-5" />}
                  className="border-primary-200/80 dark:border-primary-500/30"
                >
                  <ImportantLinks links={post.links} />
                  {!status.hasOfficialLink ? (
                    <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <T
                        en="Links marked unavailable are not active yet. We only enable official links after confirming they work."
                        hi="उपलब्ध नहीं दिखाए गए लिंक अभी सक्रिय नहीं हैं। हम काम करने की पुष्टि के बाद ही आधिकारिक लिंक चालू करते हैं।"
                      />
                    </p>
                  ) : null}
                </SectionCard>
              ) : null}

              {post.dates?.length ? (
                <SectionCard title="Important Dates" titleHi="महत्वपूर्ण तिथियां" order={order.dates} icon={sectionIcons.dates}>
                  <KVTable rows={post.dates} />
                </SectionCard>
              ) : null}

              {post.fee?.length ? (
                <SectionCard title="Application Fee" titleHi="आवेदन शुल्क" order={order.fee} icon={sectionIcons.fee}>
                  <KVTable rows={post.fee} />
                </SectionCard>
              ) : null}

              {post.ageLimit?.length ? (
                <SectionCard title="Age Limit" titleHi="आयु सीमा" order={order.age} icon={sectionIcons.age}>
                  <KVTable rows={post.ageLimit} />
                </SectionCard>
              ) : null}

              {post.vacancy?.length ? (
                <SectionCard title="Vacancy Details" titleHi="पदों का विवरण" order={order.vacancy} icon={sectionIcons.vacancy}>
                  <VacancyTable rows={post.vacancy} />
                </SectionCard>
              ) : null}

              {post.eligibility?.length ? (
                <SectionCard title="Eligibility / Qualification" titleHi="पात्रता / योग्यता" order={order.eligibility} icon={sectionIcons.vacancy}>
                  <BPList items={post.eligibility} />
                </SectionCard>
              ) : null}

              {post.selection?.length ? (
                <SectionCard title="Selection Process" titleHi="चयन प्रक्रिया" order={order.selection} icon={sectionIcons.selection}>
                  <BPList items={post.selection} ordered />
                </SectionCard>
              ) : null}

              {post.howToApply?.length ? (
                <SectionCard title="How to Apply Online" titleHi="ऑनलाइन आवेदन कैसे करें" order={order.howto} icon={sectionIcons.dates}>
                  <BPList items={post.howToApply} ordered />
                </SectionCard>
              ) : null}

              {post.body?.length ? (
                <SectionCard
                  title="Full Details"
                  titleHi="पूरी जानकारी"
                  order={order.body}
                  icon={sectionIcons.selection}
                  className="overflow-hidden border-primary-200/70 shadow-card dark:border-primary-500/25"
                >
                  <div className="prose-article [&>div>p:first-child]:text-[0.975rem] [&>div>p:first-child]:font-medium [&>div>p:first-child]:text-text sm:[&>div>p:first-child]:text-base">
                    <ArticleBody body={post.body} />
                  </div>
                </SectionCard>
              ) : null}

              {post.faqs?.length ? <FAQSection faqs={post.faqs} order={order.faq} /> : null}

              {post.tags?.length ? (
                <div style={{ order: 999 }} className="flex flex-wrap items-center gap-2 pt-1">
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
            </div>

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

            {showMobileBar ? <div className="h-16 lg:hidden" aria-hidden="true" /> : null}
          </article>

          {/* ---------------- Sidebar ---------------- */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {headings.length > 0 ? (
              <div className="surface hidden p-4 lg:block">
                <TocList headings={headings} />
              </div>
            ) : null}

            <div className="surface p-4">
              <h2 className="flex items-center gap-2 text-sm font-bold text-navy dark:text-text">
                <Link2 className="h-4 w-4 text-primary-600 dark:text-primary-300" aria-hidden="true" />
                <T en="Quick Links" hi="क्विक लिंक्स" />
              </h2>
              <div className="mt-3">
                {post.links?.length ? (
                  <ImportantLinks links={post.links} layout="stack" />
                ) : (
                  <p className="text-xs text-muted">
                    <T en="No links in this update." hi="इस अपडेट में कोई लिंक नहीं है।" />
                  </p>
                )}
              </div>
            </div>

            <div className="surface p-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-muted">
                <T en="Quick Summary" hi="संक्षेप में" />
              </h2>
              <dl className="mt-3 space-y-3 text-sm">
                {post.organization ? (
                  <div>
                    <dt className="text-xs text-muted"><T en="Organization" hi="विभाग" /></dt>
                    <dd className="font-semibold text-text">{post.organization}</dd>
                  </div>
                ) : null}
                {post.postName ? (
                  <div>
                    <dt className="text-xs text-muted"><T en="Post Name" hi="पद नाम" /></dt>
                    <dd className="font-semibold text-text">{post.postName}</dd>
                  </div>
                ) : null}
                {post.totalPosts ? (
                  <div>
                    <dt className="text-xs text-muted"><T en="Total Vacancies" hi="कुल पद" /></dt>
                    <dd className="flex items-center gap-1.5 font-bold text-primary-700 dark:text-primary-300">
                      <Users className="h-4 w-4" aria-hidden="true" /> {post.totalPosts}
                    </dd>
                  </div>
                ) : null}
                {post.lastDate ? (
                  <div>
                    <dt className="text-xs text-muted"><T en="Last Date" hi="अंतिम तिथि" /></dt>
                    <dd className="flex flex-wrap items-center gap-2 font-semibold text-text">
                      {formatDate(post.lastDate)} <Countdown lastDate={post.lastDate} />
                    </dd>
                  </div>
                ) : null}
                {post.qualification?.length ? (
                  <div>
                    <dt className="text-xs text-muted"><T en="Qualification" hi="योग्यता" /></dt>
                    <dd className="font-semibold text-text">{post.qualification.join(', ')}</dd>
                  </div>
                ) : null}
              </dl>
            </div>

            <div className="card-quiet p-4">
              <h2 className="flex items-center gap-2 text-sm font-bold text-navy dark:text-text">
                <ShieldCheck className="h-4 w-4 text-success-600 dark:text-success-300" aria-hidden="true" />
                <T en="Source & verification" hi="स्रोत और सत्यापन" />
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-text-soft">
                <T
                  en="Details are compiled from official notifications. Confirm dates, fees and eligibility on the official website before applying."
                  hi="जानकारी आधिकारिक अधिसूचनाओं से संकलित है। आवेदन से पहले तिथि, शुल्क और योग्यता आधिकारिक वेबसाइट पर जरूर जांचें।"
                />
              </p>
              <dl className="mt-3 space-y-2 border-t border-border pt-3 text-xs">
                {post.verifiedAt ? (
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted"><T en="Last verified" hi="अंतिम सत्यापन" /></dt>
                    <dd className="font-semibold text-text">{formatDate(post.verifiedAt)}</dd>
                  </div>
                ) : null}
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted"><T en="Official link" hi="आधिकारिक लिंक" /></dt>
                  <dd className={`font-semibold ${status.hasOfficialLink ? 'text-success-700 dark:text-success-300' : 'text-warning-700 dark:text-warning-300'}`}>
                    {status.hasOfficialLink ? (
                      <T en="Working link added" hi="कार्यशील लिंक जोड़ा गया" />
                    ) : (
                      <T en="Not confirmed yet" hi="अभी पुष्टि नहीं" />
                    )}
                  </dd>
                </div>
              </dl>
              <Link
                href="/correction-policy"
                className="mt-3 inline-flex min-h-9 items-center text-xs font-semibold text-primary-700 hover:underline dark:text-primary-300"
              >
                <T en="Report a correction" hi="सुधार बताएं" />
              </Link>
            </div>

            {/* Tools promo */}
            <div className="surface p-5">
              <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300">
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-3 text-base font-bold text-navy dark:text-text">
                <T en="Preparing your form?" hi="फॉर्म की तैयारी?" />
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-text-soft">
                <T
                  en="Photo resize, signature joiner and age calculator — all free and private."
                  hi="फोटो रीसाइज़, सिग्नेचर जॉइनर और एज कैलकुलेटर — सब फ्री और प्राइवेट।"
                />
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <ButtonLink href="/tools/sarkari/image-resizer" variant="primary" size="sm">
                  <T en="Image Resizer" hi="इमेज रीसाइज़र" />
                </ButtonLink>
                <ButtonLink href="/tools" variant="outline" size="sm">
                  <T en="All Tools" hi="सभी टूल्स" />
                </ButtonLink>
              </div>
            </div>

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

        {/* Related grid */}
        {related.length ? (
          <div className="mt-14">
            <h2 className="mb-4 flex items-center gap-2 font-display text-h2 font-bold tracking-tight text-navy dark:text-text">
              <ListTree className="h-5 w-5 text-primary-600 dark:text-primary-300" aria-hidden="true" />
              <T en="You May Also Like" hi="ये भी देखें" />
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* Sticky official link bar (mobile) — only when a verified external link exists and post is not closed */}
      {showMobileBar ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(16,29,58,0.08)] lg:hidden">
          <a
            href={status.primaryHref ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-btn bg-primary-600 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700 active:scale-[0.99]"
          >
            <T en={cta.en} hi={cta.hi} />
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      ) : null}
    </>
  );
}

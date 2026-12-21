import Link from 'next/link';
import { ArrowRight, ChevronRight, FileText } from 'lucide-react';
import { CategoryIcon } from '@/components/CategoryIcon';
import { T } from '@/components/i18n/T';
import { getAllPosts, getCategories } from '@/lib/content';
import { isExpiredPost } from '@/lib/contentStatus';

const BOARD_ORDER = [
  'latest-jobs',
  'result',
  'admit-card',
  'answer-key',
  'admission',
  'syllabus',
  'scholarship',
  'sarkari-yojana',
  'documents',
  '10th-iti-jobs',
  'outsourcing-jobs',
  'university',
];

const HEADER_COLORS: Record<string, string> = {
  'latest-jobs': '#c81e1e',
  result: '#15803d',
  'admit-card': '#c2410c',
  'answer-key': '#7e22ce',
  documents: '#475569',
  admission: '#1d4ed8',
  '10th-iti-jobs': '#b45309',
  'outsourcing-jobs': '#6d28d9',
  syllabus: '#0f766e',
  scholarship: '#a16207',
  'sarkari-yojana': '#b91c1c',
  university: '#0e7490',
  career: '#db2777',
  'current-affairs': '#059669',
};

export function HomeLinkBoard() {
  const categories = getCategories();
  const bySlug = new Map(categories.map((c) => [c.slug, c]));
  const posts = getAllPosts().filter((p) => !isExpiredPost(p));

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {BOARD_ORDER.map((slug) => {
        const cat = bySlug.get(slug);
        if (!cat) return null;
        const color = HEADER_COLORS[slug] ?? cat.color ?? '#1c44b4';
        const items = posts.filter((p) => p.category === slug).slice(0, 8);
        return (
          <section
            key={slug}
            aria-labelledby={`board-${slug}`}
            className="overflow-hidden rounded-[6px] border border-border bg-surface shadow-sm"
          >
            <div className="flex items-center justify-between gap-2 px-3 py-2 text-white" style={{ backgroundColor: color }}>
              <h2 id={`board-${slug}`} className="flex min-w-0 items-center gap-2 text-[13px] font-extrabold uppercase tracking-wide">
                <CategoryIcon name={cat.icon} className="h-4 w-4 shrink-0" />
                <span className="truncate"><T en={cat.en} hi={cat.hi} /></span>
              </h2>
              <Link
                href={`/${slug}`}
                className="inline-flex shrink-0 items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white/90 transition-colors hover:bg-white/15 hover:text-white"
              >
                <T en="View All" hi="सभी" /> <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
            {items.length ? (
              <ul className="divide-y divide-border/70">
                {items.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/${post.category}/${post.slug}`}
                      className="group flex items-start gap-2 px-3 py-2 text-[12.5px] leading-snug text-text-soft transition-colors hover:bg-primary-50/70 hover:text-primary-800 dark:hover:bg-primary-500/10 dark:hover:text-primary-200 sm:text-[13px]"
                    >
                      <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color }} aria-hidden="true" />
                      <span className="min-w-0 flex-1 font-semibold group-hover:underline">
                        <T en={post.title} hi={post.titleHi} />
                      </span>
                      {post.badge === 'new' ? (
                        <span className="mt-0.5 shrink-0 rounded-sm bg-danger-100 px-1 py-0.5 text-[9px] font-extrabold uppercase leading-none text-danger-700 dark:bg-danger-500/15 dark:text-danger-300">
                          <T en="New" hi="नया" />
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex items-center gap-2 px-3 py-4 text-xs text-muted">
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  <T en="Fresh updates for this section are coming soon." hi="इस सेक्शन के नए अपडेट जल्द आ रहे हैं।" />{' '}
                  <Link href={`/${slug}`} className="font-bold text-primary-600 hover:underline dark:text-primary-300">
                    <T en="Visit section" hi="सेक्शन देखें" />
                  </Link>
                </span>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

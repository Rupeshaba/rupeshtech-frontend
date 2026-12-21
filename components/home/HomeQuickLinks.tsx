import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui';
import { CategoryIcon } from '@/components/CategoryIcon';
import { T } from '@/components/i18n/T';
import { getCategories } from '@/lib/content';

const TILE_ORDER = [
  'latest-jobs',
  'result',
  'admit-card',
  'answer-key',
  'admission',
  'syllabus',
  'documents',
  '10th-iti-jobs',
  'outsourcing-jobs',
  'scholarship',
  'sarkari-yojana',
  'university',
];

const TILE_COLORS: Record<string, string> = {
  'latest-jobs': '#c81e1e',
  result: '#15803d',
  'admit-card': '#c2410c',
  'answer-key': '#7e22ce',
  admission: '#1d4ed8',
  syllabus: '#0f766e',
  documents: '#475569',
  '10th-iti-jobs': '#b45309',
  'outsourcing-jobs': '#6d28d9',
  scholarship: '#a16207',
  'sarkari-yojana': '#b91c1c',
  university: '#0e7490',
};

export function HomeQuickLinks() {
  const categories = getCategories();
  const bySlug = new Map(categories.map((c) => [c.slug, c]));
  const ordered = [
    ...TILE_ORDER.map((slug) => bySlug.get(slug)).filter((c): c is NonNullable<typeof c> => Boolean(c)),
    ...categories.filter((c) => !TILE_ORDER.includes(c.slug)),
  ];

  return (
    <section aria-label="Quick category links" className="border-b border-border bg-surface-2/60 py-3 sm:py-4">
      <Container>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2 lg:grid-cols-4 xl:grid-cols-6">
          {ordered.map((cat) => {
            const color = TILE_COLORS[cat.slug] ?? cat.color ?? '#1c44b4';
            return (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                style={{ backgroundColor: color }}
                className="group flex min-h-11 items-center gap-2 rounded-[6px] px-2.5 py-2 text-white shadow-sm ring-1 ring-black/10 transition-all hover:-translate-y-0.5 hover:brightness-110 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
              >
                <CategoryIcon name={cat.icon} className="h-4 w-4 shrink-0 opacity-90" />
                <span className="min-w-0 flex-1 truncate text-[11.5px] font-extrabold uppercase tracking-wide sm:text-xs">
                  <T en={cat.en} hi={cat.hi} />
                </span>
                <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100 sm:block" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

import { Hammer, Info, LayoutGrid, Newspaper, Wrench } from 'lucide-react';
import { getAllPosts, getCategories, getTools } from '@/lib/content';
import { T } from '@/components/i18n/T';

export function CatalogStats() {
  const posts = getAllPosts();
  const categories = getCategories();
  const tools = getTools();
  const liveTools = tools.filter((t) => t.available).length;
  const plannedTools = tools.length - liveTools;

  const stats = [
    {
      value: posts.length,
      en: 'Published updates',
      hi: 'प्रकाशित अपडेट',
      Icon: Newspaper,
    },
    {
      value: categories.length,
      en: 'Categories',
      hi: 'श्रेणियां',
      Icon: LayoutGrid,
    },
    {
      value: liveTools,
      en: 'Working tools',
      hi: 'वर्किंग टूल्स',
      Icon: Wrench,
    },
    {
      value: plannedTools,
      en: 'Planned tools',
      hi: 'प्लान्ड टूल्स',
      Icon: Hammer,
    },
  ];

  return (
    <div
      className="surface overflow-hidden rounded-card-lg shadow-card-strong"
      aria-label="Catalog counts, derived from published content"
    >
      <span aria-hidden="true" className="block h-1 w-full bg-gradient-to-r from-primary-700 via-primary-500 to-gold-400" />
      <div className="flex items-center gap-1.5 border-b border-border bg-surface-2/50 px-3 py-2 text-xs leading-snug text-muted sm:px-5">
        <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <T
          en="Catalog counts only — data-derived, not traffic statistics."
          hi="केवल कैटलॉग गणना — डेटा-आधारित, ट्रैफिक आंकड़े नहीं।"
        />
      </div>
      <div className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
        {stats.map(({ value, en, hi, Icon }) => (
          <div
            key={en}
            className="group flex min-w-0 items-center gap-2.5 bg-gradient-to-b from-transparent to-primary-50/30 px-3 py-3.5 transition-colors hover:to-primary-50/70 dark:to-transparent dark:hover:to-primary-500/10 sm:gap-3 sm:px-5 sm:py-4"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600 ring-1 ring-primary-100 transition-transform group-hover:scale-105 dark:from-primary-500/15 dark:to-primary-500/10 dark:text-primary-300 dark:ring-primary-500/20 sm:h-10 sm:w-10">
              <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xl font-extrabold leading-none tracking-tight text-navy tabular-nums dark:text-text sm:text-2xl">
                {value}
              </span>
              <span className="mt-1 block text-xs font-medium leading-snug text-muted">
                <T en={en} hi={hi} />
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

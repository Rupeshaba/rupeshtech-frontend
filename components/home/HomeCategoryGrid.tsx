import Link from 'next/link';
import { CategoryIcon } from '@/components/CategoryIcon';
import { T } from '@/components/i18n/T';
import { getCategories, getAllPosts } from '@/lib/content';

export function HomeCategoryGrid() {
  const categories = getCategories();
  const posts = getAllPosts();
  const counts = new Map<string, number>();
  for (const post of posts) counts.set(post.category, (counts.get(post.category) ?? 0) + 1);

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
      {categories.map((c) => {
        const count = counts.get(c.slug) ?? 0;
        const accent = /^#[0-9a-f]{6}$/i.test(c.color) ? c.color : '#1c44b4';
        return (
          <Link
            key={c.slug}
            href={`/${c.slug}`}
            className="card-quiet group flex min-h-[78px] items-center gap-3 px-3 py-3"
          >
            <span
              style={{ backgroundColor: `${accent}14`, color: accent }}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-[9px]"
            >
              <CategoryIcon name={c.icon} className="h-4.5 w-4.5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold leading-snug text-navy group-hover:text-primary-700 dark:text-text dark:group-hover:text-primary-300">
                <T en={c.en} hi={c.hi} />
              </span>
              <span className="mt-0.5 block text-xs text-muted tabular-nums">
                <T en={`${count} ${count === 1 ? 'update' : 'updates'}`} hi={`${count} अपडेट`} />
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}

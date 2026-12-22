import Link from 'next/link';
import { ArrowRight, CalendarDays, MapPin, Timer, Users } from 'lucide-react';
import { T } from '@/components/i18n/T';
import { Countdown } from '@/components/Countdown';
import { getCategory } from '@/lib/content';
import { formatDate } from '@/lib/utils';
import type { Post } from '@/lib/types';

export function HomeClosingSoon({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => {
        const cat = getCategory(post.category);
        const href = `/${post.category}/${post.slug}`;
        return (
          <Link key={post.slug} href={href} className="card-quiet group flex flex-col p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-danger-700 dark:text-danger-300">
                <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                <T en="Closing soon" hi="जल्द बंद" />
              </span>
              {post.lastDate ? <Countdown lastDate={post.lastDate} /> : null}
            </div>
            <h3 className="mt-2 line-clamp-2 text-[15px] font-bold leading-snug text-navy group-hover:text-primary-700 dark:text-text dark:group-hover:text-primary-300">
              <T en={post.title} hi={post.titleHi} />
            </h3>
            {post.organization ? (
              <p className="mt-1 line-clamp-1 text-xs font-medium text-text-soft">{post.organization}</p>
            ) : null}
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              {cat ? (
                <span className="font-medium" style={{ color: cat.color }}>
                  <T en={cat.en} hi={cat.hi} />
                </span>
              ) : null}
              {post.totalPosts ? (
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" /> {post.totalPosts}
                </span>
              ) : null}
              {post.state ? (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {post.state}
                </span>
              ) : null}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
              {post.lastDate ? (
                <span className="inline-flex items-center gap-1.5 text-text-soft">
                  <CalendarDays className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  <T en="Last date" hi="अंतिम तिथि" />: <strong>{formatDate(post.lastDate)}</strong>
                </span>
              ) : <span />}
              <span className="inline-flex items-center gap-1 font-semibold text-primary-700 dark:text-primary-300">
                <T en="View" hi="देखें" />
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

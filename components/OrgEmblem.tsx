'use client';

import { Shield, Anchor, TrainFront, Landmark, GraduationCap } from 'lucide-react';
import { CategoryIcon } from '@/components/CategoryIcon';
import { useContent } from '@/components/ContentProvider';
import type { Post } from '@/lib/types';

const tones = {
  blue: 'from-primary-600 to-primary-800',
  indigo: 'from-indigo-500 to-indigo-700',
  emerald: 'from-emerald-500 to-emerald-700',
  amber: 'from-amber-500 to-orange-600',
  violet: 'from-violet-500 to-purple-700',
  sky: 'from-sky-500 to-blue-700',
};

function pick(post: Post): { Icon: typeof Shield; tone: keyof typeof tones } {
  const hay = `${post.organization ?? ''} ${post.title}`;
  if (/navy/i.test(hay)) return { Icon: Anchor, tone: 'indigo' };
  if (/police|constable|upprpb|csbc|crpf|bsf|army|defence|agniveer/i.test(hay)) {
    return { Icon: Shield, tone: 'blue' };
  }
  if (/railway|rrb/i.test(hay)) return { Icon: TrainFront, tone: 'emerald' };
  if (/board|cbse|bseb|university|lnmu|stet|ctet|deled|education/i.test(hay)) {
    return { Icon: GraduationCap, tone: 'violet' };
  }
  if (/ssc|staff selection|commission|bpsc|uppsc|rbi|reserve bank|ministry|government|scholarship/i.test(hay)) {
    return { Icon: Landmark, tone: 'amber' };
  }
  return { Icon: Landmark, tone: 'sky' };
}

export function OrgEmblem({ post, className = 'h-12 w-12' }: { post: Post; className?: string }) {
  const { categories } = useContent();
  const cat = categories.find((c) => c.slug === post.category);
  const isJob = post.category === 'latest-jobs' || Boolean(post.organization);

  if (isJob) {
    const { Icon, tone } = pick(post);
    return (
      <span
        className={`grid shrink-0 place-items-center rounded-card bg-gradient-to-br ${tones[tone]} text-white shadow-card ring-1 ring-black/5 ${className}`}
        aria-hidden="true"
      >
        <Icon className="h-1/2 w-1/2" />
      </span>
    );
  }

  return (
    <span
      className="grid shrink-0 place-items-center rounded-card bg-primary-50 text-primary-600 ring-1 ring-primary-100 dark:bg-primary-500/15 dark:text-primary-300 dark:ring-primary-500/20"
      aria-hidden="true"
    >
      <CategoryIcon name={cat?.icon ?? 'file'} className="h-1/2 w-1/2" />
    </span>
  );
}

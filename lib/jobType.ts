import type { Post } from '@/lib/types';

export type JobType = 'central' | 'state' | 'teaching' | 'defence';

const DEFENCE = /police|constable|navy|army|air force|defence|defense|agniveer|crpf|bsf|cisf|itbp|ssb|military|gd constable|paramilitary/i;
const TEACHING = /teacher|teaching|\btet\b|ctet|stet|deled|lecturer|shikshak|shiksha|professor|education board|school examination/i;
const CENTRAL = /\bssc\b|staff selection|rrb|railway|rbi|reserve bank|indian navy|union|central|ministry|national|cbse|income tax|\bbank\b|ibps|sbi|upsc|isro|drdo|aiims|india post|nsp/i;

export function getJobType(post: Post): JobType {
  const hay = `${post.organization ?? ''} ${post.title}`;
  if (DEFENCE.test(hay)) return 'defence';
  if (TEACHING.test(hay)) return 'teaching';
  if (CENTRAL.test(hay)) return 'central';
  return 'state';
}

export const jobTypes: { value: JobType; en: string; hi: string }[] = [
  { value: 'central', en: 'Central', hi: 'केंद्रीय' },
  { value: 'state', en: 'State', hi: 'राज्य' },
  { value: 'teaching', en: 'Teaching', hi: 'टीचिंग' },
  { value: 'defence', en: 'Defence', hi: 'डिफेंस' },
];

import Link from 'next/link';
import { CategoryIcon } from '@/components/CategoryIcon';
import { T } from '@/components/i18n/T';
import type { CategoryDef } from '@/lib/types';

const shortLabels: Record<string, { en: string; hi: string }> = {
  'latest-jobs': { en: 'Jobs', hi: 'जॉब्स' },
  result: { en: 'Results', hi: 'रिजल्ट' },
  'admit-card': { en: 'Admit Card', hi: 'एडमिट कार्ड' },
  'answer-key': { en: 'Answer Key', hi: 'आंसर की' },
  admission: { en: 'Admission', hi: 'एडमिशन' },
  syllabus: { en: 'Syllabus', hi: 'सिलेबस' },
  scholarship: { en: 'Scholarship', hi: 'स्कॉलरशिप' },
  'sarkari-yojana': { en: 'Yojana', hi: 'योजना' },
  university: { en: 'University', hi: 'यूनिवर्सिटी' },
  documents: { en: 'Documents', hi: 'डॉक्यूमेंट्स' },
  career: { en: 'Career', hi: 'करियर' },
  'current-affairs': { en: 'Current Affairs', hi: 'करेंट अफेयर्स' },
};

export function CategoryCard({ category }: { category: CategoryDef }) {
  const label = shortLabels[category.slug] ?? { en: category.en, hi: category.hi };
  const accent = /^#[0-9a-f]{6}$/i.test(category.color) ? category.color : '#2148e8';
  return (
    <Link
      href={`/${category.slug}`}
      style={{ borderTopColor: accent }}
      className="group surface flex flex-col items-center justify-center gap-2 border-t-[3px] px-1.5 py-3 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-200 hover:border-t-[3px] hover:shadow-card-hover sm:gap-2.5 sm:px-3 sm:py-4"
    >
      <span
        style={{ backgroundColor: `${accent}18`, color: accent }}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-btn transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11"
      >
        <CategoryIcon name={category.icon} className="h-5 w-5" />
      </span>
      <span className="block break-words text-[0.7rem] font-bold leading-tight text-navy transition-colors group-hover:text-primary-600 dark:text-text dark:group-hover:text-primary-300 sm:text-[0.8125rem]">
        <T en={label.en} hi={label.hi} />
      </span>
    </Link>
  );
}

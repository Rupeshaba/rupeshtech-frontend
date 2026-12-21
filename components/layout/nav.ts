export interface NavItem {
  href: string;
  key: string;
  en: string;
  hi: string;
}

export const primaryNav: NavItem[] = [
  { href: '/latest-jobs', key: 'jobs', en: 'Jobs', hi: 'नौकरी' },
  { href: '/result', key: 'results', en: 'Results', hi: 'रिजल्ट' },
  { href: '/admit-card', key: 'admit', en: 'Admit Card', hi: 'एडमिट कार्ड' },
  { href: '/answer-key', key: 'answer', en: 'Answer Key', hi: 'आंसर की' },
  { href: '/tools', key: 'tools', en: 'Tools', hi: 'टूल्स' },
];

export const examNav: NavItem[] = [
  { href: '/admission', key: 'admission', en: 'Admission', hi: 'एडमिशन' },
  { href: '/syllabus', key: 'syllabus', en: 'Syllabus', hi: 'सिलेबस' },
  { href: '/scholarship', key: 'scholar', en: 'Scholarship', hi: 'स्कॉलरशिप' },
  { href: '/sarkari-yojana', key: 'yojana', en: 'Sarkari Yojana', hi: 'सरकारी योजना' },
  { href: '/university', key: 'university', en: 'University', hi: 'यूनिवर्सिटी' },
  { href: '/documents', key: 'documents', en: 'Documents', hi: 'डॉक्यूमेंट्स' },
  { href: '/career', key: 'career', en: 'Career', hi: 'करियर' },
  { href: '/current-affairs', key: 'affairs', en: 'Current Affairs', hi: 'करेंट अफेयर्स' },
  { href: '/categories', key: 'categories', en: 'All Categories', hi: 'सभी श्रेणियां' },
];

export const mobileNav: NavItem[] = [
  { href: '/', key: 'home', en: 'Home', hi: 'होम' },
  ...primaryNav,
  ...examNav,
];

/** Kept as an alias for compatibility with older imports. */
export const mainNav: NavItem[] = primaryNav;

export function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

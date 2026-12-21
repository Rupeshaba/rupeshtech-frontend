export interface KV {
  label: string;
  value: string;
}

export interface VacancyRow {
  post: string;
  total: string;
  eligibility: string;
}

export interface PostLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface FAQ {
  q: string;
  a: string;
}

export type PostBadge = 'new' | 'out' | 'last-date' | 'extended' | 'result-out';

export interface Post {
  slug: string;
  category: string;
  title: string;
  titleHi?: string;
  organization?: string;
  state?: string;
  qualification?: string[];
  postName?: string;
  totalPosts?: string;
  badge?: PostBadge;
  excerpt: string;
  excerptHi?: string;
  /** simple paragraph content; headings use "## " prefix */
  body?: string[];
  dates?: KV[];
  fee?: KV[];
  ageLimit?: KV[];
  vacancy?: VacancyRow[];
  eligibility?: string[];
  selection?: string[];
  howToApply?: string[];
  links?: PostLink[];
  faqs?: FAQ[];
  tags?: string[];
  lastDate?: string;
  publishedAt: string;
  updatedAt?: string;
  views?: number;
  featured?: boolean;
  /** ISO timestamp when the official details were last manually verified. */
  verifiedAt?: string;
  /** Explicit verification flag; false marks a post as unverified regardless of links. */
  verified?: boolean;
}

export interface SiteConfig {
  name: string;
  domain: string;
  url: string;
  tagline: string;
  taglineHi: string;
  description: string;
  descriptionHi: string;
  logoUrl: string;
  faviconUrl: string;
  email: string;
  whatsappChannel: string;
  telegram: string;
  youtube: string;
  instagram: string;
  facebook: string;
  twitter: string;
}

export type CategoryIcon =
  | 'briefcase'
  | 'award'
  | 'ticket'
  | 'key'
  | 'graduation'
  | 'book'
  | 'wallet'
  | 'landmark'
  | 'building'
  | 'file'
  | 'compass'
  | 'newspaper';

export interface CategoryDef {
  slug: string;
  en: string;
  hi: string;
  descriptionEn: string;
  descriptionHi: string;
  icon: CategoryIcon;
  color: string;
}

export type ToolCategory = 'pdf' | 'image' | 'sarkari';

export interface ToolMeta {
  slug: string;
  category: ToolCategory;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  icon: string;
  available: boolean;
  popular?: boolean;
  keywords?: string[];
}

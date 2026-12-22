import type { ReactNode } from 'react';
import {
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  AlertCircle,
  ArrowUpRight,
  Link2,
} from 'lucide-react';
import type { KV, VacancyRow, PostLink, FAQ } from '@/lib/types';
import { isUsableHref, isRealExternalHref } from '@/lib/contentStatus';
import { slugify } from '@/lib/utils';
import { T } from '@/components/i18n/T';

export type SectionTone =
  | 'primary'
  | 'dates'
  | 'fee'
  | 'age'
  | 'vacancy'
  | 'eligibility'
  | 'selection'
  | 'apply'
  | 'faq';

const sectionToneStyles: Record<SectionTone, { card: string; header: string; icon: string; title: string }> = {
  primary: {
    card: 'border-primary-200/80 dark:border-primary-500/25',
    header: 'bg-gradient-to-r from-primary-700 to-primary-600',
    icon: 'bg-white/15 text-white ring-white/25',
    title: 'text-white',
  },
  dates: {
    card: 'border-amber-200/80 dark:border-amber-500/25',
    header: 'bg-gradient-to-r from-amber-600 to-orange-600',
    icon: 'bg-white/15 text-white ring-white/25',
    title: 'text-white',
  },
  fee: {
    card: 'border-emerald-200/80 dark:border-emerald-500/25',
    header: 'bg-gradient-to-r from-emerald-700 to-teal-600',
    icon: 'bg-white/15 text-white ring-white/25',
    title: 'text-white',
  },
  age: {
    card: 'border-violet-200/80 dark:border-violet-500/25',
    header: 'bg-gradient-to-r from-violet-700 to-purple-600',
    icon: 'bg-white/15 text-white ring-white/25',
    title: 'text-white',
  },
  vacancy: {
    card: 'border-sky-200/80 dark:border-sky-500/25',
    header: 'bg-gradient-to-r from-sky-700 to-blue-600',
    icon: 'bg-white/15 text-white ring-white/25',
    title: 'text-white',
  },
  eligibility: {
    card: 'border-teal-200/80 dark:border-teal-500/25',
    header: 'bg-gradient-to-r from-teal-700 to-cyan-600',
    icon: 'bg-white/15 text-white ring-white/25',
    title: 'text-white',
  },
  selection: {
    card: 'border-indigo-200/80 dark:border-indigo-500/25',
    header: 'bg-gradient-to-r from-indigo-700 to-blue-600',
    icon: 'bg-white/15 text-white ring-white/25',
    title: 'text-white',
  },
  apply: {
    card: 'border-rose-200/80 dark:border-rose-500/25',
    header: 'bg-gradient-to-r from-rose-700 to-pink-600',
    icon: 'bg-white/15 text-white ring-white/25',
    title: 'text-white',
  },
  faq: {
    card: 'border-fuchsia-200/80 dark:border-fuchsia-500/25',
    header: 'bg-gradient-to-r from-fuchsia-700 to-pink-600',
    icon: 'bg-white/15 text-white ring-white/25',
    title: 'text-white',
  },
};

export function SectionCard({
  title,
  titleHi,
  icon,
  children,
  className = '',
  order,
  tone = 'primary',
}: {
  title: string;
  titleHi?: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  order?: number;
  tone?: SectionTone;
}) {
  const style = sectionToneStyles[tone];
  return (
    <section style={order !== undefined ? { order } : undefined} className={`surface overflow-hidden border ${style.card} ${className}`}>
      <div className={`flex items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-3 ${style.header}`}>
        {icon ? <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-md ring-1 sm:h-8 sm:w-8 sm:rounded-lg [&>svg]:h-4 [&>svg]:w-4 sm:[&>svg]:h-[17px] sm:[&>svg]:w-[17px] ${style.icon}`}>{icon}</span> : null}
        <h2 className={`min-w-0 font-display text-[15px] font-extrabold leading-snug tracking-tight sm:text-base ${style.title}`}><T en={title} hi={titleHi} /></h2>
      </div>
      <div className="p-3 sm:p-5">{children}</div>
    </section>
  );
}

export function KVTable({ rows }: { rows: KV[] }) {
  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-md border border-border">
      <table className="w-full text-[13px] sm:text-sm">
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.label} className={i % 2 === 0 ? 'bg-surface' : 'bg-surface-2/40'}>
              <th className="w-[42%] border-r border-border px-2.5 py-2.5 text-left align-top font-semibold text-text-soft sm:w-1/2 sm:px-4 sm:py-3">
                {r.label}
              </th>
              <td className="px-2.5 py-2.5 align-top font-medium text-text break-words sm:px-4 sm:py-3">{r.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function VacancyTable({ rows }: { rows: VacancyRow[] }) {
  return (
    <div className="min-w-0 max-w-full overflow-x-auto rounded-md border border-border">
      <table className="w-full min-w-[400px] table-fixed text-[13px] sm:min-w-[480px] sm:text-sm">
        <thead>
          <tr className="bg-surface-2/40 text-left text-[0.68rem] font-bold uppercase tracking-wider text-muted sm:text-[0.7rem]">
            <th className="w-[42%] px-2.5 py-2 sm:px-4 sm:py-2.5"><T en="Post" hi="पद" /></th>
            <th className="w-[16%] px-2.5 py-2 sm:px-4 sm:py-2.5"><T en="Posts" hi="पद संख्या" /></th>
            <th className="px-2.5 py-2 sm:px-4 sm:py-2.5"><T en="Qualification" hi="योग्यता" /></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.post} className={i % 2 === 0 ? 'bg-surface' : 'bg-surface-2/40'}>
              <td className="px-2.5 py-2 font-semibold text-text sm:px-4 sm:py-2.5">{r.post}</td>
              <td className="px-2.5 py-2 font-bold text-primary-600 dark:text-primary-300 sm:px-4 sm:py-2.5">{r.total}</td>
              <td className="px-2.5 py-2 text-muted sm:px-4 sm:py-2.5">{r.eligibility}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BPList({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag
      className={`space-y-2 text-sm leading-relaxed ${ordered ? 'list-decimal pl-5' : 'list-none'}`}
    >
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5">
          {ordered ? null : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-600 dark:text-success-400" />
          )}
          <span className="text-text">{item}</span>
        </li>
      ))}
    </Tag>
  );
}

export function OfficialLinkItem({
  link,
  stacked = false,
}: {
  link: PostLink;
  stacked?: boolean;
}) {
  const usable = isUsableHref(link.href);
  const external = isRealExternalHref(link.href);

  if (!usable) {
    return (
      <div
        className={`flex items-center justify-between gap-2 rounded-btn border border-dashed border-border-strong bg-surface-2/60 px-4 py-3 text-sm ${
          stacked ? '' : ''
        }`}
        aria-disabled="true"
      >
        <span className="min-w-0">
          <span className="block font-semibold text-text-soft">{link.label}</span>
          <span className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-muted">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <T en="Open official website" hi="आधिकारिक वेबसाइट खोलें" />
          </span>
        </span>
        <AlertCircle className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
      </div>
    );
  }

  const primary = Boolean(link.primary);
  return (
    <a
      href={link.href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`flex items-center justify-between gap-2 rounded-btn px-4 py-3 text-sm font-semibold transition-colors active:scale-[0.99] ${
        primary
          ? 'bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 text-white shadow-md hover:brightness-95'
          : 'border border-primary-100 bg-white text-text hover:border-accent-300 hover:bg-accent-50 hover:text-accent-700 dark:border-primary-500/20 dark:bg-surface dark:hover:bg-accent-500/10 dark:hover:text-accent-200'
      }`}
    >
      <span className="min-w-0">{link.label}</span>
      <span
        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
          primary ? 'bg-white/20' : 'bg-surface-2'
        }`}
      >
        {external ? (
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </span>
    </a>
  );
}

export function ImportantLinks({
  links,
  layout = 'grid',
}: {
  links: PostLink[];
  layout?: 'grid' | 'stack';
}) {
  return (
    <div className={layout === 'grid' ? 'grid grid-cols-1 gap-2.5 sm:grid-cols-2' : 'space-y-2'}>
      {links.map((l) => (
        <OfficialLinkItem key={l.label} link={l} stacked={layout === 'stack'} />
      ))}
    </div>
  );
}

export function TocList({
  headings,
  className = '',
}: {
  headings: { id: string; text: string }[];
  className?: string;
}) {
  if (!headings.length) return null;
  return (
    <nav aria-label="On this page" className={className}>
      <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
        <T en="On this page" hi="इस पेज पर" />
      </p>
      <ol className="space-y-1">
        {headings.map((h, i) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className="flex gap-2 rounded-btn px-2 py-1.5 text-sm leading-snug text-text-soft transition-colors hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-500/10 dark:hover:text-primary-200"
            >
              <span className="mt-0.5 text-[11px] font-bold text-muted">{i + 1}.</span>
              <span>{h.text}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function extractHeadings(body?: string[]): { id: string; text: string }[] {
  if (!body?.length) return [];
  const seen = new Map<string, number>();
  const out: { id: string; text: string }[] = [];
  for (const line of body) {
    let text = '';
    if (line.startsWith('## ')) text = line.slice(3).trim();
    else if (line.startsWith('### ')) text = line.slice(4).trim();
    else continue;
    if (!text) continue;
    const base = slugify(text) || 'section';
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    out.push({ id: count ? `${base}-${count + 1}` : base, text });
  }
  return out;
}

export function FAQSection({ faqs, order }: { faqs: FAQ[]; order?: number }) {
  return (
    <SectionCard title="Frequently Asked Questions" titleHi="अक्सर पूछे जाने वाले सवाल" icon={<HelpCircle className="h-5 w-5" />} order={order} tone="faq">
      <div className="divide-y divide-border">
        {faqs.map((f, i) => (
          <details key={i} className="group py-3" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-text">
              {f.q}
              <ChevronDown className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-2 text-sm leading-relaxed muted">{f.a}</p>
          </details>
        ))}
      </div>
    </SectionCard>
  );
}

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-text">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function ArticleBody({ body }: { body: string[] }) {
  const nodes: ReactNode[] = [];
  let bullets: string[] = [];
  let ordered: string[] = [];
  let paragraphs: string[] = [];
  const slugCounts = new Map<string, number>();

  const headingId = (text: string) => {
    const base = slugify(text) || 'section';
    const count = slugCounts.get(base) ?? 0;
    slugCounts.set(base, count + 1);
    return count ? `${base}-${count + 1}` : base;
  };

  const flushList = () => {
    if (bullets.length) {
      nodes.push(
        <ul key={`ul-${nodes.length}`} className="mb-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed sm:text-base">
          {bullets.map((b, i) => (
            <li key={i}>{renderInline(b)}</li>
          ))}
        </ul>,
      );
      bullets = [];
    }
    if (ordered.length) {
      nodes.push(
        <ol key={`ol-${nodes.length}`} className="mb-4 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed sm:text-base">
          {ordered.map((b, i) => (
            <li key={i}>{renderInline(b)}</li>
          ))}
        </ol>,
      );
      ordered = [];
    }
  };

  const flushParagraph = () => {
    if (!paragraphs.length) return;
    const text = paragraphs.join(' ').trim();
    paragraphs = [];
    if (!text) return;
    nodes.push(
      <p key={`p-${nodes.length}`} className="mb-4 text-sm leading-relaxed text-text-soft sm:text-base">
        {renderInline(text)}
      </p>,
    );
  };

  const flush = () => {
    flushParagraph();
    flushList();
  };

  for (const rawLine of body) {
    const line = rawLine.trim();
    if (!line) {
      flush();
      continue;
    }
    if (line.startsWith('## ')) {
      flush();
      const text = line.slice(3).trim();
      nodes.push(
        <h2
          key={`h-${nodes.length}`}
          id={headingId(text)}
          className="mb-3 mt-8 scroll-mt-28 rounded-[4px] bg-gradient-to-r from-primary-700 to-primary-600 px-3.5 py-2 font-display text-base font-extrabold tracking-tight text-white shadow-sm first:mt-0 sm:text-lg"
        >
          {renderInline(text)}
        </h2>,
      );
    } else if (line.startsWith('### ')) {
      flush();
      const text = line.slice(4).trim();
      nodes.push(
        <h3 key={`h3-${nodes.length}`} id={headingId(text)} className="mb-2 mt-6 flex scroll-mt-28 items-center gap-2 text-[15px] font-extrabold text-primary-800 before:h-2 before:w-2 before:rounded-sm before:bg-accent-500 before:content-[''] dark:text-primary-200">
          {renderInline(text)}
        </h3>,
      );
    } else if (line.startsWith('#### ')) {
      flush();
      nodes.push(
        <h4 key={`h4-${nodes.length}`} className="mt-4 mb-2 text-[0.95rem] font-bold text-text">
          {renderInline(line.slice(5))}
        </h4>,
      );
    } else if (/^[-*]\s+/.test(line)) {
      flushParagraph();
      if (ordered.length) flushList();
      bullets.push(line.replace(/^[-*]\s+/, ''));
    } else if (/^\d+[.)]\s+/.test(line)) {
      flushParagraph();
      if (bullets.length) flushList();
      ordered.push(line.replace(/^\d+[.)]\s+/, ''));
    } else if (line.startsWith('> ')) {
      flush();
      nodes.push(
        <blockquote key={`q-${nodes.length}`} className="mb-4 rounded-r-[4px] border-l-4 border-accent-500 bg-warning-50/70 px-4 py-3 text-sm font-medium leading-relaxed text-text dark:bg-warning-500/10 sm:text-[15px]">
          {renderInline(line.slice(2))}
        </blockquote>,
      );
    } else if (/^[-*_]{3,}$/.test(line)) {
      flush();
      nodes.push(<hr key={`hr-${nodes.length}`} className="my-6 border-border" />);
    } else {
      flushList();
      paragraphs.push(line);
    }
  }
  flush();

  return <div>{nodes}</div>;
}

export const sectionIcons = {
  dates: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  fee: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  age: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  vacancy: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  selection: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>,
};

export function ShareButtons({ links }: { links: PostLink[] }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          {...(l.href.startsWith('http') || l.href === '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className={`inline-flex items-center justify-center gap-2 rounded-btn px-4 py-2.5 text-sm font-semibold transition-colors ${
            l.primary
              ? 'bg-primary-600 text-white hover:bg-primary-700'
              : 'border border-border bg-surface text-text hover:bg-surface-2'
          }`}
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}

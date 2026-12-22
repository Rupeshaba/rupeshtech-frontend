'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, Wrench, Sparkles, CheckCircle2, Clock } from 'lucide-react';
import { useContent } from '@/components/ContentProvider';
import { ToolIcon } from '@/components/ToolIcon';
import { useLang } from '@/components/i18n/LanguageProvider';
import {
  toolGroups,
  groupOrder,
  getToolGroup,
  type ToolGroup,
} from '@/lib/toolGroups';

type GroupFilter = 'all' | ToolGroup;
type Availability = 'all' | 'live' | 'planned';

export function ToolsExplorer({ initialGroup = 'all' }: { initialGroup?: string }) {
  const { t, lang } = useLang();
  const { tools } = useContent();
  const initial: GroupFilter =
    initialGroup === 'all' || groupOrder.includes(initialGroup as ToolGroup)
      ? (initialGroup as GroupFilter)
      : 'all';
  const [group, setGroup] = useState<GroupFilter>(initial);
  const [q, setQ] = useState('');
  const [availability, setAvailability] = useState<Availability>('all');

  const counts = useMemo(() => {
    const c: Record<GroupFilter, number> = {
      all: tools.length,
      pdf: 0,
      image: 0,
      document: 0,
      form: 0,
      utility: 0,
    };
    for (const tool of tools) c[getToolGroup(tool.slug, tool.category)] += 1;
    return c;
  }, []);

  const liveCount = useMemo(() => tools.filter((x) => x.available).length, []);
  const plannedCount = tools.length - liveCount;

  const tabs: { value: GroupFilter; en: string; hi: string }[] = [
    { value: 'all', en: 'All Tools', hi: 'सभी टूल्स' },
    ...groupOrder.map((g) => ({ value: g, en: toolGroups[g].en, hi: toolGroups[g].hi })),
  ];

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return tools.filter((tool) => {
      const g = getToolGroup(tool.slug, tool.category);
      const matchGroup = group === 'all' || g === group;
      const matchAvail =
        availability === 'all' || (availability === 'live' ? tool.available : !tool.available);
      const haystack = `${tool.name} ${tool.nameHi} ${tool.description} ${tool.descriptionHi} ${tool.slug} ${(tool.keywords ?? []).join(' ')}`.toLowerCase();
      const matchQ = !query || haystack.includes(query);
      return matchGroup && matchAvail && matchQ;
    });
  }, [group, q, availability]);

  const reset = () => {
    setQ('');
    setGroup('all');
    setAvailability('all');
  };

  return (
    <div>
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-wrap" role="tablist" aria-label={t('Tool categories', 'टूल श्रेणियां')}>
          {tabs.map((tab) => {
            const active = group === tab.value;
            const colors: Record<string,string> = { all:'#1d4ed8', pdf:'#dc2626', image:'#7c3aed', form:'#059669', calc:'#c2410c' };
            const color = colors[tab.value] ?? '#334155';
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setGroup(tab.value)}
                style={{ backgroundColor: color }}
                className={`flex min-h-10 items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-white shadow-sm ring-1 ring-black/10 transition hover:brightness-110 ${active ? 'ring-2 ring-gold-400 brightness-110' : 'opacity-95'}`}
              >
                <span className="min-w-0 truncate text-[11px] font-extrabold uppercase tracking-wide sm:text-xs">{t(tab.en, tab.hi)}</span>
                <span className="inline-flex min-w-[1.25rem] items-center justify-center rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-bold">{counts[tab.value]}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('Search tools...', 'टूल्स खोजें...')}
            className="h-10 w-full rounded-md border border-border bg-surface pl-10 pr-4 text-[13px] text-text outline-none transition-colors placeholder:text-muted focus:border-primary-500 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-500/20"
            aria-label={t('Search tools', 'टूल्स खोजें')}
          />
        </div>
      </div>

      {/* Live vs planned filter */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { value: 'all', label: t(`All (${tools.length})`, `सभी (${tools.length})`) },
              { value: 'live', label: t(`Live · working (${liveCount})`, `चालू (${liveCount})`) },
              { value: 'planned', label: t(`Coming soon (${plannedCount})`, `जल्द आ रहे (${plannedCount})`) },
            ] as { value: Availability; label: string }[]
          ).map((opt) => {
            const active = availability === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setAvailability(opt.value)}
                aria-pressed={active}
                className={`inline-flex h-9 items-center gap-1.5 rounded-pill px-3 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-primary-50 text-primary-700 ring-1 ring-primary-200 dark:bg-primary-500/15 dark:text-primary-200 dark:ring-primary-500/25'
                    : 'border border-border bg-surface text-text-soft hover:bg-surface-2'
                }`}
              >
                {opt.value === 'live' ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : opt.value === 'planned' ? (
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                ) : null}
                {opt.label}
              </button>
            );
          })}
        </div>
        <p className="text-xs font-medium text-muted" aria-live="polite">
          {t('Showing', 'दिख रहे')} <strong className="text-text">{filtered.length}</strong>{' '}
          {t('tools', 'टूल्स')}
        </p>
      </div>

      {filtered.length ? (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {filtered.map((tool) => {
            const g = getToolGroup(tool.slug, tool.category);
            const meta = toolGroups[g];
            const live = tool.available;
            return (
              <Link
                key={tool.slug}
                href={`/tools/${tool.category}/${tool.slug}`}
                className={`group surface flex flex-col p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-card-hover dark:hover:border-primary-500/30 ${
                  live ? '' : 'border-dashed bg-surface-2/40'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] text-white shadow-sm"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${meta.from}, ${meta.to})`,
                    }}
                  >
                    <ToolIcon name={tool.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-bold leading-snug text-navy transition-colors group-hover:text-primary-600 dark:text-text dark:group-hover:text-primary-300">
                        {lang === 'hi' ? tool.nameHi : tool.name}
                      </h3>
                      {!live ? (
                        <span className="shrink-0 rounded-pill border border-border bg-surface-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-text-soft">
                          {t('Soon', 'जल्द')}
                        </span>
                      ) : tool.popular ? (
                        <span className="shrink-0 rounded-pill bg-warning-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-warning-700 dark:bg-warning-500/15 dark:text-warning-300">
                          {t('Popular', 'लोकप्रिय')}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-text-soft">
                  {lang === 'hi' ? tool.descriptionHi : tool.description}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                    {lang === 'hi' ? meta.hi : meta.en}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-300">
                    {live ? t('Open', 'खोलें') : t('Preview', 'देखें')}{' '}
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="surface flex flex-col items-center justify-center px-6 py-14 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-card bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300">
            <Wrench className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="mt-4 text-base font-bold text-text">
            {t('No tools match these filters.', 'इन फ़िल्टर से कोई टूल नहीं मिला।')}
          </p>
          <p className="mt-1 max-w-sm text-sm text-muted">
            {t('Try another search term, category or availability filter.', 'दूसरा सर्च शब्द, श्रेणी या उपलब्धता फ़िल्टर आज़माएं।')}
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex items-center gap-1.5 rounded-btn bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 active:scale-95"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {t('Reset filters', 'फ़िल्टर हटाएं')}
          </button>
        </div>
      )}
    </div>
  );
}

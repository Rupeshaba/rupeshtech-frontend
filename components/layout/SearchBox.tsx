'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { Clock, Search, TrendingUp } from 'lucide-react';
import { useLang } from '@/components/i18n/LanguageProvider';
import { useContent, type SearchSuggestion } from '@/components/ContentProvider';

const RECENT_KEY = 'rt-recent-searches';
const POPULAR = ['UP Police', 'SSC', 'RRB', 'Result', 'Admit Card', 'Bihar Police'];

export function SearchBox({
  className = '',
  size = 'md',
  autoFocus = false,
  withButton = false,
  initialQuery = '',
}: {
  className?: string;
  size?: 'md' | 'lg';
  autoFocus?: boolean;
  withButton?: boolean;
  initialQuery?: string;
}) {
  const router = useRouter();
  const { t, lang } = useLang();
  const { searchIndex } = useContent();
  const [q, setQ] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const lg = size === 'lg';
  const term = q.trim();
  const lower = term.toLowerCase();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(RECENT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setRecent(parsed.filter((x): x is string => typeof x === 'string').slice(0, 5));
      }
    } catch {
      // Local storage can be unavailable in private mode.
    }
  }, []);

  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  const matched = useMemo(() => {
    if (!lower) return [];
    const terms = lower.split(/\s+/).filter(Boolean);
    return searchIndex
      .filter((item) => {
        const hay = `${item.title} ${item.titleHi ?? ''} ${item.meta} ${item.keywords}`.toLowerCase();
        return terms.every((part) => hay.includes(part));
      })
      .slice(0, 6);
  }, [lower, searchIndex]);

  function remember(value: string) {
    const clean = value.trim();
    if (!clean) return;
    const next = [clean, ...recent.filter((r) => r.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
    setRecent(next);
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors.
    }
  }

  function go(value: string) {
    const clean = value.trim();
    if (!clean) return;
    remember(clean);
    setQ(clean);
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(clean)}`);
  }

  function goToSuggestion(item: SearchSuggestion) {
    remember(item.title);
    setQ(item.title);
    setOpen(false);
    router.push(item.href);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    go(q);
  }

  const showPanel = open && (Boolean(term) || recent.length > 0 || POPULAR.length > 0);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <form onSubmit={onSubmit} role="search">
        <Search
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted ${
            lg ? 'left-4 h-5 w-5' : 'left-3.5 h-4 w-4'
          }`}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              inputRef.current?.blur();
            }
          }}
          autoFocus={autoFocus}
          autoComplete="off"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-autocomplete="list"
          placeholder={t('Search jobs, results, exams, tools...', 'नौकरी, रिजल्ट, परीक्षा या टूल्स खोजें...')}
          className={`w-full rounded-pill font-medium text-text outline-none transition-colors placeholder:font-normal placeholder:text-muted ${
            lg
              ? 'h-14 border border-border bg-surface pl-12 pr-4 text-[15px] shadow-sm placeholder:text-muted focus:border-primary-400 focus:ring-4 focus:ring-primary-100 sm:text-base'
              : 'h-11 border border-border bg-surface-2 pl-10 pr-3 text-sm focus:border-primary-400 focus:bg-surface focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-500/20'
          } ${lg && withButton ? 'pr-14 sm:pr-32' : ''}`}
          aria-label={t('Search', 'खोजें')}
        />
        {withButton ? (
          <button
            type="submit"
            aria-label={t('Search', 'खोजें')}
            className="absolute right-1.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center gap-1.5 rounded-pill bg-primary-600 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary-700 sm:w-auto sm:px-6"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t('Search', 'खोजें')}</span>
          </button>
        ) : null}
      </form>

      {showPanel ? (
        <div
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-[70] overflow-hidden rounded-card border border-border bg-surface text-left shadow-card-strong"
        >
          {term && matched.length ? (
            <ul className="divide-y divide-border">
              {matched.map((item) => (
                <li key={item.href} role="option" aria-selected="false">
                  <button
                    type="button"
                    onClick={() => goToSuggestion(item)}
                    className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-primary-50 dark:hover:bg-primary-500/10"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-snug text-text">
                        {lang === 'hi' && item.titleHi ? item.titleHi : item.title}
                      </span>
                      {item.meta ? <span className="mt-0.5 block text-xs text-muted">{item.meta}</span> : null}
                    </span>
                    <Search className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : term ? (
            <p className="px-4 py-3 text-sm text-muted">
              {t('Press Enter to search for', 'खोजने के लिए Enter दबाएं:')} <strong className="text-text">{term}</strong>
            </p>
          ) : (
            <div className="space-y-3 p-4">
              {recent.length ? (
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {t('Recent searches', 'हाल की खोजें')}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {recent.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => go(item)}
                        className="rounded-pill border border-border bg-surface-2 px-3 py-1.5 text-xs font-medium text-text-soft hover:border-primary-200 hover:text-primary-700"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              <div>
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> {t('Popular searches', 'लोकप्रिय खोजें')}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {POPULAR.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => go(item)}
                      className="rounded-pill border border-border bg-surface-2 px-3 py-1.5 text-xs font-medium text-text-soft hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-500/10"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

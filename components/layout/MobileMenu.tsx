'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { X, Wrench, Send, MessageCircle, Youtube, Instagram, Facebook, ArrowRight, ChevronRight } from 'lucide-react';
import { useContent } from '@/components/ContentProvider';
import { configuredSocials } from '@/lib/siteSocials';
import { SearchBox } from './SearchBox';
import { BrandLogo } from './BrandLogo';
import { LangToggle } from './LangToggle';
import { primaryNav, examNav, isActive } from './nav';
import { useLang } from '@/components/i18n/LanguageProvider';

const socialIcons = { whatsapp: MessageCircle, telegram: Send, youtube: Youtube, instagram: Instagram, facebook: Facebook, twitter: Send } as const;

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const { t, lang } = useLang();
  const { site, categories } = useContent();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const socials = configuredSocials(site);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={t('Menu', 'मेनू')}>
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div
        id="mobile-menu"
        ref={panelRef}
        className="absolute right-0 top-0 flex h-full w-[90%] max-w-sm animate-slide-in-right flex-col bg-surface shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3.5">
          <Link href="/" onClick={onClose} className="flex items-center gap-2" aria-label="Rupesh Tech Home">
            <BrandLogo subtitle={false} logoUrl={site.logoUrl} />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t('Close menu', 'मेनू बंद करें')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-border bg-surface text-text-soft transition-colors hover:bg-surface-2 hover:text-text"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <SearchBox className="mb-4" />
          <div className="mb-4 flex min-h-11 items-center justify-between gap-2 rounded-btn border border-border bg-surface-2/60 px-3">
            <span className="text-xs font-semibold text-muted">{t('Language', 'भाषा')}</span>
            <LangToggle />
          </div>

          <p className="mb-2 text-[0.7rem] font-bold uppercase tracking-wider text-muted">
            {t('Main sections', 'मुख्य सेक्शन')}
          </p>
          <ul className="grid grid-cols-2 gap-1.5">
            {[{ href: '/', key: 'home', en: 'Home', hi: 'होम' }, ...primaryNav].map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-11 items-center justify-between rounded-btn px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-primary-600 font-semibold text-white dark:bg-primary-500'
                        : 'bg-surface-2/60 text-text-soft hover:bg-surface-2 hover:text-text'
                    }`}
                  >
                    {lang === 'hi' ? item.hi : item.en}
                    <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="mb-2 mt-5 text-[0.7rem] font-bold uppercase tracking-wider text-muted">
            {t('Exams & more', 'परीक्षा और अधिक')}
          </p>
          <ul className="divide-y divide-border overflow-hidden rounded-btn border border-border">
            {examNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-11 items-center justify-between gap-2 px-3 py-2.5 text-sm ${
                      active ? 'bg-primary-50 font-semibold text-primary-700 dark:bg-primary-500/15 dark:text-primary-200' : 'text-text-soft hover:bg-surface-2'
                    }`}
                  >
                    {lang === 'hi' ? item.hi : item.en}
                    <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mb-2 mt-5 flex items-center justify-between">
            <p className="text-[0.7rem] font-bold uppercase tracking-wider text-muted">
              {t('Browse categories', 'श्रेणियां')}
            </p>
            <Link
              href="/categories"
              onClick={onClose}
              className="inline-flex min-h-10 items-center text-xs font-bold text-primary-600 hover:underline dark:text-primary-300"
            >
              {t('View all', 'सभी देखें')} →
            </Link>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                onClick={onClose}
                className="rounded-pill border border-border bg-surface px-3 py-1.5 text-xs font-medium text-text-soft hover:border-primary-200 hover:text-primary-700"
              >
                {lang === 'hi' ? c.hi : c.en}
              </Link>
            ))}
          </div>

          <Link
            href="/tools"
            onClick={onClose}
            className="mt-5 flex min-h-12 items-center justify-between rounded-btn bg-primary-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
          >
            <span className="flex items-center gap-2">
              <Wrench className="h-4 w-4" /> {t('Explore free tools', 'फ्री टूल्स देखें')}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {socials.length ? (
            <div className="mt-5 flex items-center gap-2">
              {socials.map((s) => {
                const Icon = socialIcons[s.key];
                return (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-border bg-surface text-text-soft transition-colors hover:bg-surface-2 hover:text-primary-600"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

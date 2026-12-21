'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown, Menu, Search } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { LangToggle } from './LangToggle';
import { MobileMenu } from './MobileMenu';
import { BrandLogo } from './BrandLogo';
import { primaryNav, examNav, isActive } from './nav';
import { useLang } from '@/components/i18n/LanguageProvider';
import { useContent } from '@/components/ContentProvider';

export function Header() {
  const { lang } = useLang();
  const { site } = useContent();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const label = (en: string, hi: string) => (lang === 'hi' ? hi : en);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-primary-900/20 bg-surface/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-surface/90">
        <div className="container-page flex h-16 items-center gap-2 sm:gap-3">
          <Link href="/" className="flex min-w-0 shrink-0 items-center" aria-label="Rupesh Tech Home">
            <BrandLogo logoUrl={site.logoUrl} />
          </Link>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/search"
              aria-label={label('Search updates', 'अपडेट खोजें')}
              className="hidden h-11 items-center gap-2 rounded-pill border border-border bg-surface-2 px-3 text-sm text-muted transition-colors hover:border-primary-200 hover:bg-surface hover:text-primary-700 dark:hover:border-primary-500/30 dark:hover:text-primary-200 md:inline-flex lg:w-64 xl:w-80"
            >
              <Search className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
              <span className="truncate">{label('Search jobs, results, exams…', 'नौकरी, रिजल्ट, परीक्षा खोजें…')}</span>
            </Link>
            <LangToggle className="hidden sm:inline-flex" />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-border bg-surface text-text-soft transition-colors hover:bg-surface-2 hover:text-text lg:hidden"
              aria-label={label('Open menu', 'मेनू खोलें')}
              aria-expanded={open}
              aria-haspopup="dialog"
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-white/10 bg-gradient-to-r from-primary-800 to-primary-700 lg:block" aria-label="Main navigation">
          <div className="container-page flex items-center justify-center gap-0.5 xl:gap-1">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex h-10 items-center border-b-2 px-3 text-[13px] font-bold transition-colors xl:px-3.5 xl:text-sm ${
                    active
                      ? 'border-gold-400 bg-white/10 text-white'
                      : 'border-transparent text-white/85 hover:border-gold-300/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {label(item.en, item.hi)}
                </Link>
              );
            })}

            <details className="group relative">
              <summary className="flex h-10 cursor-pointer list-none items-center gap-1 border-b-2 border-transparent px-3 text-[13px] font-bold text-white/85 transition-colors hover:border-gold-300/60 hover:bg-white/10 hover:text-white xl:px-3.5 xl:text-sm">
                {label('More', 'और देखें')}
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="absolute right-0 top-full z-50 mt-1 w-[420px] rounded-card border border-border bg-surface p-2 shadow-card-strong">
                <div className="grid grid-cols-2 gap-0.5">
                  {examNav.map((item) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <Link
                        key={item.key}
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-10 items-center rounded-btn px-3 text-sm font-medium transition-colors ${
                          active
                            ? 'bg-primary-50 font-semibold text-primary-700 dark:bg-primary-500/15 dark:text-primary-200'
                            : 'text-text-soft hover:bg-surface-2 hover:text-text'
                        }`}
                      >
                        {label(item.en, item.hi)}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </details>
          </div>
        </nav>

        <nav
          className="flex gap-1 overflow-x-auto border-t border-border bg-surface-2/80 px-3 py-1.5 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
          aria-label="Quick links"
        >
          {primaryNav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap rounded-pill px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  active
                    ? 'bg-primary-600 text-white'
                    : 'text-text-soft hover:bg-surface hover:text-primary-700 dark:hover:text-primary-200'
                }`}
              >
                {label(item.en, item.hi)}
              </Link>
            );
          })}
        </nav>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

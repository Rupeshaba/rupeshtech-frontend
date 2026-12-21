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
      <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
        <div className="container-page flex h-16 items-center gap-2 sm:gap-3">
          <Link href="/" className="flex min-w-0 shrink-0 items-center" aria-label="Rupesh Tech Home">
            <BrandLogo logoUrl={site.logoUrl} />
          </Link>

          <nav className="mx-auto hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-11 items-center rounded-btn px-3 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200'
                      : 'text-text-soft hover:bg-surface-2 hover:text-text'
                  }`}
                >
                  {label(item.en, item.hi)}
                </Link>
              );
            })}

            <details className="group relative">
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-btn px-3 text-sm font-semibold text-text-soft transition-colors hover:bg-surface-2 hover:text-text">
                {label('Exams & More', 'परीक्षा और अधिक')}
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="absolute left-0 top-[calc(100%+0.35rem)] z-50 w-64 rounded-card border border-border bg-surface p-1.5 shadow-card-strong">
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
            </details>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 xl:ml-0">
            <Link
              href="/search"
              aria-label={label('Search updates', 'अपडेट खोजें')}
              className="hidden h-11 items-center gap-2 rounded-pill border border-border bg-surface px-3 text-sm text-muted transition-colors hover:border-primary-200 hover:text-primary-700 dark:hover:border-primary-500/30 dark:hover:text-primary-200 lg:inline-flex xl:w-48 2xl:w-56"
            >
              <Search className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
              <span className="truncate">{label('Search updates…', 'अपडेट खोजें…')}</span>
            </Link>
            <LangToggle className="hidden sm:inline-flex" />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-border bg-surface text-text-soft transition-colors hover:bg-surface-2 hover:text-text xl:hidden"
              aria-label={label('Open menu', 'मेनू खोलें')}
              aria-expanded={open}
              aria-haspopup="dialog"
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

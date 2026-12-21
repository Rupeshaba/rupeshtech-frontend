import type { ReactNode } from 'react';
import { Container } from '@/components/ui';
import { Breadcrumbs, type Crumb } from '@/components/Breadcrumbs';
import { T } from '@/components/i18n/T';

export function PageHero({
  breadcrumbs,
  icon,
  title,
  titleHi,
  description,
  descriptionHi,
  meta,
  children,
  compact = false,
}: {
  breadcrumbs?: Crumb[];
  icon?: ReactNode;
  title?: string;
  titleHi?: string;
  description?: string;
  descriptionHi?: string;
  meta?: ReactNode;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="hero-royal relative overflow-hidden rounded-b-[1.25rem] sm:rounded-b-[1.75rem]">
      <Container className={`relative z-10 ${compact ? 'py-5 sm:py-7' : 'py-6 sm:py-9'}`}>
        {breadcrumbs?.length ? <Breadcrumbs tone="light" items={breadcrumbs} /> : null}
        <div className={`flex items-start gap-3.5 sm:gap-4 ${breadcrumbs?.length ? 'mt-4' : ''}`}>
          {icon ? (
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[11px] border border-white/20 bg-white/10 text-white sm:h-12 sm:w-12">
              {icon}
            </span>
          ) : null}
          <div className="min-w-0 flex-1">
            {title ? (
              <h1 className="font-display text-[1.45rem] font-extrabold leading-[1.2] tracking-tight text-white sm:text-[1.9rem]">
                <T en={title} hi={titleHi} />
              </h1>
            ) : null}
            {description ? (
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-[0.95rem]">
                <T en={description} hi={descriptionHi} />
              </p>
            ) : null}
            {meta ? <div className="mt-3 flex flex-wrap items-center gap-2">{meta}</div> : null}
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}

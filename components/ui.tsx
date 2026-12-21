import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { T } from '@/components/i18n/T';

/* ---------------- Container ---------------- */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('container-page', className)}>{children}</div>;
}

/* ---------------- Badge ---------------- */
type BadgeVariant = 'default' | 'primary' | 'success' | 'danger' | 'warning';

const badgeVariants: Record<BadgeVariant, string> = {
  default: 'bg-surface-2 text-text-soft border border-border',
  primary:
    'bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300 border border-primary-100 dark:border-primary-500/20',
  success:
    'bg-success-100 text-success-700 dark:bg-success-500/15 dark:text-success-300 border border-success-200/60 dark:border-success-500/20',
  danger:
    'bg-danger-100 text-danger-700 dark:bg-danger-500/15 dark:text-danger-300 border border-danger-200/60 dark:border-danger-500/20',
  warning:
    'bg-warning-100 text-warning-700 dark:bg-warning-500/15 dark:text-warning-300 border border-warning-200/60 dark:border-warning-500/20',
};

export function Badge({
  variant = 'default',
  className,
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-pill px-2.5 py-0.5 text-[0.7rem] font-semibold leading-5',
        badgeVariants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ---------------- Card ---------------- */
export function Card({ className, children, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'surface transition-all duration-200 hover:border-primary-200 hover:shadow-card-hover dark:hover:border-primary-500/30',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ---------------- Button ---------------- */
type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    'bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500 shadow-sm',
  accent: 'bg-accent-500 text-white hover:bg-accent-600 focus-visible:ring-accent-500 shadow-sm',
  secondary:
    'bg-primary-50 text-primary-700 hover:bg-primary-100 dark:bg-primary-500/15 dark:text-primary-200 dark:hover:bg-primary-500/25',
  outline: 'border border-border bg-surface hover:bg-surface-2 text-text',
  ghost: 'bg-transparent hover:bg-surface-2 text-text',
  danger: 'bg-danger-500 text-white hover:bg-danger-600 focus-visible:ring-danger-500',
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2',
  icon: 'h-10 w-10',
};

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    'inline-flex items-center justify-center rounded-btn font-semibold transition-all duration-150 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface disabled:opacity-50 disabled:pointer-events-none',
    buttonVariants[variant],
    buttonSizes[size],
    className,
  );
}

export function Button({
  variant,
  size,
  className,
  ...props
}: ComponentProps<'button'> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return <button className={buttonClasses({ variant, size, className })} {...props} />;
}

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  external,
  ...props
}: {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  external?: boolean;
} & Omit<ComponentProps<typeof Link>, 'href' | 'className' | 'children'>) {
  const classes = buttonClasses({ variant, size, className });
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

/* ---------------- Section Heading ---------------- */
export function SectionHeading({
  title,
  titleHi,
  href,
  linkLabel = 'View All',
  linkLabelHi = 'सभी देखें',
  icon,
  className,
}: {
  title: string;
  titleHi?: string;
  href?: string;
  linkLabel?: string;
  linkLabelHi?: string;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('mb-6 flex items-end justify-between gap-4', className)}>
      <div className="flex items-center gap-3">
        {icon ? (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-btn bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300">
            {icon}
          </span>
        ) : null}
        <div>
          <h2 className="text-h2 font-bold tracking-tight text-navy dark:text-text">
            <T en={title} hi={titleHi} />
          </h2>
        </div>
      </div>
      {href ? (
        <Link
          href={href}
          className="shrink-0 rounded-btn px-2 py-1 text-sm font-semibold text-primary-600 transition-colors hover:bg-primary-50 hover:text-primary-700 dark:text-primary-300 dark:hover:bg-primary-500/10"
        >
          <T en={linkLabel} hi={linkLabelHi} /> →
        </Link>
      ) : null}
    </div>
  );
}

/* ---------------- JsonLd ---------------- */
export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

/* ---------------- Surface wrapper ---------------- */
export function Surface({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('surface', className)}>{children}</div>;
}

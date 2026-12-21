import type { ReactNode } from 'react';

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="surface flex flex-col items-center justify-center px-6 py-14 text-center">
      {icon ? (
        <span className="grid h-14 w-14 place-items-center rounded-card bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300">
          {icon}
        </span>
      ) : null}
      <p className="mt-4 text-base font-bold text-navy dark:text-text">{title}</p>
      {description ? <p className="mt-1 max-w-sm text-sm text-muted">{description}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

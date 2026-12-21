'use client';

import type { ReactNode } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';

export function FilterPanel({
  title,
  activeCount = 0,
  onClear,
  children,
}: {
  title: string;
  activeCount?: number;
  onClear?: () => void;
  children: ReactNode;
}) {
  return (
    <div className="surface mb-5 p-3 sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-sm font-bold text-navy dark:text-text">
          <SlidersHorizontal className="h-4 w-4 text-primary-600 dark:text-primary-300" />
          {title}
          {activeCount > 0 ? (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-pill bg-primary-600 px-1.5 text-[0.65rem] font-bold text-white">
              {activeCount}
            </span>
          ) : null}
        </h3>
        {activeCount > 0 && onClear ? (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 rounded-btn px-2 py-1 text-xs font-semibold text-danger-600 transition-colors hover:bg-danger-50 dark:hover:bg-danger-500/10"
          >
            <X className="h-3.5 w-3.5" /> Clear
          </button>
        ) : null}
      </div>
      {children}
    </div>
  );
}

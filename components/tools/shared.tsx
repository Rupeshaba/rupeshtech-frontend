'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  UploadCloud,
  X,
  ArrowUp,
  ArrowDown,
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
} from 'lucide-react';
import { formatBytes, cn } from '@/lib/utils';

export const inputClass =
  'h-11 w-full rounded-[10px] border border-border bg-surface px-3.5 text-sm text-text outline-none transition-colors placeholder:text-muted focus:border-primary-500 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-500/20';

export const selectClass = `${inputClass} pr-8`;

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
        {label}
      </span>
      {children}
      {hint ? <span className="mt-1 block text-xs muted">{hint}</span> : null}
    </label>
  );
}

export function Alert({
  type = 'info',
  children,
}: {
  type?: 'info' | 'error' | 'success';
  children: ReactNode;
}) {
  const styles = {
    info: 'border-primary-200 bg-primary-50 text-primary-800 dark:border-primary-500/25 dark:bg-primary-500/10 dark:text-primary-200',
    error:
      'border-danger-200 bg-danger-50 text-danger-700 dark:border-danger-500/25 dark:bg-danger-500/10 dark:text-danger-300',
    success:
      'border-success-200 bg-success-50 text-success-700 dark:border-success-500/25 dark:bg-success-500/10 dark:text-success-300',
  };
  const Icon = type === 'error' ? AlertCircle : type === 'success' ? CheckCircle2 : Info;
  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={cn('flex gap-2.5 rounded-[10px] border p-3 text-sm leading-relaxed', styles[type])}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0 break-words">{children}</div>
    </div>
  );
}

export function useObjectUrl(file?: File | null) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!file) {
      setUrl(null);
      return;
    }
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);
  return url;
}

export function useBlobUrl(blob?: Blob | null) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!blob) {
      setUrl(null);
      return;
    }
    const u = URL.createObjectURL(blob);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [blob]);
  return url;
}

export function BlobImage({
  blob,
  alt,
  className,
}: {
  blob: Blob;
  alt: string;
  className?: string;
}) {
  const url = useBlobUrl(blob);
  if (!url) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt={alt} className={className} />;
}

export function FileDrop({
  accept,
  multiple = false,
  files,
  onChange,
  label = 'File select karein ya drag & drop karein',
  hint,
  reorder = false,
}: {
  accept: string;
  multiple?: boolean;
  files: File[];
  onChange: (files: File[]) => void;
  label?: string;
  hint?: string;
  reorder?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  const addFiles = (list: FileList | null) => {
    if (!list || !list.length) return;
    const incoming = Array.from(list);
    if (multiple) {
      const existing = new Set(files.map((f) => `${f.name}-${f.size}-${f.lastModified}`));
      const fresh = incoming.filter((f) => !existing.has(`${f.name}-${f.size}-${f.lastModified}`));
      if (fresh.length) onChange([...files, ...fresh]);
    } else {
      onChange([incoming[0]]);
    }
  };

  const remove = (i: number) => onChange(files.filter((_, idx) => idx !== i));

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= files.length) return;
    const next = [...files];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          addFiles(e.dataTransfer.files);
        }}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center rounded-card border-2 border-dashed px-4 py-8 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400',
          drag
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
            : 'border-border-strong bg-surface-2/50 hover:border-primary-400 hover:bg-primary-50/40 dark:hover:bg-primary-500/10',
        )}
      >
        <span className="grid h-12 w-12 place-items-center rounded-[10px] bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300">
          <UploadCloud className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-3 text-sm font-bold text-navy dark:text-text">{label}</p>
        {hint ? <p className="mt-1 max-w-md text-xs muted">{hint}</p> : null}
        <span className="mt-3 inline-flex items-center rounded-[10px] border border-border bg-surface px-3 py-1.5 text-xs font-bold text-primary-700 shadow-sm dark:text-primary-300">
          Browse files
        </span>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          addFiles(e.target.files);
          e.target.value = '';
        }}
      />

      {files.length ? (
        <ul className="mt-3 space-y-2">
          {files.map((f, i) => (
            <li
              key={`${f.name}-${f.size}-${f.lastModified}-${i}`}
              className="flex items-center gap-2 rounded-[10px] border border-border bg-surface px-3 py-2"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[8px] bg-surface-2 text-[11px] font-bold text-muted">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{f.name}</span>
                <span className="block text-[11px] muted">{formatBytes(f.size)}</span>
              </span>
              {reorder && files.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    aria-label="Move up"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-muted hover:bg-surface-2 hover:text-text disabled:opacity-30"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(i, 1)}
                    disabled={i === files.length - 1}
                    aria-label="Move down"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-muted hover:bg-surface-2 hover:text-text disabled:opacity-30"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </>
              ) : null}
              <button
                type="button"
                onClick={() => remove(i)}
                aria-label="Remove file"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-muted hover:bg-danger-50 hover:text-danger-600 dark:hover:bg-danger-500/10 dark:hover:text-danger-300"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function Spinner({ className }: { className?: string }) {
  return (
    <>
      <Loader2 className={cn('h-4 w-4 animate-spin', className)} aria-hidden="true" />
      <span className="sr-only">Loading…</span>
    </>
  );
}

export function ResultPreview({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="space-y-3 rounded-card border border-success-200 bg-success-50/60 p-4 dark:border-success-500/20 dark:bg-success-500/10"
    >
      {children}
    </div>
  );
}

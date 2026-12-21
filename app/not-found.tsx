import Link from 'next/link';
import { Home, Search, Wrench, FileQuestion } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="hero-royal relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse 70% 80% at 50% 40%, black, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 50% 40%, black, transparent 75%)',
        }}
      />
      <div className="relative w-full max-w-lg rounded-card-lg border border-white/15 bg-surface p-8 text-center shadow-card-strong">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-card bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300">
          <FileQuestion className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="mt-4 font-display text-5xl font-extrabold tracking-tight text-primary-600 dark:text-primary-300">404</p>
        <h1 className="mt-2 font-display text-xl font-bold text-navy dark:text-text">Page not found</h1>
        <p className="mt-1 text-sm leading-relaxed text-text-soft">
          The page you are looking for does not exist or has been moved. Try one of these instead:
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-1.5 rounded-btn bg-primary-600 px-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary-700 active:scale-95"
          >
            <Home className="h-4 w-4" aria-hidden="true" /> Home
          </Link>
          <Link
            href="/search"
            className="inline-flex h-11 items-center gap-1.5 rounded-btn border border-border bg-surface px-4 text-sm font-semibold text-text transition-colors hover:bg-surface-2"
          >
            <Search className="h-4 w-4" aria-hidden="true" /> Search
          </Link>
          <Link
            href="/tools"
            className="inline-flex h-11 items-center gap-1.5 rounded-btn border border-border bg-surface px-4 text-sm font-semibold text-text transition-colors hover:bg-surface-2"
          >
            <Wrench className="h-4 w-4" aria-hidden="true" /> Tools
          </Link>
        </div>
      </div>
    </div>
  );
}

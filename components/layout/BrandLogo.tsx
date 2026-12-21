export function BrandMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M31.5 5.5l1.75 4.35 4.35 1.75-4.35 1.75-1.75 4.35-1.75-4.35-4.35-1.75 4.35-1.75L31.5 5.5Z"
        fill="rgb(var(--color-gold-400))"
      />
      <path
        d="M20 17.5c-3.1-1.9-6.7-2.5-10.5-2.3v15.6c3.8-.2 7.4.4 10.5 2.3 3.1-1.9 6.7-2.5 10.5-2.3V15.2c-3.8-.2-7.4.4-10.5 2.3Z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M20 17.5v15.6" stroke="currentColor" strokeWidth="2.6" />
      <path
        d="M12.6 19.6c2 .1 3.7.6 5.2 1.4M12.6 24.2c2 .1 3.7.6 5.2 1.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity=".72"
      />
      <path
        d="M27.4 19.6c-2 .1-3.7.6-5.2 1.4M27.4 24.2c-2 .1-3.7.6-5.2 1.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity=".72"
      />
    </svg>
  );
}

export function BrandLogo({
  subtitle = true,
  tone = 'auto',
  className = '',
  logoUrl = '',
}: {
  subtitle?: boolean;
  tone?: 'auto' | 'onDark';
  className?: string;
  logoUrl?: string;
}) {
  const word = tone === 'onDark' ? 'text-white' : 'text-navy dark:text-white';
  const tech = tone === 'onDark' ? 'text-primary-300' : 'text-primary-600 dark:text-primary-300';
  const sub = tone === 'onDark' ? 'text-white/70' : 'text-muted';
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      {logoUrl ? (
        <img src={logoUrl} alt="" className="h-9 w-auto max-w-[150px] shrink-0 object-contain sm:h-10 sm:max-w-[180px]" />
      ) : (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-primary-600 text-white shadow-sm ring-1 ring-primary-700/20">
          <BrandMark className="h-5 w-5" />
        </span>
      )}
      <span className="leading-none">
        <span className={`block font-display text-[1.05rem] font-extrabold tracking-tight sm:text-[1.15rem] ${word}`}>
          Rupesh <span className={tech}>Tech</span>
        </span>
        {subtitle ? (
          <span className={`mt-1.5 hidden text-[0.56rem] font-semibold uppercase tracking-[0.14em] min-[380px]:block ${sub}`}>
            Sarkari Jobs | Results | Tools
          </span>
        ) : null}
      </span>
    </span>
  );
}

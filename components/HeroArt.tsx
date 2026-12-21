export function HeroArt({ className = '' }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/hero/home-banner.webp"
      alt=""
      width={1672}
      height={941}
      className={className}
      loading="eager"
      decoding="async"
      fetchPriority="high"
      aria-hidden="true"
    />
  );
}


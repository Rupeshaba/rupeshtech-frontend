import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Clock3, FileText, Search, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui';
import { SearchBox } from '@/components/layout/SearchBox';
import { T } from '@/components/i18n/T';
import type { Post } from '@/lib/types';
import { formatDate } from '@/lib/utils';

const QUICK_LINKS = [
  { href: '/latest-jobs', en: 'Latest Jobs', hi: 'लेटेस्ट जॉब्स' },
  { href: '/admit-card', en: 'Admit Card', hi: 'एडमिट कार्ड' },
  { href: '/result', en: 'Result', hi: 'रिजल्ट' },
  { href: '/answer-key', en: 'Answer Key', hi: 'आंसर की' },
  { href: '/admission', en: 'Admission', hi: 'एडमिशन' },
  { href: '/syllabus', en: 'Syllabus', hi: 'सिलेबस' },
];

export function HomeClassicIntro({ latest }: { latest: Post[] }) {
  return (
    <section className="relative overflow-hidden border-b border-primary-900/30 bg-gradient-to-br from-[#071a52] via-primary-800 to-primary-600 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.35),transparent_28%),radial-gradient(circle_at_85%_25%,rgba(245,179,1,0.38),transparent_24%)]" aria-hidden="true" />
      <Container className="relative py-5 sm:py-8">
        <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,1fr)_370px]">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 rounded-pill border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-200 sm:text-[11px]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <T en="Official-source checked Sarkari updates" hi="आधिकारिक स्रोत से जांचे गए सरकारी अपडेट" />
            </p>
            <h1 className="mt-2.5 max-w-3xl font-display text-[1.55rem] font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.55rem]">
              <T en="Sarkari Result, Online Form, Admit Card & Result 2026" hi="सरकारी रिजल्ट, ऑनलाइन फॉर्म, एडमिट कार्ड और रिजल्ट 2026" />
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-[15px]">
              <T
                en="Latest government jobs, results, admit cards, answer keys, admission, syllabus and free online tools — one clean, fast and mobile-friendly place."
                hi="लेटेस्ट सरकारी नौकरी, रिजल्ट, एडमिट कार्ड, आंसर की, एडमिशन, सिलेबस और फ्री ऑनलाइन टूल्स — एक ही तेज़ और मोबाइल-फ्रेंडली जगह।"
              />
            </p>
            <div className="mt-4 max-w-2xl">
              <SearchBox size="lg" withButton />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 hidden items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-white/60 sm:inline-flex">
                <Search className="h-3.5 w-3.5" aria-hidden="true" /> <T en="Popular" hi="लोकप्रिय" />
              </span>
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-pill border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/90 transition-colors hover:bg-white/20 sm:text-xs"
                >
                  <T en={item.en} hi={item.hi} />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-card border border-white/15 bg-white/10 p-3 shadow-lg backdrop-blur-sm sm:p-3.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-gold-200">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> <T en="Latest Updates" hi="लेटेस्ट अपडेट" />
              </p>
              <Link href="/search" className="inline-flex items-center gap-0.5 text-[11px] font-bold text-white/80 hover:text-white">
                <T en="View all" hi="सभी देखें" /> <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
            {latest.length ? (
              <ul className="space-y-1">
                {latest.slice(0, 5).map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/${post.category}/${post.slug}`}
                      className="group flex items-start gap-2 rounded-btn px-2 py-1.5 text-[12.5px] leading-snug text-white/90 transition-colors hover:bg-white/10 hover:text-white sm:text-[13px]"
                    >
                      <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-300" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-2 font-semibold group-hover:underline">
                          <T en={post.title} hi={post.titleHi} />
                        </span>
                        <span className="mt-0.5 flex items-center gap-1 text-[10px] font-medium text-white/55">
                          <Clock3 className="h-2.5 w-2.5" aria-hidden="true" /> {formatDate(post.publishedAt)}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-btn bg-white/10 px-3 py-4 text-center text-xs text-white/75">
                <T en="New updates are being verified. Check back shortly." hi="नए अपडेट सत्यापित किए जा रहे हैं। थोड़ी देर बाद देखें।" />
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

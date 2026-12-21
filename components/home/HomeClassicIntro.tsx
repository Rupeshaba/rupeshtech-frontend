import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui';
import { SearchBox } from '@/components/layout/SearchBox';
import { T } from '@/components/i18n/T';

const QUICK_LINKS = [
  { href: '/latest-jobs', en: 'Latest Jobs', hi: 'लेटेस्ट जॉब्स' },
  { href: '/admit-card', en: 'Admit Card', hi: 'एडमिट कार्ड' },
  { href: '/result', en: 'Result', hi: 'रिजल्ट' },
  { href: '/answer-key', en: 'Answer Key', hi: 'आंसर की' },
  { href: '/admission', en: 'Admission', hi: 'एडमिशन' },
  { href: '/syllabus', en: 'Syllabus', hi: 'सिलेबस' },
];

export function HomeClassicIntro() {
  return (
    <section className="relative overflow-hidden border-b border-primary-900/20 bg-gradient-to-r from-[#0b1f5f] via-primary-800 to-primary-700 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_10%_20%,rgba(255,214,10,.45),transparent_22%),radial-gradient(circle_at_85%_30%,rgba(255,255,255,.25),transparent_25%)]" aria-hidden="true" />
      <Container className="relative py-3 sm:py-4">
        <div className="mx-auto max-w-4xl">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-200">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <T en="Fast Sarkari Updates" hi="तेज़ सरकारी अपडेट" />
          </p>
          <h1 className="mt-2 font-display text-[1.35rem] font-extrabold leading-tight tracking-tight sm:text-[1.9rem]">
            <T en="Sarkari Result, Online Form, Admit Card & Result" hi="सरकारी रिजल्ट, ऑनलाइन फॉर्म, एडमिट कार्ड और रिजल्ट" />
          </h1>
          <p className="mt-1.5 max-w-2xl text-[12px] leading-relaxed text-white/80 sm:text-sm">
            <T en="Latest Jobs, Result, Admit Card, Answer Key, Admission aur important updates ek jagah." hi="लेटेस्ट जॉब, रिजल्ट, एडमिट कार्ड, आंसर की, एडमिशन और जरूरी अपडेट एक जगह।" />
          </p>
          <div className="mt-3 max-w-2xl">
            <SearchBox size="md" withButton />
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {QUICK_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/95 transition hover:bg-white/20">
                <T en={item.en} hi={item.hi} />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

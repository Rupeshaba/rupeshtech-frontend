import Link from 'next/link';
import { CalendarDays, ExternalLink, FileText, Flame, GraduationCap, SearchCheck, ShieldCheck, Trophy, Wrench } from 'lucide-react';
import { Container } from '@/components/ui';
import { SearchBox } from '@/components/layout/SearchBox';
import { T } from '@/components/i18n/T';

const QUICK_LINKS = [
  { href: '/latest-jobs', en: 'Latest Jobs', hi: 'लेटेस्ट जॉब्स', Icon: Flame },
  { href: '/result', en: 'Results', hi: 'रिजल्ट', Icon: Trophy },
  { href: '/admit-card', en: 'Admit Card', hi: 'एडमिट कार्ड', Icon: FileText },
  { href: '/answer-key', en: 'Answer Key', hi: 'आंसर की', Icon: SearchCheck },
  { href: '/tools', en: 'Free Tools', hi: 'फ्री टूल्स', Icon: Wrench },
];

export function HomeHero() {
  return (
    <section aria-labelledby="home-hero-heading" className="home-hero relative overflow-hidden rounded-b-[1.5rem]">
      <Container className="relative z-10 py-9 sm:py-12 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-12">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/80">
              <ShieldCheck className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <T en="Official-source checked updates" hi="आधिकारिक स्रोत से जाँचे गए अपडेट" />
            </span>

            <h1
              id="home-hero-heading"
              className="mt-3 max-w-3xl text-balance font-display text-[1.9rem] font-extrabold leading-[1.15] tracking-tight text-white sm:text-[2.4rem] lg:text-[2.85rem]"
            >
              <T
                en="Sarkari jobs, results & admit cards — clearly organised."
                hi="सरकारी नौकरी, रिजल्ट और एडमिट कार्ड — एक जगह साफ-सुथरी जानकारी।"
              />
            </h1>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/80 sm:text-base">
              <T
                en="Check vacancies, eligibility, last dates and official links without digging through noisy pages."
                hi="भर्ती, योग्यता, अंतिम तिथि और आधिकारिक लिंक — बिना भ्रमित करने वाले पेजों के आसानी से देखें।"
              />
            </p>

            <div className="mt-5 max-w-2xl">
              <SearchBox size="lg" withButton />
            </div>

            <nav aria-label="Quick links" className="mt-4 flex flex-wrap gap-2">
              {QUICK_LINKS.map(({ href, en, hi, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="inline-flex min-h-10 items-center gap-2 rounded-btn border border-white/15 bg-white/10 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Icon className="h-4 w-4 text-white/85" aria-hidden="true" />
                  <T en={en} hi={hi} />
                </Link>
              ))}
            </nav>
          </div>

          <aside className="hidden rounded-card border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm lg:block" aria-label="Before you apply checklist">
            <p className="flex items-center gap-2 text-sm font-bold text-white">
              <CalendarDays className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <T en="Before you apply" hi="आवेदन से पहले जरूर देखें" />
            </p>
            <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-white/80">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" aria-hidden="true" />
                <T en="Check last date and fee on the official notification." hi="आधिकारिक अधिसूचना पर अंतिम तिथि और शुल्क जरूर देखें।" />
              </li>
              <li className="flex gap-2.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-white/70" aria-hidden="true" />
                <T en="Confirm age limit and qualification before preparing the form." hi="फॉर्म भरने से पहले आयु सीमा और योग्यता की पुष्टि करें।" />
              </li>
              <li className="flex gap-2.5">
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-white/70" aria-hidden="true" />
                <T en="Use only the verified official link shown on the update page." hi="अपडेट पेज पर दिए सत्यापित आधिकारिक लिंक का ही उपयोग करें।" />
              </li>
            </ul>
            <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-white/65">
              <T en="We link official websites only after checking they work." hi="काम करने की पुष्टि के बाद ही आधिकारिक वेबसाइट लिंक जोड़े जाते हैं।" />
            </p>
          </aside>
        </div>
      </Container>
    </section>
  );
}

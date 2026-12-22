import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, MessageCircle, Send, Youtube, Instagram, Facebook, ShieldAlert, Clock } from 'lucide-react';
import { Container } from '@/components/ui';
import { PageHero } from '@/components/PageHero';
import { T } from '@/components/i18n/T';
import { ensureContent, getSiteSync } from '@/lib/content';
import { configuredSocials } from '@/lib/siteSocials';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact RupeshTech for feedback, corrections or queries.',
  alternates: { canonical: '/contact' },
};

const socialIcons = {
  whatsapp: MessageCircle,
  telegram: Send,
  youtube: Youtube,
  instagram: Instagram,
  facebook: Facebook,
  twitter: Send,
} as const;

export default async function ContactPage() {
  await ensureContent();
  const site = getSiteSync();
  const socials = configuredSocials(site);

  return (
    <>
      <PageHero
        breadcrumbs={[{ name: 'Contact', nameHi: 'संपर्क' }]}
        icon={<Mail className="h-6 w-6" />}
        title="Contact Us"
        titleHi="संपर्क करें"
        description="We are always ready to hear from you — feedback, corrections or queries."
        descriptionHi="हम आपसे सुनने के लिए हमेशा तैयार हैं — फीडबैक, सुधार या सवाल।"
      />

      <Container className="py-6 sm:py-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="surface p-6">
            <span className="grid h-12 w-12 place-items-center rounded-[11px] bg-primary-600 text-white shadow-sm">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-lg font-bold text-navy dark:text-text">
              <T en="Email" hi="ईमेल" />
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-text-soft">
              <T
                en="Email us for feedback, corrections or business queries. We try to reply within 48 hours."
                hi="फीडबैक, सुधार या बिज़नेस सवालों के लिए ईमेल करें। हम 48 घंटे में जवाब देने की कोशिश करते हैं।"
              />
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-flex items-center gap-2 rounded-btn bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700 active:scale-[0.99]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {site.email}
            </a>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <T
                en="Include the page URL and a screenshot or source link for faster correction."
                hi="तेज़ सुधार के लिए पेज का URL और स्क्रीनशॉट या स्रोत लिंक शामिल करें।"
              />
            </p>
          </div>

          <div className="surface p-6">
            <h2 className="font-display text-lg font-bold text-navy dark:text-text">
              <T en="Official Channels" hi="आधिकारिक चैनल" />
            </h2>
            {socials.length ? (
              <>
                <p className="mt-1 text-sm text-text-soft">
                  <T
                    en="Follow our verified channels for new updates."
                    hi="नए अपडेट के लिए हमारे सत्यापित चैनल फॉलो करें।"
                  />
                </p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {socials.map((s) => {
                    const Icon = socialIcons[s.key];
                    return (
                      <a
                        key={s.key}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-btn border border-border bg-surface px-3.5 py-3 text-sm font-semibold text-text transition-colors hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-500/10"
                      >
                        <Icon className="h-4 w-4 text-primary-600 dark:text-primary-300" aria-hidden="true" />
                        {s.label}
                      </a>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="mt-3 rounded-[10px] border border-border bg-surface-2/60 p-4">
                <p className="text-sm leading-relaxed text-text-soft">
                  <T
                    en="Official WhatsApp and Telegram channels are coming soon. Until they are live, all updates are published directly on this website and email is the best way to reach us."
                    hi="आधिकारिक WhatsApp और Telegram चैनल जल्द उपलब्ध होंगे। जब तक वे लाइव नहीं होते, सभी अपडेट सीधे इसी वेबसाइट पर प्रकाशित होते हैं और संपर्क का सबसे अच्छा तरीका ईमेल है।"
                  />
                </p>
                <Link
                  href="/latest-jobs"
                  className="mt-3 inline-flex text-sm font-semibold text-primary-600 hover:underline dark:text-primary-300"
                >
                  <T en="Browse latest updates" hi="नए अपडेट देखें" /> →
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="surface mt-5 flex items-start gap-3 p-5 text-sm leading-relaxed text-text-soft">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-warning-500" aria-hidden="true" />
          <p>
            <T en="Found any wrong information?" hi="कोई गलत जानकारी मिली?" />{' '}
            <T en="Please read our" hi="कृपया पढ़ें हमारी" />{' '}
            <Link
              href="/correction-policy"
              className="font-semibold text-primary-600 hover:underline dark:text-primary-300"
            >
              <T en="Correction Policy" hi="सुधार नीति" />
            </Link>{' '}
            <T
              en="and email us with the article link and correct details."
              hi="और आर्टिकल लिंक व सही जानकारी के साथ ईमेल करें।"
            />
          </p>
        </div>
      </Container>
    </>
  );
}

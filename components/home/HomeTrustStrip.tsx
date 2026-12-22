import { ExternalLink, Languages, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui';
import { T } from '@/components/i18n/T';

const items = [
  {
    key: 'verified',
    Icon: ShieldCheck,
    en: 'Official-source checks',
    hi: 'आधिकारिक स्रोत जांच',
    dEn: 'We add official links only after checking they work. Unverified posts are marked clearly.',
    dHi: 'आधिकारिक लिंक काम करने की पुष्टि के बाद ही जोड़े जाते हैं। असत्यापित पोस्ट साफ मार्क होते हैं।',
  },
  {
    key: 'bilingual',
    Icon: Languages,
    en: 'Hindi + English',
    hi: 'हिंदी + इंग्लिश',
    dEn: 'Read key details, headings and status labels in the language you prefer.',
    dHi: 'मुख्य विवरण, हेडिंग और स्टेटस अपनी पसंदीदा भाषा में पढ़ें।',
  },
  {
    key: 'source',
    Icon: ExternalLink,
    en: 'Source before apply',
    hi: 'आवेदन से पहले स्रोत देखें',
    dEn: 'Every update links back to the official website so you can confirm dates, fees and rules.',
    dHi: 'हर अपडेट में आधिकारिक वेबसाइट का लिंक होता है ताकि आप तिथि, शुल्क और नियम खुद जांच सकें।',
  },
];

export function HomeTrustStrip() {
  return (
    <section aria-label="How Rupesh Tech checks updates">
      <Container>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {items.map(({ key, Icon, en, hi, dEn, dHi }) => (
            <div key={key} className="card-quiet flex items-start gap-3.5 p-4 sm:p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200">
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-sm font-bold leading-snug text-navy dark:text-text sm:text-[15px]">
                  <T en={en} hi={hi} />
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-text-soft">
                  <T en={dEn} hi={dHi} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

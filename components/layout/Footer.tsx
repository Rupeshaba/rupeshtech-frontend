'use client';

import Link from 'next/link';
import { Send, MessageCircle, Youtube, Instagram, Facebook } from 'lucide-react';
import { useContent } from '@/components/ContentProvider';
import { configuredSocials } from '@/lib/siteSocials';
import { useLang } from '@/components/i18n/LanguageProvider';
import { BrandLogo } from './BrandLogo';

const toolLinks = [
  { href: '/tools/pdf/merge-pdf', en: 'Merge PDF', hi: 'PDF मर्ज' },
  { href: '/tools/pdf/split-pdf', en: 'Split PDF', hi: 'PDF स्प्लिट' },
  { href: '/tools/image/resize-image', en: 'Image Resizer', hi: 'इमेज रीसाइज़र' },
  { href: '/tools/image/compress-image', en: 'Compress Image', hi: 'इमेज कंप्रेस' },
  { href: '/tools/sarkari/photo-signature-joiner', en: 'Photo + Signature', hi: 'फोटो + सिग्नेचर' },
  { href: '/tools/sarkari/age-calculator', en: 'Age Calculator', hi: 'एज कैलकुलेटर' },
  { href: '/tools/sarkari/typing-test', en: 'Typing Test', hi: 'टाइपिंग टेस्ट' },
  { href: '/tools', en: 'All Tools', hi: 'सभी टूल्स' },
];

const legalLinks = [
  { href: '/about', en: 'About Us', hi: 'हमारे बारे में' },
  { href: '/contact', en: 'Contact Us', hi: 'संपर्क करें' },
  { href: '/privacy', en: 'Privacy Policy', hi: 'प्राइवेसी पॉलिसी' },
  { href: '/terms', en: 'Terms & Conditions', hi: 'नियम व शर्तें' },
  { href: '/disclaimer', en: 'Disclaimer', hi: 'डिस्क्लेमर' },
  { href: '/correction-policy', en: 'Correction Policy', hi: 'सुधार नीति' },
];

const socialIcons = { whatsapp: MessageCircle, telegram: Send, youtube: Youtube, instagram: Instagram, facebook: Facebook, twitter: Send } as const;

function FooterCol({
  title,
  links,
  lang,
}: {
  title: string;
  links: { href: string; en: string; hi: string }[];
  lang: 'hi' | 'en';
}) {
  return (
    <div>
      <h3 className="mb-2 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white/70 sm:mb-4">{title}</h3>
      <ul className="space-y-0.5 text-sm sm:space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-flex min-h-11 items-center text-white/70 transition-colors hover:text-white hover:underline underline-offset-4 sm:min-h-0"
            >
              {lang === 'hi' ? l.hi : l.en}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { t, lang } = useLang();
  const { site, categories } = useContent();
  const catLinks = categories.map((c) => ({ href: `/${c.slug}`, en: c.en, hi: c.hi }));
  const socials = configuredSocials(site);

  return (
    <footer className="tools-dark mt-16 border-t border-white/10">
      <div className="container-page py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center">
              <BrandLogo tone="onDark" logoUrl={site.logoUrl} />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              {t(
                'Rupesh Tech is an independent portal for Sarkari Jobs, Results, Admit Cards, Education Updates and free online tools. Every tool runs in your browser — no upload, no signup.',
                'Rupesh Tech एक स्वतंत्र पोर्टल है — सरकारी नौकरी, रिजल्ट, एडमिट कार्ड, एजुकेशन अपडेट और फ्री ऑनलाइन टूल्स के लिए। हर टूल आपके ब्राउज़र में चलता है — न अपलोड, न साइनअप।',
              )}
            </p>
            {socials.length ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {socials.map((s) => {
                  const Icon = socialIcons[s.key];
                  return (
                    <a
                      key={s.key}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-white/15 bg-white/[0.06] text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="lg:col-span-3">
            <FooterCol title={t('Categories', 'श्रेणियां')} lang={lang} links={catLinks} />
          </div>
          <div className="lg:col-span-2">
            <FooterCol title={t('Free Tools', 'फ्री टूल्स')} lang={lang} links={toolLinks} />
          </div>
          <div className="lg:col-span-3">
            <FooterCol title={t('Important', 'जरूरी लिंक')} lang={lang} links={legalLinks} />
          </div>
        </div>

        <div className="mt-10 rounded-card border border-white/10 bg-white/[0.04] p-4 text-xs leading-relaxed text-white/60">
          <strong className="text-white/85">{t('Disclaimer:', 'डिस्क्लेमर:')}</strong>{' '}
          {t(
            'Rupesh Tech is not affiliated with any government department. Job, result, admit card and answer key information is collected from official notifications and public sources. Always verify details on the official website before applying.',
            'Rupesh Tech किसी सरकारी विभाग से संबद्ध नहीं है। नौकरी, रिजल्ट, एडमिट कार्ड और आंसर की की जानकारी आधिकारिक अधिसूचनाओं व सार्वजनिक स्रोतों से ली जाती है। आवेदन से पहले आधिकारिक वेबसाइट पर जानकारी ज़रूर जांचें।',
          )}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-white/55 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. {t('All rights reserved.', 'सर्वाधिकार सुरक्षित।')}</p>
          <p className="inline-flex items-center gap-1.5">
            {t('Made for Sarkari aspirants', 'सरकारी उम्मीदवारों के लिए')} <span className="text-gold-400" aria-hidden="true">★</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

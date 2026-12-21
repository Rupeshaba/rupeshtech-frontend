import {
  ArrowRight,
  Bell,
  CheckCircle2,
  MessageCircle,
  Send,
  Share2,
} from 'lucide-react';
import Link from 'next/link';
import { getSiteSync } from '@/lib/content';
import { configuredSocials, primaryChannel } from '@/lib/siteSocials';
import { T } from '@/components/i18n/T';

const socialIcon: Record<string, typeof Send> = {
  whatsapp: MessageCircle,
  telegram: Send,
  youtube: Share2,
  instagram: Share2,
  facebook: Share2,
  twitter: Send,
};

export function SocialLinks({ className = '' }: { className?: string }) {
  const site = getSiteSync();
  const socials = configuredSocials(site);
  if (!socials.length) return null;
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socials.map((s) => {
        const Icon = socialIcon[s.key] ?? Send;
        return (
          <a
            key={s.key}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-btn border border-white/25 bg-white/10 px-4 text-sm font-bold text-white transition-colors hover:bg-white/20"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {s.label}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

/**
 * Homepage connect banner. Only renders real, configured channel links.
 * With placeholder social URLs it shows an honest "coming soon" state and
 * a real internal link instead of dead buttons or a fake email form.
 */
export function SubscribeSection({
  variant = 'panel',
  className = '',
}: {
  variant?: 'panel' | 'inline';
  className?: string;
}) {
  const site = getSiteSync();
  const channel = primaryChannel(site);
  const socials = configuredSocials(site);

  if (variant === 'inline') {
    if (!channel) return null;
    return (
      <a
        href={channel.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-btn bg-white px-3.5 py-2 text-xs font-bold text-primary-700 shadow-sm transition-colors hover:bg-primary-50"
      >
        <Bell className="h-3.5 w-3.5" aria-hidden="true" />
        {channel.label}
      </a>
    );
  }

  return (
    <section id="subscribe" className={className}>
      <div className="relative overflow-hidden rounded-card-lg border border-white/10 bg-[linear-gradient(115deg,#0d255c_0%,#1544b8_58%,#1c56d6_100%)] px-5 py-7 text-white shadow-card-strong sm:px-8 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-10 h-48 w-48 rounded-full border border-dashed border-white/10"
        />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[13px] border border-white/15 bg-white/10 text-white">
              <Bell className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-200">
                <T en="Stay Connected" hi="जुड़े रहें" />
              </p>
              <h2 className="mt-1 text-balance font-display text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">
                {socials.length ? (
                  <T en="Follow official updates" hi="आधिकारिक अपडेट फॉलो करें" />
                ) : (
                  <T en="Official channels coming soon" hi="आधिकारिक चैनल जल्द उपलब्ध" />
                )}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80">
                {socials.length ? (
                  <T
                    en="New job notifications, results and exam updates are shared on our official channels."
                    hi="नई नौकरी, रिजल्ट और परीक्षा अपडेट हमारे आधिकारिक चैनलों पर साझा किए जाते हैं।"
                  />
                ) : (
                  <T
                    en="We are not sharing WhatsApp or Telegram links until official channels are ready. Every new verified update is published on this website first — browse Latest Jobs and Results to stay current."
                    hi="आधिकारिक चैनल तैयार होने तक हम WhatsApp या Telegram लिंक साझा नहीं कर रहे। हर नई सत्यापित अपडेट सबसे पहले इसी वेबसाइट पर प्रकाशित होती है — अपडेट रहने के लिए Latest Jobs और Results देखें।"
                  />
                )}
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-white/65">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-success-300" aria-hidden="true" />
                <T
                  en="No spam · No fake links · Verified updates only"
                  hi="कोई स्पैम नहीं · कोई नकली लिंक नहीं · केवल सत्यापित अपडेट"
                />
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
            {socials.length ? (
              <SocialLinks />
            ) : (
              <Link
                href="/latest-jobs"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-btn bg-white px-5 text-sm font-bold text-primary-700 shadow-sm transition-colors hover:bg-primary-50 active:scale-[0.99]"
              >
                <T en="Browse Latest Jobs" hi="लेटेस्ट जॉब्स देखें" />
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              href="/result"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-btn border border-white/25 bg-white/10 px-5 text-sm font-bold text-white transition-colors hover:bg-white/20"
            >
              <T en="View Results" hi="रिजल्ट देखें" />
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

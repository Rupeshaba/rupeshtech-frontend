import type { SiteConfig } from '@/lib/types';

export interface ConfiguredSocial {
  key: 'whatsapp' | 'telegram' | 'youtube' | 'instagram' | 'facebook' | 'twitter';
  label: string;
  href: string;
}

function isRealChannelUrl(raw: string | undefined): raw is string {
  if (!raw) return false;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:') return false;
  const path = url.pathname.replace(/\/+$/, '');
  if (url.hostname.includes('whatsapp.com') && path === '/channel') return false;
  if (url.hostname.includes('t.me') && path === '') return false;
  if (
    ['youtube.com', 'www.youtube.com', 'instagram.com', 'www.instagram.com', 'facebook.com', 'www.facebook.com', 'x.com', 'www.x.com', 'twitter.com', 'www.twitter.com'].includes(
      url.hostname,
    ) &&
    path === ''
  ) {
    return false;
  }
  return true;
}

export function configuredSocials(site: SiteConfig): ConfiguredSocial[] {
  const entries: ConfiguredSocial[] = [
    { key: 'whatsapp', label: 'WhatsApp', href: site.whatsappChannel },
    { key: 'telegram', label: 'Telegram', href: site.telegram },
    { key: 'youtube', label: 'YouTube', href: site.youtube },
    { key: 'instagram', label: 'Instagram', href: site.instagram },
    { key: 'facebook', label: 'Facebook', href: site.facebook },
  ];
  return entries.filter((e) => isRealChannelUrl(e.href));
}

export function primaryChannel(site: SiteConfig): ConfiguredSocial | null {
  const list = configuredSocials(site);
  return list.find((s) => s.key === 'whatsapp') ?? list.find((s) => s.key === 'telegram') ?? null;
}

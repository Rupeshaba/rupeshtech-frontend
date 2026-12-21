import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { LanguageProvider } from '@/components/i18n/LanguageProvider';
import { getDefaultMetadata, organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import { ensureContent } from '@/lib/content';
import { JsonLd } from '@/components/ui';
import { ClickFeedback } from '@/components/ClickFeedback';

const inter = localFont({
  src: './fonts/inter-var.woff2',
  display: 'swap',
  variable: '--font-inter',
  weight: '400 700',
  fallback: ['system-ui', 'arial'],
});

const notoDevanagari = localFont({
  src: './fonts/noto-devanagari-var.woff2',
  display: 'swap',
  variable: '--font-noto-devanagari',
  weight: '400 700',
  fallback: ['system-ui', 'sans-serif'],
});

export async function generateMetadata(): Promise<Metadata> {
  await ensureContent();
  return getDefaultMetadata();
}

export const viewport: Viewport = {
  themeColor: '#1746C8',
  width: 'device-width',
  initialScale: 1,
};

const themeScript = `(function(){try{var t=localStorage.getItem('rt-theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(!t&&d)){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  await ensureContent();
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${notoDevanagari.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ClickFeedback />
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
      </body>
    </html>
  );
}

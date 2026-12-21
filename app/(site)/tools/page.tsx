import type { Metadata } from 'next';
import { ShieldCheck, Zap, Wrench, Smartphone } from 'lucide-react';
import { Container } from '@/components/ui';
import { PageHero } from '@/components/PageHero';
import { ToolsExplorer } from '@/components/tools/ToolsExplorer';
import { T } from '@/components/i18n/T';
import { ensureContent, getTools } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Free Online Tools — PDF, Image & Sarkari Form Tools',
  description:
    'Free online PDF tools, image tools and Sarkari form tools on RupeshTech. Merge PDF, JPG to PDF, resize image, compress, photo + signature joiner, age calculator, typing test and more — 100% free and private.',
  alternates: { canonical: '/tools' },
  openGraph: {
    title: 'Free Online Tools — PDF, Image & Sarkari Form Tools | RupeshTech',
    description:
      'Merge, split and convert PDFs, resize and compress images, and prepare form photos & signatures — all free in your browser.',
    url: 'https://rupeshtech.in/tools',
      images: [{ url: '/og/og-default.png', width: 1200, height: 630, alt: 'RupeshTech — Sarkari Jobs, Results & Free Tools' }],
  },
};

const LEGACY_GROUP: Record<string, string> = {
  pdf: 'pdf',
  image: 'image',
  sarkari: 'form',
};

export default async function ToolsPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string; category?: string }>;
}) {
  await ensureContent();
  const tools = getTools();
  const { group, category } = await searchParams;
  const initialGroup =
    group ?? (category ? (LEGACY_GROUP[category] ?? 'all') : 'all');
  const liveCount = tools.filter((t) => t.available).length;
  const plannedCount = tools.length - liveCount;

  return (
    <>
      <PageHero
        breadcrumbs={[{ name: 'Tools', nameHi: 'टूल्स' }]}
        icon={<Wrench className="h-6 w-6" />}
        title="Free Online Tools"
        titleHi="फ्री ऑनलाइन टूल्स"
        description="Merge, split and convert PDFs. Resize, compress and convert images. And for Sarkari forms — photo, signature, age and typing. All free, fast and private."
        descriptionHi="PDF मर्ज, स्प्लिट और कन्वर्ट करें। इमेज रीसाइज़, कंप्रेस और कन्वर्ट करें। और सरकारी फॉर्म के लिए — फोटो, सिग्नेचर, उम्र और टाइपिंग। सब फ्री, फास्ट और प्राइवेट।"
        meta={
          <>
            <span className="inline-flex items-center gap-1.5 rounded-pill border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
              <Zap className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              {liveCount} <T en="live" hi="चालू" />
              <span className="text-white/40">·</span>
              {plannedCount} <T en="planned" hi="प्रस्तावित" />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-pill border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              <T en="Processed in your browser" hi="आपके ब्राउज़र में प्रोसेस" />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-pill border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
              <Smartphone className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              <T en="Mobile friendly" hi="मोबाइल फ्रेंडली" />
            </span>
          </>
        }
      />

      <section className="min-h-[60vh] bg-bg pb-14 pt-7 sm:pb-20 sm:pt-9">
        <Container>
          <ToolsExplorer initialGroup={initialGroup} />
        </Container>
      </section>
    </>
  );
}

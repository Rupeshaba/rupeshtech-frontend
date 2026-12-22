import type { ReactNode } from 'react';
import Link from 'next/link';
import { ShieldCheck, Zap, Smartphone, Sparkles, Wrench } from 'lucide-react';
import { Container } from '@/components/ui';
import { ToolIcon } from '@/components/ToolIcon';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { T } from '@/components/i18n/T';
import { getTools } from '@/lib/content';
import type { ToolMeta } from '@/lib/types';
import { toolGroups, getToolGroup } from '@/lib/toolGroups';

export function ToolLayout({ tool, children }: { tool: ToolMeta; children: ReactNode }) {
  const tools = getTools();
  const group = getToolGroup(tool.slug, tool.category);
  const meta = toolGroups[group];
  const siblings = tools.filter(
    (t) => t.slug !== tool.slug && getToolGroup(t.slug, t.category) === group,
  );

  return (
    <>
      <section className="hero-royal relative overflow-hidden rounded-b-[1.5rem] sm:rounded-b-[2rem]">
        <Container className="relative z-10 pb-8 pt-5 sm:pb-10 sm:pt-7">
          <Breadcrumbs
            tone="light"
            items={[
              { name: 'Tools', nameHi: 'टूल्स', href: '/tools' },
              { name: meta.en, nameHi: meta.hi, href: `/tools?group=${group}` },
              { name: tool.name, nameHi: tool.nameHi },
            ]}
          />

          <div className="mt-5 flex items-start gap-3.5 sm:gap-4">
            <span
              className="grid h-14 w-14 shrink-0 place-items-center rounded-card text-white shadow-[0_10px_28px_rgba(0,0,0,0.3)] ring-1 ring-white/20"
              style={{ backgroundImage: `linear-gradient(135deg, ${meta.from}, ${meta.to})` }}
            >
              <ToolIcon name={tool.icon} className="h-7 w-7" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {tool.available ? (
                  <span className="inline-flex items-center gap-1 rounded-pill bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white ring-1 ring-white/20">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <T en="Free · Private · Instant" hi="फ्री · प्राइवेट · तुरंत" />
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-pill bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white ring-1 ring-white/20">
                    <Sparkles className="h-3.5 w-3.5" />
                    <T en="Coming Soon" hi="जल्द आ रहा है" />
                  </span>
                )}
                <span className="rounded-pill bg-white/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white/90 ring-1 ring-white/20">
                  <T en={meta.en} hi={meta.hi} />
                </span>
              </div>
              <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                <T en={tool.name} hi={tool.nameHi} />
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80">
                <T en={tool.description} hi={tool.descriptionHi} />
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-6 sm:py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <div className="surface p-4 sm:p-6">{children}</div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                {
                  icon: ShieldCheck,
                  title: <T en="100% Private" hi="100% प्राइवेट" />,
                  text: (
                    <T
                      en="Files are processed in your browser and never uploaded to a server."
                      hi="फाइलें आपके ब्राउज़र में प्रोसेस होती हैं, सर्वर पर अपलोड नहीं होतीं।"
                    />
                  ),
                },
                {
                  icon: Zap,
                  title: <T en="Instant & Free" hi="तुरंत और फ्री" />,
                  text: <T en="No signup, no limits, no watermark." hi="कोई साइनअप नहीं, कोई लिमिट नहीं, कोई वॉटरमार्क नहीं।" />,
                },
                {
                  icon: Smartphone,
                  title: <T en="Mobile Friendly" hi="मोबाइल फ्रेंडली" />,
                  text: <T en="Works on phone, tablet and desktop." hi="फोन, टैबलेट और डेस्कटॉप पर काम करता है।" />,
                },
              ].map(({ icon: Icon, title, text }, i) => (
                <div key={i} className="surface flex items-start gap-3 p-3.5">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary-600 dark:text-primary-300" />
                  <div>
                    <p className="text-sm font-bold text-navy dark:text-text">{title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="surface p-4">
              <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-muted">
                <T en={`More ${meta.en}`} hi={`और ${meta.hi}`} />
              </h2>
              <div className="-mx-2 max-h-[420px] overflow-y-auto no-scrollbar">
                {siblings.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/tools/${t.category}/${t.slug}`}
                    className="group flex items-center gap-3 rounded-btn px-2 py-2 transition-colors hover:bg-surface-2"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-btn bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300">
                      <ToolIcon name={t.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-text transition-colors group-hover:text-primary-600 dark:group-hover:text-primary-300">
                        <T en={t.name} hi={t.nameHi} />
                      </span>
                      <span className="block text-[11px] text-muted">
                        {t.available ? (
                          <T en="Free tool" hi="फ्री टूल" />
                        ) : (
                          <T en="Coming soon" hi="जल्द आ रहा है" />
                        )}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href={`/tools?group=${group}`}
                className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary-600 hover:underline dark:text-primary-300"
              >
                <T en="View all tools →" hi="सभी टूल्स देखें →" />
              </Link>
            </div>

            <div className="surface border-primary-200/70 bg-primary-50/60 p-5 dark:border-primary-500/25 dark:bg-primary-500/10">
              <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-primary-600 text-white">
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-3 text-base font-bold text-navy dark:text-text">
                <T en="Sarkari form tools" hi="सरकारी फॉर्म टूल्स" />
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-text-soft">
                <T
                  en="Photo resize, signature joiner, age calculator and typing test — all in one place."
                  hi="फोटो रीसाइज़, सिग्नेचर जॉइनर, एज कैलकुलेटर और टाइपिंग टेस्ट — सब एक जगह।"
                />
              </p>
              <Link
                href="/tools?group=form"
                className="mt-3 inline-flex items-center gap-1 rounded-btn bg-primary-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-primary-700"
              >
                <T en="Explore Form Tools →" hi="फॉर्म टूल्स देखें →" />
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}

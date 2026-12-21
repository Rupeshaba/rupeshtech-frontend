import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Wrench,
} from 'lucide-react';
import { toolGroups, groupOrder, getToolGroup, type ToolGroup } from '@/lib/toolGroups';
import { T } from '@/components/i18n/T';
import { getTools } from '@/lib/content';

const icons: Record<ToolGroup, typeof FileText> = {
  pdf: FileText,
  image: ImageIcon,
  document: FileSpreadsheet,
  form: ClipboardList,
  utility: Wrench,
};

export function ToolsShowcase() {
  const tools = getTools();
  const liveCount = tools.filter((t) => t.available).length;

  return (
    <section aria-labelledby="home-tools-heading" className="card-quiet bg-surface p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[11px] bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200">
            <Wrench className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 id="home-tools-heading" className="text-balance text-xl font-bold tracking-tight text-navy dark:text-text sm:text-[1.35rem]">
              <T en="Free Online Tools" hi="फ्री ऑनलाइन टूल्स" />
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-text-soft">
              <T
                en="Practical PDF, image, document and form tools that run in your browser — no signup or file uploads."
                hi="रोजमर्रा के PDF, इमेज, डॉक्यूमेंट और फॉर्म टूल्स जो आपके ब्राउज़र में ही चलते हैं — न साइनअप, न फाइल अपलोड।"
              />
            </p>
            {liveCount ? (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-success-700 dark:text-success-300">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <T en={`${liveCount} tools ready to use`} hi={`${liveCount} टूल्स इस्तेमाल के लिए तैयार`} />
              </p>
            ) : null}
          </div>
        </div>
        <Link
          href="/tools"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-btn bg-primary-600 px-5 text-sm font-bold text-white transition-colors hover:bg-primary-700 sm:self-center"
        >
          <T en="Explore All Tools" hi="सभी टूल्स देखें" />
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {groupOrder.map((group) => {
          const meta = toolGroups[group];
          const Icon = icons[group];
          const live = tools.filter((tool) => tool.available && getToolGroup(tool.slug, tool.category) === group).length;
          return (
            <Link
              key={group}
              href={`/tools?group=${group}`}
              className={`card-quiet group flex items-center gap-2.5 p-3 ${
                group === 'utility' ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-[9px]"
                style={{ backgroundColor: `${meta.from}18`, color: meta.from }}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-bold leading-snug text-navy transition-colors group-hover:text-primary-700 dark:text-text dark:group-hover:text-primary-300">
                  <T en={meta.en} hi={meta.hi} />
                </span>
                <span className="mt-0.5 block text-xs text-muted tabular-nums">
                  {live ? (
                    <T en={`${live} available`} hi={`${live} उपलब्ध`} />
                  ) : (
                    <T en="Coming soon" hi="जल्द आ रहा है" />
                  )}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

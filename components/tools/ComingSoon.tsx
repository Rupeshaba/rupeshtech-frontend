import { Wrench, Sparkles } from 'lucide-react';
import Link from 'next/link';
import type { ToolMeta } from '@/lib/types';
import { T } from '@/components/i18n/T';

export function ComingSoon({ tool }: { tool: ToolMeta }) {
  return (
    <div className="py-8 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-card bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300">
        <Wrench className="h-8 w-8" />
      </span>
      <h2 className="mt-4 text-xl font-bold text-navy dark:text-text">
        <T en="This tool is coming soon" hi="यह टूल जल्द आ रहा है" />
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
        <strong>{tool.name}</strong>{' '}
        <T
          en="is still in development. Meanwhile, try our ready-to-use free tools — all in your browser, no upload."
          hi="अभी डेवलपमेंट में है। तब तक हमारे तैयार फ्री टूल्स आज़माएं — सब ब्राउज़र में, बिना अपलोड।"
        />
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2.5">
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 rounded-btn bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700"
        >
          <Sparkles className="h-4 w-4" /> <T en="Explore Free Tools" hi="फ्री टूल्स देखें" />
        </Link>
      </div>
    </div>
  );
}

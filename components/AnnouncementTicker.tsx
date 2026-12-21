import Link from 'next/link';
import { Megaphone } from 'lucide-react';
import { getTimelyUpdates } from '@/lib/contentStatus';
import { getPostStatus } from '@/lib/contentStatus';
import { getAllPosts } from '@/lib/content';
import { T } from '@/components/i18n/T';

export function AnnouncementTicker() {
  const [latest] = getTimelyUpdates(getAllPosts(), 1);

  return (
    <div className="border-b border-white/10 bg-navy text-white">
      <div className="container-page flex min-h-11 items-center gap-2.5 text-xs">
        <span className="inline-flex shrink-0 items-center gap-1.5 font-bold uppercase tracking-[0.12em] text-primary-200">
          <Megaphone className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
          <span className="hidden min-[400px]:inline">
            <T en="Latest Update" hi="लेटेस्ट अपडेट" />
          </span>
        </span>
        <span className="h-3.5 w-px shrink-0 bg-white/20" aria-hidden="true" />
        {latest ? (
          <>
            <Link
              href={`/${latest.category}/${latest.slug}`}
              className="min-w-0 flex-1 truncate text-white/85 transition-colors hover:text-white hover:underline"
            >
              {getPostStatus(latest).closingSoon ? (
                <span className="mr-1.5 font-semibold text-danger-300">
                  <T en="Closing Soon:" hi="जल्द बंद:" />
                </span>
              ) : null}
              {latest.title}
            </Link>
            <Link
              href="/latest-jobs"
              aria-label="View all updates"
              className="inline-flex min-h-11 shrink-0 items-center gap-1 px-1 font-semibold text-primary-200 transition-colors hover:text-white"
            >
              <span className="sm:hidden">
                <T en="All" hi="सभी" /> →
              </span>
              <span className="hidden sm:inline">
                <T en="View all" hi="सभी देखें" /> →
              </span>
            </Link>
          </>
        ) : (
          <span className="truncate text-white/70">
            <T en="No active updates right now. New notices will appear here." hi="अभी कोई सक्रिय अपडेट नहीं है। नई सूचनाएं यहां दिखेंगी।" />
          </span>
        )}
      </div>
    </div>
  );
}

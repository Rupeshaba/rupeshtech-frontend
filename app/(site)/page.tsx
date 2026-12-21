import { Briefcase, ShieldCheck, Timer } from 'lucide-react';
import { Container } from '@/components/ui';
import { HomeClassicIntro } from '@/components/home/HomeClassicIntro';
import { HomeQuickLinks } from '@/components/home/HomeQuickLinks';
import { HomeLinkBoard } from '@/components/home/HomeLinkBoard';
import { HomeSectionHeading } from '@/components/home/HomeSectionHeading';
import { HomeClosingSoon } from '@/components/home/HomeClosingSoon';
import { HomeTrustStrip } from '@/components/home/HomeTrustStrip';
import { ToolsShowcase } from '@/components/ToolsShowcase';
import { SubscribeSection } from '@/components/SubscribeSection';
import { ensureContent, getAllPosts } from '@/lib/content';
import { getPostStatus, isExpiredPost } from '@/lib/contentStatus';

export default async function HomePage() {
  await ensureContent();
  const all = getAllPosts();
  const active = all.filter((p) => !isExpiredPost(p));

  const upcoming = active
    .filter((p) => Boolean(p.lastDate))
    .sort((a, b) => new Date(a.lastDate as string).getTime() - new Date(b.lastDate as string).getTime());
  const closingSoon = upcoming.filter((p) => getPostStatus(p).closingSoon);
  const deadlinePosts = (closingSoon.length ? closingSoon : upcoming).slice(0, 3);
  const showClosingSoon = closingSoon.length > 0;

  return (
    <>
      <HomeClassicIntro latest={active.slice(0, 5)} />
      <HomeQuickLinks />

      <section className="section-space" aria-labelledby="home-board-heading">
        <Container>
          <HomeSectionHeading
            id="home-board-heading"
            icon={<Briefcase className="h-[18px] w-[18px]" aria-hidden="true" />}
            titleEn="Sarkari Result & Latest Updates"
            titleHi="सरकारी रिजल्ट और लेटेस्ट अपडेट"
            href="/latest-jobs"
            linkEn="All Jobs"
            linkHi="सभी जॉब्स"
          />
          <HomeLinkBoard />
        </Container>
      </section>

      {deadlinePosts.length ? (
        <section className="border-y border-border bg-surface-2/40 py-8 sm:py-10" aria-labelledby="home-deadlines-heading">
          <Container>
            <HomeSectionHeading
              id="home-deadlines-heading"
              icon={<Timer className="h-[18px] w-[18px]" aria-hidden="true" />}
              titleEn={showClosingSoon ? 'Closing Soon' : 'Upcoming Deadlines'}
              titleHi={showClosingSoon ? 'जल्द बंद होने वाले' : 'आने वाली अंतिम तिथियां'}
              href="/latest-jobs"
              linkEn="All jobs"
              linkHi="सभी नौकरियां"
            />
            <HomeClosingSoon posts={deadlinePosts} />
          </Container>
        </section>
      ) : null}


      <section className="pb-10 sm:pb-12" aria-label="Free online tools">
        <Container>
          <ToolsShowcase />
        </Container>
      </section>

      <section className="pb-10 sm:pb-12" aria-labelledby="home-trust-heading">
        <Container>
          <HomeSectionHeading
            id="home-trust-heading"
            icon={<ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />}
            titleEn="How we check updates"
            titleHi="हम अपडेट कैसे जांचते हैं"
          />
          <HomeTrustStrip />
        </Container>
      </section>

      <section className="pb-10 sm:pb-14">
        <Container>
          <SubscribeSection />
        </Container>
      </section>
    </>
  );
}

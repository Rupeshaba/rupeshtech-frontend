import { Briefcase, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui';
import { HomeClassicIntro } from '@/components/home/HomeClassicIntro';
import { HomeQuickLinks } from '@/components/home/HomeQuickLinks';
import { HomeLinkBoard } from '@/components/home/HomeLinkBoard';
import { HomeSectionHeading } from '@/components/home/HomeSectionHeading';
import { HomeTrustStrip } from '@/components/home/HomeTrustStrip';
import { ToolsShowcase } from '@/components/ToolsShowcase';
import { SubscribeSection } from '@/components/SubscribeSection';
import { ensureContent, getAllPosts } from '@/lib/content';
import { isExpiredPost } from '@/lib/contentStatus';

export default async function HomePage() {
  await ensureContent();
  const all = getAllPosts();
  const active = all.filter((p) => !isExpiredPost(p));


  return (
    <>
      <HomeClassicIntro />
      <HomeQuickLinks />

      <section className="py-4 sm:py-6" aria-labelledby="home-board-heading">
        <Container>
          <HomeSectionHeading
            id="home-board-heading"
            icon={<Briefcase className="h-[18px] w-[18px]" aria-hidden="true" />}
            titleEn="Latest Updates"
            titleHi="लेटेस्ट अपडेट"
            href="/latest-jobs"
            linkEn="All Jobs"
            linkHi="सभी जॉब्स"
          />
          <HomeLinkBoard />
        </Container>
      </section>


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

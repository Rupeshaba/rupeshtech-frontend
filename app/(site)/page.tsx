import {
  Briefcase,
  FileText,
  KeyRound,
  LayoutGrid,
  ShieldCheck,
  Timer,
  Trophy,
} from 'lucide-react';
import { Container } from '@/components/ui';
import { HomeHero } from '@/components/home/HomeHero';
import { HomeSectionHeading } from '@/components/home/HomeSectionHeading';
import { HomeClosingSoon } from '@/components/home/HomeClosingSoon';
import { HomeCategoryGrid } from '@/components/home/HomeCategoryGrid';
import { HomeJobCard } from '@/components/home/HomeJobCard';
import { HomeInfoPanel } from '@/components/home/HomeInfoPanel';
import { HomeTrustStrip } from '@/components/home/HomeTrustStrip';
import { ToolsShowcase } from '@/components/ToolsShowcase';
import { SubscribeSection } from '@/components/SubscribeSection';
import { T } from '@/components/i18n/T';
import { ensureContent, getAllPosts, getPostsByCategory } from '@/lib/content';
import { getPostStatus, isExpiredPost } from '@/lib/contentStatus';

export default async function HomePage() {
  await ensureContent();
  const all = getAllPosts();
  const active = all.filter((p) => !isExpiredPost(p));

  const latestJobs = getPostsByCategory('latest-jobs').filter((p) => !isExpiredPost(p)).slice(0, 6);
  const results = getPostsByCategory('result').filter((p) => !isExpiredPost(p)).slice(0, 4);
  const admitCards = getPostsByCategory('admit-card').filter((p) => !isExpiredPost(p)).slice(0, 4);
  const answerKeys = getPostsByCategory('answer-key').filter((p) => !isExpiredPost(p)).slice(0, 4);

  const upcoming = active
    .filter((p) => Boolean(p.lastDate))
    .sort((a, b) => new Date(a.lastDate as string).getTime() - new Date(b.lastDate as string).getTime());
  const closingSoon = upcoming.filter((p) => getPostStatus(p).closingSoon);
  const deadlinePosts = (closingSoon.length ? closingSoon : upcoming).slice(0, 3);
  const showClosingSoon = closingSoon.length > 0;

  return (
    <>
      <HomeHero />

      {deadlinePosts.length ? (
        <section className="pt-9 sm:pt-12" aria-labelledby="home-deadlines-heading">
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

      <section className="section-space" aria-labelledby="home-latest-heading">
        <Container>
          <HomeSectionHeading
            id="home-latest-heading"
            icon={<Briefcase className="h-[18px] w-[18px]" aria-hidden="true" />}
            titleEn="Latest Jobs"
            titleHi="लेटेस्ट सरकारी नौकरियां"
            href="/latest-jobs"
          />
          {latestJobs.length ? (
            <>
              <div className="grid gap-3.5 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
                {latestJobs.map((p) => (
                  <HomeJobCard key={p.slug} post={p} />
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                <T
                  en="Official application links are added only after verification. A card marked “Link Unavailable” has no working official link yet — open the post for details and check back."
                  hi="आधिकारिक आवेदन लिंक सत्यापन के बाद ही जोड़े जाते हैं। “लिंक उपलब्ध नहीं” वाले कार्ड का आधिकारिक लिंक अभी उपलब्ध नहीं है — विवरण के लिए पोस्ट खोलें और दोबारा देखें।"
                />
              </p>
            </>
          ) : (
            <p className="card-quiet px-4 py-8 text-center text-sm text-muted">
              <T
                en="No active job notifications right now. Expired notifications remain available on the category page."
                hi="अभी कोई सक्रिय नौकरी सूचना नहीं। बंद हो चुकी सूचनाएं श्रेणी पेज पर उपलब्ध हैं।"
              />
            </p>
          )}
        </Container>
      </section>

      <section className="border-y border-border bg-surface-2/40 py-10 sm:py-12" aria-label="Quick updates">
        <Container>
          <div className="grid gap-4 lg:grid-cols-3">
            <HomeInfoPanel
              id="home-results-heading"
              icon={<Trophy className="h-4 w-4" aria-hidden="true" />}
              titleEn="Results"
              titleHi="रिजल्ट"
              href="/result"
              posts={results}
              variant="compact"
            />
            <HomeInfoPanel
              id="home-admit-heading"
              icon={<FileText className="h-4 w-4" aria-hidden="true" />}
              titleEn="Admit Cards"
              titleHi="एडमिट कार्ड"
              href="/admit-card"
              posts={admitCards}
              variant="compact"
            />
            <HomeInfoPanel
              id="home-answer-heading"
              icon={<KeyRound className="h-4 w-4" aria-hidden="true" />}
              titleEn="Answer Keys"
              titleHi="आंसर की"
              href="/answer-key"
              posts={answerKeys}
              variant="compact"
            />
          </div>
        </Container>
      </section>

      <section className="section-space" aria-labelledby="home-categories-heading">
        <Container>
          <HomeSectionHeading
            id="home-categories-heading"
            icon={<LayoutGrid className="h-[18px] w-[18px]" aria-hidden="true" />}
            titleEn="Browse by Category"
            titleHi="श्रेणी के अनुसार देखें"
            href="/categories"
            linkEn="All Categories"
            linkHi="सभी श्रेणियां"
          />
          <HomeCategoryGrid />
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

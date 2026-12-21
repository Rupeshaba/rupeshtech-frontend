import { Container } from '@/components/ui';
import { PageHero } from '@/components/PageHero';
import { T } from '@/components/i18n/T';

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export function LegalPage({
  title,
  titleHi,
  updated,
  intro,
  sections,
}: {
  title: string;
  titleHi?: string;
  updated?: string;
  intro?: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: title, nameHi: titleHi }]}
        title={title}
        titleHi={titleHi}
        meta={
          updated ? (
            <p className="inline-flex items-center gap-1.5 rounded-pill border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/85">
              <T en="Last updated:" hi="अंतिम अपडेट:" /> {updated}
            </p>
          ) : null
        }
      />

      <Container className="py-6 sm:py-8">
        <article className="surface mx-auto max-w-3xl p-6 sm:p-8">
          {intro ? (
            <p className="mb-7 border-b border-border pb-6 text-sm leading-relaxed text-text-soft sm:text-base">
              {intro}
            </p>
          ) : null}

          <div className="space-y-7">
            {sections.map((s, i) => (
              <section key={i}>
                <h2 className="mb-2 font-display text-lg font-bold text-navy dark:text-text">{s.heading}</h2>
                {s.paragraphs?.map((p, j) => (
                  <p key={j} className="mb-2.5 text-sm leading-relaxed text-text-soft">
                    {p}
                  </p>
                ))}
                {s.bullets?.length ? (
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-text-soft">
                    {s.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-8 border-t border-border pt-5 text-xs text-muted">
            <T
              en="Questions about this page? Email us at contact@rupeshtech.in."
              hi="इस पेज से जुड़े सवाल? हमें contact@rupeshtech.in पर ईमेल करें।"
            />
          </div>
        </article>
      </Container>
    </>
  );
}

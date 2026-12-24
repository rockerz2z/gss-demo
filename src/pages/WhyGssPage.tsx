import { ArrowRight } from 'lucide-react';
import {
  COMPANY,
  WHY_CHOOSE_GSS,
  PEOPLE_FRAMEWORK,
  QUALITY_CYCLE,
  WORKING_PROCESS,
} from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { CTASection } from '../components/sections/CTASection';
import { SectionReveal, SpotlightCard } from '../components/ui/MotionPrimitives';
import { PrimaryButton } from '../components/ui/Buttons';

export function WhyGssPage() {
  return (
    <>
      <SeoHead
        title="Why Partner with GSS"
        description="Discover why residential associations, corporates and industrial facilities choose GSS for integrated coordination, site-specific planning and operational discipline."
        canonicalPath="/why-gss"
      />

      <PageBanner
        eyebrow="Why Partner With GSS"
        title="A service relationship built on trust and accountability."
        description={COMPANY.commitment}
        breadcrumbs={[{ label: 'Why GSS' }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="site-container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_GSS.map((item, idx) => (
            <SectionReveal key={item.number} delay={idx * 0.05}>
              <SpotlightCard className="h-full rounded-3xl border border-line-200 bg-surface-bg p-8 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-lg">
                <p className="font-display text-xs font-bold tracking-[0.16em] text-gold-600">
                  {item.number}
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold text-navy-900">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{item.description}</p>
              </SpotlightCard>
            </SectionReveal>
          ))}
        </div>
      </section>

      <section className="bg-navy-900 py-20 text-white lg:py-24">
        <div className="site-container">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            People, Training &amp; Supervision
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PEOPLE_FRAMEWORK.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/12 bg-white/[0.04] p-6"
              >
                <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-3 border-t border-white/12 pt-8 sm:grid-cols-5">
            {QUALITY_CYCLE.map((c, idx) => (
              <div key={c.stage} className="rounded-xl bg-navy-950/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-gold-400">{c.stage}</span>
                  {idx < QUALITY_CYCLE.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-white/40 sm:block" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-1.5 text-xs text-white/70">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-bg py-20 lg:py-24">
        <div className="site-container">
          <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
            How We Start Working Together
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-5">
            {WORKING_PROCESS.map((p) => (
              <div key={p.step} className="rounded-2xl border border-line-200 bg-white p-6">
                <p className="font-display text-sm font-bold text-gold-600">{p.step}</p>
                <h3 className="mt-2 font-display text-lg font-bold uppercase text-navy-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-500">{p.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <PrimaryButton to="/contact">Request a Site Assessment</PrimaryButton>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

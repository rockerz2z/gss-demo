import { CheckCircle2 } from 'lucide-react';
import { INDUSTRIES } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { CTASection } from '../components/sections/CTASection';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { SectionReveal } from '../components/ui/MotionPrimitives';
import { PrimaryButton } from '../components/ui/Buttons';

export function IndustriesPage() {
  return (
    <>
      <SeoHead
        title="Industries We Serve"
        description="Sector-specific security and facility management models for apartments, IT parks, factories, warehouses, hospitals, schools, retail and hospitality in Bengaluru."
        canonicalPath="/industries"
      />

      <PageBanner
        eyebrow="Industries We Serve"
        title="Solutions shaped around your environment."
        description="Different sites require different operational priorities. GSS tailors staffing, post orders, cleaning frequencies and supervision models to fit each sector."
        breadcrumbs={[{ label: 'Industries' }]}
      />

      <section className="bg-surface-bg py-20 lg:py-24">
        <div className="site-container grid gap-6 md:grid-cols-2">
          {INDUSTRIES.map((ind, idx) => (
            <SectionReveal
              key={ind.id}
              delay={(idx % 2) * 0.06}
              className="group overflow-hidden rounded-3xl border border-line-200 bg-white transition-all hover:border-navy-900/20 hover:shadow-[0_16px_44px_rgba(3,34,81,0.08)]"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={ind.image}
                  alt={ind.imageAlt}
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-navy-950/90 text-gold-400">
                  <ServiceIcon name={ind.iconName} className="h-5 w-5" />
                </span>
              </div>
              <div className="p-7">
                <h2 className="font-display text-2xl font-bold text-navy-900">{ind.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{ind.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-line-200 pt-4">
                  {ind.supportFocus.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm font-medium text-ink-700">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          ))}
        </div>

        <div className="site-container mt-14 text-center">
          <p className="mx-auto max-w-2xl text-sm text-ink-500 sm:text-base">
            Whether your requirement is a single site or a multi-location operation, the scope,
            staffing and reporting model can be designed around the assignment.
          </p>
          <div className="mt-6">
            <PrimaryButton to="/contact">Discuss Your Sector Requirements</PrimaryButton>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

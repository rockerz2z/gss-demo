import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { CTASection } from '../components/sections/CTASection';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { ImageMaskReveal, SectionReveal } from '../components/ui/MotionPrimitives';

export function ServicesOverviewPage() {
  return (
    <>
      <SeoHead
        title="Integrated Security & Facility Services"
        description="Explore GSS's full range of services in Bengaluru: manned security guarding, Quick Response Team support, apartment management, housekeeping, technical maintenance and amenities upkeep."
        canonicalPath="/services"
      />

      <PageBanner
        eyebrow="Our Services"
        title="Integrated protection and facility support tailored to your site."
        description="GSS structures service packages around your property layout, operating hours, risk profile and agreed service-level expectations."
        breadcrumbs={[{ label: 'Services' }]}
      />

      <section className="bg-surface-bg py-20 lg:py-24">
        <div className="site-container space-y-10">
          {SERVICES.map((service, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <SectionReveal
                key={service.id}
                className="overflow-hidden rounded-3xl border border-line-200 bg-white p-5 shadow-[0_10px_36px_rgba(3,34,81,0.05)] sm:p-8"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                    <ImageMaskReveal
                      src={service.image}
                      alt={service.imageAlt}
                      aspectClassName="aspect-[4/3]"
                    />
                  </div>
                  <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                        <ServiceIcon name={service.iconName} className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-bold tracking-[0.14em] text-brand-blue">
                        {service.number} &bull; {service.tagline.toUpperCase()}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-500 sm:text-base">
                      {service.description}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {service.highlights.slice(0, 4).map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs font-medium text-ink-700 sm:text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={service.path}
                      className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-navy-900 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-blue"
                    >
                      View {service.shortTitle}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}

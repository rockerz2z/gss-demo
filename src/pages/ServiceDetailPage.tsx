import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { SERVICES, QRT_STEPS, type ServiceItem } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { CTASection } from '../components/sections/CTASection';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { PrimaryButton, SecondaryButton } from '../components/ui/Buttons';
import { ImageMaskReveal, SectionReveal } from '../components/ui/MotionPrimitives';

export function ServiceDetailPage({ service }: { service: ServiceItem }) {
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    provider: {
      '@type': 'LocalBusiness',
      name: 'GSS Security and Facility Management Services',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    },
    areaServed: 'Bengaluru, Karnataka',
  };

  return (
    <>
      <SeoHead
        title={service.title}
        description={service.summary}
        canonicalPath={service.path}
        ogImage={service.image}
        jsonLd={serviceSchema}
      />

      <PageBanner
        eyebrow={`${service.number} | GSS Services`}
        title={service.title}
        description={service.tagline}
        breadcrumbs={[{ label: 'Services', to: '/services' }, { label: service.shortTitle }]}
      />

      {/* Overview Split */}
      <section className="bg-white py-20 lg:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
              <ServiceIcon name={service.iconName} className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              Tailored around your site requirements.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-500">{service.description}</p>

            <ul className="mt-6 space-y-3">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-navy-900">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <PrimaryButton to="/contact">Request a Site Assessment</PrimaryButton>
              <SecondaryButton to="/services">All Services</SecondaryButton>
            </div>
          </SectionReveal>

          <div className="lg:col-span-6">
            <ImageMaskReveal
              src={service.image}
              alt={service.imageAlt}
              aspectClassName="aspect-[4/3]"
              priority
            />
          </div>
        </div>
      </section>

      {/* QRT Timeline (only on QRT page) */}
      {service.id === 'qrt' && (
        <section className="bg-navy-grid py-20 text-white">
          <div className="site-container">
            <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">
              Coordinated Incident Escalation Flow
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {QRT_STEPS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/12 bg-white/[0.05] p-5"
                >
                  <p className="text-xs font-bold text-gold-400">{s.step}</p>
                  <p className="mt-2 font-display text-sm font-bold text-white">{s.label}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Detailed Scope Sections */}
      <section className="bg-surface-bg py-20 lg:py-24">
        <div className="site-container space-y-8">
          <div
            className={`grid gap-6 ${
              service.detailedSections.length === 1 ? 'max-w-4xl' : 'lg:grid-cols-2'
            }`}
          >
            {service.detailedSections.map((sec) => (
              <SectionReveal
                key={sec.heading}
                className="rounded-3xl border border-line-200 bg-white p-7 sm:p-8"
              >
                <h2 className="font-display text-xl font-bold text-navy-900 sm:text-2xl">
                  {sec.heading}
                </h2>
                <div className="mt-2 h-[2px] w-10 bg-gold-500" aria-hidden="true" />
                <ul className="mt-5 space-y-3.5">
                  {sec.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SectionReveal>
            ))}
          </div>

          {service.note && (
            <div className="flex items-start gap-3.5 rounded-2xl border border-gold-500/40 bg-gold-100/55 p-5 text-sm leading-relaxed text-navy-900">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
              <p>
                <strong>Important scope note:</strong> {service.note}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="bg-white py-20">
        <div className="site-container">
          <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
            Explore Other GSS Services
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={other.path}
                className="group flex flex-col justify-between rounded-2xl border border-line-200 bg-surface-bg p-6 transition-all hover:-translate-y-0.5 hover:border-navy-900/20 hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-navy-900 shadow-xs group-hover:bg-navy-900 group-hover:text-gold-400">
                    <ServiceIcon name={other.iconName} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                    {other.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-500">{other.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

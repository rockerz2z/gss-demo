import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { SERVICES } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { CTASection } from '../components/sections/CTASection';
import { ServiceIcon } from '../components/ui/ServiceIcon';

const SERVICE_CONTACT_LABEL: Record<string, string> = {
  security: 'Security Services',
  facility: 'Housekeeping Services',
  apartment: 'Apartment & Facility Management',
  technical: 'Technical & Engineering Services',
  qrt: 'Quick Response Team (QRT)',
  amenities: 'Amenities & Outdoor Services',
};

const COORDINATION_MATRIX = [
  {
    service: 'Security Services',
    focus: 'Access control, guarding, patrols & CCTV support',
    reporting: 'Daily occurrence & shift handover logs',
    planning: 'Site risk profile & post orders',
  },
  {
    service: 'Quick Response Team',
    focus: 'Alert acknowledgement, attendance & escalation',
    reporting: 'Incident & post-response records',
    planning: 'Eligible sites under agreed scope',
  },
  {
    service: 'Apartment Management',
    focus: 'Estate manager, security, HK, tech & vendor care',
    reporting: 'Helpdesk logs & monthly RWA reports',
    planning: 'Single point of coordination',
  },
  {
    service: 'Housekeeping Services',
    focus: 'Common areas, washrooms, deep clean & waste',
    reporting: 'Area-wise checklists & audits',
    planning: 'Zone & frequency charts',
  },
  {
    service: 'Technical & Engineering',
    focus: 'Electrical, plumbing, STP, pumps & civil upkeep',
    reporting: 'Preventive calendars & work orders',
    planning: 'Qualified, competent personnel',
  },
  {
    service: 'Amenities & Outdoor',
    focus: 'Pool, gardening, pest control & pantry support',
    reporting: 'Routine maintenance & hygiene logs',
    planning: 'Property rules & safe procedures',
  },
];

export function ServicesOverviewPage() {
  return (
    <>
      <SeoHead
        title="Integrated Security & Facility Services | GSS Bengaluru"
        description="Explore GSS's full range of services in Bengaluru: manned security guarding, Quick Response Team support, apartment management, housekeeping, technical maintenance and amenities upkeep."
        canonicalPath="/services"
      />

      <PageBanner
        eyebrow="All Services • Common Overview"
        title="Integrated protection and facility support tailored to your site."
        description="GSS structures service packages around your property layout, operating hours, risk profile and agreed service-level expectations."
        breadcrumbs={[{ label: 'Services' }]}
        image="/assets/security/lobby-access-control.webp"
        imageAlt="Modern corporate lobby with automated access control turnstiles"
      />

      {/* Quick Jump Solid-Navy Icon Strip (matching Homepage Popular Solutions) */}
      <section className="border-b border-navy-900/10 bg-white py-8">
        <div className="site-container">
          <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
            {SERVICES.map((srv) => (
              <Link
                key={srv.id}
                to={srv.path}
                className="group flex flex-col items-center bg-brand-blue-soft/35 p-4 text-center transition-colors hover:bg-brand-blue-soft"
              >
                <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 group-hover:bg-brand-blue group-hover:text-white">
                  <ServiceIcon name={srv.iconName} className="h-5 w-5" />
                </span>
                <span className="font-display text-xs font-bold text-navy-900">
                  {srv.shortTitle}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Service Overview Cards */}
      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container space-y-8">
          {SERVICES.map((service, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={service.id}
                className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white p-5 shadow-sm sm:p-8"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                    <div className="overflow-hidden rounded-2xl bg-navy-900">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        width={1152}
                        height={864}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
                        <ServiceIcon name={service.iconName} className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                        {service.number} &bull; {service.tagline}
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
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        to={service.path}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-blue"
                      >
                        <span>View {service.shortTitle}</span>
                        <ArrowRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/contact?service=${encodeURIComponent(SERVICE_CONTACT_LABEL[service.id] ?? service.shortTitle)}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-navy-900/15 px-5 py-2.5 text-sm font-bold text-navy-900 hover:bg-brand-blue-soft"
                      >
                        <span>Request Quote</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Common Service Coordination Matrix */}
      <section className="border-t border-navy-900/10 bg-white py-16 lg:py-24">
        <div className="site-container">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
              Integrated Overview
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              Service Scope &amp; Reporting Matrix
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-navy-900/10 bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-[#071D39] text-white">
                <tr>
                  <th className="px-5 py-4 font-display font-bold">Service</th>
                  <th className="px-5 py-4 font-display font-bold">Primary Focus</th>
                  <th className="px-5 py-4 font-display font-bold">Documentation &amp; Reporting</th>
                  <th className="px-5 py-4 font-display font-bold">Deployment Basis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COORDINATION_MATRIX.map((row) => (
                  <tr key={row.service} className="hover:bg-surface-bg">
                    <td className="px-5 py-4 font-bold text-navy-900">{row.service}</td>
                    <td className="px-5 py-4 text-ink-700">{row.focus}</td>
                    <td className="px-5 py-4 text-ink-700">{row.reporting}</td>
                    <td className="px-5 py-4 text-ink-500">{row.planning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-brand-blue/25 bg-brand-blue-soft p-5 text-xs leading-relaxed text-navy-900 sm:text-sm">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
            <p>
              <strong>Important:</strong> Actual service availability, manpower strength,
              technical scope, QRT terms, and statutory obligations are finalised after a site
              assessment and confirmed in the executed client agreement.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

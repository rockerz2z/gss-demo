import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { SERVICES } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { PageNavigator } from '../components/ui/PageNavigator';
import { CTASection } from '../components/sections/CTASection';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { RevealText } from '../components/ui/MotionPrimitives';

const SERVICE_GROUPS = [
  { key: 'all', label: 'All Services (6)' },
  { key: 'security', label: 'Security & Response', ids: ['security', 'qrt'] },
  { key: 'facility', label: 'Community & Housekeeping', ids: ['apartment', 'facility'] },
  { key: 'technical', label: 'Technical & Amenities', ids: ['technical', 'amenities'] },
];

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
  const [groupKey, setGroupKey] = useState('all');
  const activeGroup = SERVICE_GROUPS.find((g) => g.key === groupKey);
  const visibleServices = activeGroup?.ids
    ? SERVICES.filter((s) => activeGroup.ids?.includes(s.id))
    : SERVICES;

  return (
    <>
      <SeoHead
        title="Integrated Security & Facility Services | GSS Bengaluru"
        description="Explore GSS's full range of services in Bengaluru: manned security guarding, Quick Response Team support, apartment management, housekeeping, technical maintenance and amenities upkeep."
        canonicalPath="/services"
      />

      {/* UNIQUE BENTO DIRECTORY HERO — 6 interactive jump-cards built directly inside hero */}
      <section className="bg-[#041226] pt-28 pb-16 text-white sm:pt-32 lg:pt-36">
        <div className="site-container">
          <Breadcrumbs items={[{ label: 'Services' }]} tone="dark" currentPath="/services" />

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                6 Service Verticals &bull; One Coordinated Partner
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.04] text-white sm:text-5xl lg:text-[3.75rem]">
                <RevealText immediate>Every service line under one roof.</RevealText>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Combine guarding, Quick Response Team support, housekeeping, technical upkeep,
                apartment management and amenities care—or start with a single focused vertical.
              </p>
            </div>
          </div>

          {/* Interactive 6-Tile Service Directory inside Hero */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((srv) => (
              <Link
                key={srv.id}
                to={srv.path}
                className="group flex items-start justify-between gap-4 rounded-2xl border border-white/15 bg-[#092042] p-5 transition-all hover:border-gold-400 hover:bg-[#0D2E5E]"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                    <ServiceIcon name={srv.iconName} className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] font-bold text-gold-400">
                      {srv.number}
                    </span>
                    <h2 className="font-display text-base font-bold text-white">
                      {srv.shortTitle}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-300">{srv.tagline}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-white/40 transition-colors group-hover:text-gold-400"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ASYMMETRICAL BENTO SERVICE SHOWCASE */}
      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                Detailed Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                Choose a vertical to explore its full page.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400"
            >
              <span>Request Custom Proposal</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter service category">
            {SERVICE_GROUPS.map((g) => (
              <button
                key={g.key}
                type="button"
                role="tab"
                aria-selected={groupKey === g.key}
                onClick={() => setGroupKey(g.key)}
                className={`min-h-[42px] rounded-full border px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                  groupKey === g.key
                    ? 'border-navy-900 bg-navy-900 text-gold-400'
                    : 'border-navy-900/15 bg-white text-ink-700 hover:border-brand-blue'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {visibleServices.map((service, idx) => {
              const isWide = visibleServices.length === 6 ? (idx === 0 || idx === 3 || idx === 4) : true;
              return (
                <article
                  key={service.id}
                  className={`flex flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-sm transition-all hover:shadow-md ${
                    visibleServices.length === 6 ? (isWide ? 'lg:col-span-7' : 'lg:col-span-5') : 'lg:col-span-6'
                  }`}
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-navy-900">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width={1152}
                      height={864}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-xl bg-[#041226]/90 px-3 py-1.5 font-mono text-xs font-bold text-gold-400">
                      <ServiceIcon name={service.iconName} className="h-3.5 w-3.5" />
                      <span>{service.number}</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-navy-900">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-500">
                        {service.summary}
                      </p>
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {service.highlights.slice(0, isWide ? 4 : 2).map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs font-medium text-ink-700"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-blue"
                              aria-hidden="true"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-100 pt-5">
                      <Link
                        to={service.path}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-navy-900 px-5 py-2 text-xs font-bold text-white hover:bg-brand-blue sm:text-sm"
                      >
                        <span>Open Page</span>
                        <ArrowRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/contact?service=${encodeURIComponent(SERVICE_CONTACT_LABEL[service.id] ?? service.shortTitle)}`}
                        className="inline-flex min-h-[42px] items-center rounded-xl border border-navy-900/15 px-4 py-2 text-xs font-bold text-navy-900 hover:bg-brand-blue-soft sm:text-sm"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Common Service Coordination Matrix */}
      <section className="border-t border-navy-900/10 bg-white py-16 lg:py-24">
        <div className="site-container">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
              At-a-Glance Comparison
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              Service Scope &amp; Reporting Matrix
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-navy-900/12 bg-white shadow-sm">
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

      <PageNavigator
        prev={{ label: 'Home', to: '/', caption: 'Back to Start' }}
        center={{ label: 'Security Services', to: '/services/security-services' }}
        next={{ label: 'Industries', to: '/industries' }}
      />

      <CTASection />
    </>
  );
}

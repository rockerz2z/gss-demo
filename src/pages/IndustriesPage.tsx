import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { INDUSTRIES } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { CTASection } from '../components/sections/CTASection';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { PrimaryButton } from '../components/ui/Buttons';

const CATEGORY_MAP: Record<string, string> = {
  apartments: 'Residential',
  'it-parks': 'Commercial',
  manufacturing: 'Industrial',
  warehouses: 'Industrial',
  healthcare: 'Institutional',
  education: 'Institutional',
  retail: 'Commercial',
  hospitality: 'Commercial',
};

const PROPERTY_TYPE_MAP: Record<string, string> = {
  apartments: 'Apartment / Gated Community',
  'it-parks': 'Corporate Office / IT Park',
  manufacturing: 'Industrial / Factory',
  warehouses: 'Warehouse / Logistics',
  healthcare: 'Hospital / Healthcare',
  education: 'School / Educational Institution',
  retail: 'Retail / Commercial',
  hospitality: 'Hotel / Hospitality',
};

const FILTER_BUTTONS = [
  { key: 'All', label: 'All Sectors', count: 8 },
  { key: 'Residential', label: 'Residential', count: 1 },
  { key: 'Commercial', label: 'Commercial', count: 3 },
  { key: 'Industrial', label: 'Industrial', count: 2 },
  { key: 'Institutional', label: 'Institutional', count: 2 },
];

export function IndustriesPage() {
  const [activeCat, setActiveCat] = useState('All');

  const filtered =
    activeCat === 'All'
      ? INDUSTRIES
      : INDUSTRIES.filter((ind) => CATEGORY_MAP[ind.id] === activeCat);

  return (
    <>
      <SeoHead
        title="Industries We Serve | GSS Security & Facility Management"
        description="Sector-specific security and facility management models for apartments, IT parks, factories, warehouses, hospitals, schools, retail and hospitality in Bengaluru."
        canonicalPath="/industries"
      />

      <PageBanner
        eyebrow="Industries We Serve"
        title="Solutions shaped around your environment."
        description="Different sites require different operational priorities. GSS tailors staffing, post orders, cleaning frequencies and supervision models to fit each sector."
        breadcrumbs={[{ label: 'Industries' }]}
        image="/assets/industries/manufacturing-gatehouse.webp"
        imageAlt="Modern manufacturing facility security gatehouse"
      />

      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container">
          {/* Segmented Filter Buttons */}
          <div className="mb-10 flex flex-wrap gap-2.5" role="tablist" aria-label="Filter industries">
            {FILTER_BUTTONS.map(({ key, label, count }) => {
              const active = activeCat === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCat(key)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    active
                      ? 'border-navy-900 bg-navy-900 text-gold-400'
                      : 'border-navy-900/15 bg-white text-ink-700 hover:border-brand-blue hover:bg-brand-blue-soft'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active ? 'bg-gold-500/20 text-gold-400' : 'bg-surface-bg text-ink-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((ind) => (
              <article
                key={ind.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-navy-900">
                  <img
                    src={ind.image}
                    alt={ind.imageAlt}
                    width={1152}
                    height={864}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-xl bg-[#041226]/90 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-400">
                    <ServiceIcon name={ind.iconName} className="h-4 w-4" />
                    <span>{CATEGORY_MAP[ind.id]}</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-navy-900">{ind.title}</h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-500 sm:text-base">
                      {ind.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {ind.supportFocus.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-sm font-medium text-ink-700">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      to={`/contact?property=${encodeURIComponent(PROPERTY_TYPE_MAP[ind.id] ?? 'Other')}`}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-navy-900 px-5 py-2 text-sm font-bold text-white hover:bg-brand-blue"
                    >
                      <span>Request Quote</span>
                      <ArrowUpRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/services"
                      className="inline-flex min-h-[42px] items-center rounded-xl border border-navy-900/15 px-5 py-2 text-sm font-bold text-navy-900 hover:bg-brand-blue-soft"
                    >
                      Explore Services
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-3xl border border-navy-900/10 bg-white p-8 text-center shadow-sm">
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Single-site or multi-location requirement?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-ink-500 sm:text-base">
              Scope, staffing rosters, shift timings, and reporting formats are tailored specifically
              to fit the assignment after a site walkthrough.
            </p>
            <div className="mt-6">
              <PrimaryButton to="/contact">Discuss Your Sector Requirements</PrimaryButton>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

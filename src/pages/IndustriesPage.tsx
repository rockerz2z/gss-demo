import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { INDUSTRIES } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { PageNavigator } from '../components/ui/PageNavigator';
import { CTASection } from '../components/sections/CTASection';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { ActionButton, PrimaryButton } from '../components/ui/Buttons';
import { ARCHITECTURAL_EASE, RevealText } from '../components/ui/MotionPrimitives';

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

const HERO_MOSAIC = [
  INDUSTRIES[0],
  INDUSTRIES[1],
  INDUSTRIES[2],
  INDUSTRIES[4],
];

export function IndustriesPage() {
  const [activeCat, setActiveCat] = useState('All');
  const [spotlightId, setSpotlightId] = useState(INDUSTRIES[0].id);

  const filtered =
    activeCat === 'All'
      ? INDUSTRIES
      : INDUSTRIES.filter((ind) => CATEGORY_MAP[ind.id] === activeCat);

  const spotlight =
    INDUSTRIES.find((i) => i.id === spotlightId) ?? INDUSTRIES[0];

  return (
    <>
      <SeoHead
        title="Industries We Serve | GSS Security & Facility Management"
        description="Sector-specific security and facility management models for apartments, IT parks, factories, warehouses, hospitals, schools, retail and hospitality in Bengaluru."
        canonicalPath="/industries"
      />

      {/* UNIQUE 4-PANEL SECTOR MOSAIC HERO */}
      <section className="bg-[#041226] pt-28 pb-14 text-white sm:pt-32 lg:pt-36">
        <div className="site-container">
          <Breadcrumbs items={[{ label: 'Industries' }]} tone="dark" currentPath="/industries" />

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                8 Environments &bull; Custom Site Plans
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-[3.75rem]">
                <RevealText immediate>Every environment runs by different rules.</RevealText>
              </h1>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
              A gated apartment community needs resident-friendly coordination. A manufacturing
              plant needs gate registers and material tracking. Select a sector below to inspect
              GSS&apos;s focus.
            </p>
          </div>

          {/* 4-Column Interactive Photo Mosaic */}
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {HERO_MOSAIC.map((ind) => {
              const selected = spotlightId === ind.id;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setSpotlightId(ind.id)}
                  className={`group relative overflow-hidden rounded-2xl border text-left transition-all ${
                    selected
                      ? 'border-gold-400 ring-2 ring-gold-500/50'
                      : 'border-white/15 hover:border-gold-400/70'
                  }`}
                >
                  <img
                    src={ind.image}
                    alt={ind.imageAlt}
                    width={1152}
                    height={864}
                    loading="eager"
                    className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[#041226]/90 px-3.5 py-2.5">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-gold-400">
                      {CATEGORY_MAP[ind.id]}
                    </span>
                    <span className="block truncate font-display text-xs font-bold text-white sm:text-sm">
                      {ind.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIVE SECTOR SPOTLIGHT PANEL */}
      <section className="border-b border-navy-900/10 bg-white py-14 lg:py-20">
        <div className="site-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={spotlight.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
              className="grid items-center gap-8 overflow-hidden rounded-3xl border border-navy-900/10 bg-surface-bg p-5 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl bg-navy-900">
                  <img
                    src={spotlight.image}
                    alt={spotlight.imageAlt}
                    width={1152}
                    height={864}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="space-y-4 lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-400">
                  <ServiceIcon name={spotlight.iconName} className="h-3.5 w-3.5" />
                  <span>Featured Sector &bull; {CATEGORY_MAP[spotlight.id]}</span>
                </span>
                <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                  {spotlight.title}
                </h2>
                <p className="text-sm leading-relaxed text-ink-500 sm:text-base">
                  {spotlight.summary}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {spotlight.supportFocus.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2.5 text-sm font-semibold text-navy-900"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3 pt-3">
                  <PrimaryButton
                    to={`/contact?property=${encodeURIComponent(PROPERTY_TYPE_MAP[spotlight.id] ?? 'Other')}`}
                  >
                    Request Sector Proposal
                  </PrimaryButton>
                  <Link
                    to="/services"
                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-navy-900/20 bg-white px-5 py-2.5 text-sm font-bold text-navy-900 hover:bg-brand-blue-soft"
                  >
                    <span>All Services</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* FILTERABLE FULL SECTOR DIRECTORY */}
      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Browse All Sectors
            </h2>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter industries">
              {FILTER_BUTTONS.map(({ key, label, count }) => {
                const active = activeCat === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCat(key)}
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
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
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {filtered.map((ind) => (
              <article
                key={ind.id}
                onClick={() => setSpotlightId(ind.id)}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white transition-all hover:-translate-y-0.5 hover:shadow-md ${
                  spotlightId === ind.id
                    ? 'border-brand-blue ring-1 ring-brand-blue'
                    : 'border-navy-900/10'
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                  <img
                    src={ind.image}
                    alt={ind.imageAlt}
                    width={1152}
                    height={864}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-[#041226]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-400">
                    <ServiceIcon name={ind.iconName} className="h-3.5 w-3.5" />
                    <span>{CATEGORY_MAP[ind.id]}</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">{ind.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{ind.summary}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                    <span className="inline-flex items-center rounded-full bg-brand-blue-soft px-3 py-1 text-[11px] font-bold text-brand-blue">
                      View focus
                    </span>
                    <ActionButton
                      to={`/contact?property=${encodeURIComponent(PROPERTY_TYPE_MAP[ind.id] ?? 'Other')}`}
                      onClick={(e) => e.stopPropagation()}
                      variant="card"
                      size="sm"
                      icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                    >
                      Quote
                    </ActionButton>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-[#071D39] p-7 text-white sm:p-9">
            <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-bold text-white">
                  Single-site or multi-location requirement?
                </h2>
                <p className="mt-1.5 text-sm text-slate-300">
                  Staffing rosters, shift patterns and reporting templates are structured after an
                  actual property walkthrough.
                </p>
              </div>
              <PrimaryButton to="/contact">Discuss Your Sector</PrimaryButton>
            </div>
          </div>
        </div>
      </section>

      <PageNavigator
        prev={{ label: 'All Services', to: '/services' }}
        center={{ label: 'Request Quote', to: '/contact' }}
        next={{ label: 'Why GSS', to: '/why-gss' }}
      />

      <CTASection />
    </>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Eye,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { COMPANY, CORE_VALUES, PEOPLE_FRAMEWORK, QUALITY_CYCLE } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { CTASection } from '../components/sections/CTASection';
import { PrimaryButton } from '../components/ui/Buttons';
import { ImageMaskReveal, RevealText, SectionReveal } from '../components/ui/MotionPrimitives';

const VALUE_IN_PRACTICE: Record<string, string> = {
  Integrity: 'Transparent commercial proposals stating inclusions, exclusions and applicable statutory terms upfront.',
  Discipline: 'Uniformed turnout, punctual shift handovers and consistent adherence to site post orders.',
  Responsibility: 'Clear ownership of occurrence logs, complaint tracking and corrective follow-through.',
  'Customer Focus': 'Regular review check-ins shaped around resident, employee or plant priorities.',
  Safety: 'Prevention-first procedures, safe chemical handling, PPE and documented site inductions.',
  Improvement: 'Using inspection observations and feedback loops to raise day-to-day standards.',
};

export function AboutPage() {
  const [activeValue, setActiveValue] = useState(0);

  return (
    <>
      <SeoHead
        title="About GSS | Integrated Security & Facility Management"
        description="Learn about GSS Security and Facility Management Services in Bengaluru — our vision, mission, core values, people framework and integrated operating approach."
        canonicalPath="/about"
      />

      {/* UNIQUE EDITORIAL LIGHT HERO (Magazine Masthead — completely distinct from dark banners) */}
      <section className="border-b border-navy-900/10 bg-white pt-28 pb-12 sm:pt-32 lg:pt-36 lg:pb-16">
        <div className="site-container">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs font-medium text-ink-500"
          >
            <Link to="/" className="hover:text-navy-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />
            <span className="font-bold text-brand-blue">About Us</span>
          </nav>

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                <span className="h-[2px] w-7 bg-gold-500" aria-hidden="true" />
                About {COMPANY.shortName} &bull; Bengaluru, Karnataka
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.03] text-navy-900 sm:text-5xl lg:text-[4rem]">
                <RevealText immediate>People. Property.</RevealText>
                <RevealText immediate delay={0.1} className="text-brand-blue">
                  Accountable Care.
                </RevealText>
              </h1>
            </div>
            <div className="space-y-4 lg:col-span-4 lg:pb-1">
              <p className="text-sm leading-relaxed text-ink-500 sm:text-base">
                GSS Security and Facility Management Services aligns physical security,
                housekeeping, technical maintenance and specialised site support under one
                coordinated management structure.
              </p>
              <p className="font-display text-xs font-bold tracking-[0.18em] text-gold-600">
                {COMPANY.secondaryTagline}
              </p>
            </div>
          </div>

          {/* Wide Full-Bleed Framed Photo Strip */}
          <div className="mt-10 grid gap-4 md:grid-cols-12">
            <div className="md:col-span-8">
              <ImageMaskReveal
                src="/assets/industries/it-park-campus.webp"
                alt="Modern Bengaluru commercial IT park campus"
                aspectClassName="aspect-[16/9] h-full"
                className="rounded-3xl border border-navy-900/10"
                priority
              />
            </div>
            <div className="flex flex-col justify-between rounded-3xl bg-[#041226] p-7 text-white md:col-span-4">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-500 text-navy-950">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                  Our Promise
                </p>
                <p className="mt-2 font-display text-2xl font-bold leading-tight text-white">
                  {COMPANY.primaryTagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{COMPANY.promise}</p>
              </div>
              <div className="mt-6 border-t border-white/15 pt-4 text-xs font-semibold text-slate-300">
                Headquartered in K R Puram, Bengaluru
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Split Story Band with 3-Officer Collage */}
      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-6">
            <div className="relative rounded-3xl border border-navy-900/10 bg-white p-6 shadow-sm sm:p-8">
              <img
                src="/assets/cutouts/gss-team-collage.webp"
                alt="GSS uniformed female security officer and two GSS fire safety drill officers"
                width={1000}
                height={928}
                loading="lazy"
                className="mx-auto h-auto w-full max-w-[460px] object-contain"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-navy-900">
                <span>Role-based selection &amp; site induction</span>
                <span className="text-brand-blue">Active supervision</span>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
              How We Operate
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight text-navy-900 sm:text-4xl">
              One partner instead of fragmented site vendors.
            </h2>
            <p className="text-base leading-relaxed text-ink-500">
              Every engagement starts with listening to property owners, associations and facility
              heads. Before proposing staffing or pricing, GSS evaluates access points, operational
              hours, shared amenities and technical upkeep needs.
            </p>
            <p className="text-base leading-relaxed text-ink-500">
              From there, written post orders, cleaning frequencies, preventive maintenance logs
              and clear escalation contacts turn daily site operations into a predictable, reviewable
              routine.
            </p>

            {/* Purpose / Vision / Mission Compact Horizontal Ledger */}
            <div className="divide-y divide-navy-900/10 rounded-2xl border border-navy-900/10 bg-white">
              {[
                { icon: HeartHandshake, label: 'Purpose', body: COMPANY.purpose },
                { icon: Eye, label: 'Vision', body: COMPANY.vision },
                { icon: Target, label: 'Mission', body: COMPANY.mission },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.label} className="flex items-start gap-4 p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue-soft text-navy-900">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-navy-900">
                        {row.label}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-500">{row.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <PrimaryButton to="/services">Explore All Services</PrimaryButton>
              <Link
                to="/why-gss"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-navy-900/20 px-6 py-3 text-sm font-bold text-navy-900 hover:bg-navy-900 hover:text-white"
              >
                <span>Why Choose GSS</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values — Typographic Ghost-Numeral Grid */}
      <section className="bg-white py-16 lg:py-24">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 border-b border-navy-900/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                Core Values
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                Six standards guiding every shift.
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-500">
              Applied consistently across residential communities, corporate workplaces, factories
              and institutions.
            </p>
          </div>

          <div className="grid divide-y divide-navy-900/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => {
              const selected = activeValue === idx;
              return (
                <button
                  key={val.title}
                  type="button"
                  onClick={() => setActiveValue(idx)}
                  onMouseEnter={() => setActiveValue(idx)}
                  className={`group border-b border-navy-900/10 p-6 text-left transition-colors sm:p-8 lg:odd:border-r lg:[&:nth-child(2)]:border-r lg:[&:nth-child(5)]:border-r ${
                    selected ? 'bg-brand-blue-soft/65' : 'bg-white hover:bg-surface-bg'
                  }`}
                >
                  <span
                    className={`font-display text-4xl font-bold transition-colors ${
                      selected ? 'text-gold-500' : 'text-navy-900/15 group-hover:text-gold-500'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-navy-900">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{val.description}</p>
                  {selected && (
                    <p className="mt-3 border-t border-navy-900/10 pt-3 text-xs font-semibold leading-relaxed text-brand-blue">
                      In practice: {VALUE_IN_PRACTICE[val.title]}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* People & Continuous Cycle — Dark Navy Band */}
      <section className="bg-[#041226] py-16 text-white lg:py-24">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                People &amp; Supervision
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                Structured teams. Clear accountability.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Consistent site standards depend on hiring fit, induction discipline, attendance
                tracking and planned supervisory checks—not guesswork.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {PEOPLE_FRAMEWORK.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#092042] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <SectionReveal className="mt-12 grid gap-3 border-t border-white/15 pt-8 sm:grid-cols-5">
            {QUALITY_CYCLE.map((c, idx) => (
              <div key={c.stage} className="rounded-xl border border-gold-500/35 bg-[#071D39] p-4 transition-colors hover:border-gold-400">
                <p className="text-[11px] font-bold text-gold-400">0{idx + 1}</p>
                <p className="mt-1 font-display text-sm font-bold text-white">{c.stage}</p>
                <p className="mt-1 text-xs leading-snug text-slate-300">{c.detail}</p>
              </div>
            ))}
          </SectionReveal>
        </div>
      </section>

      {/* Bengaluru Hub Strip */}
      <section className="bg-surface-bg py-14">
        <div className="site-container flex flex-col items-start justify-between gap-6 rounded-3xl border border-navy-900/10 bg-white p-7 shadow-sm sm:p-9 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
              <MapPin className="h-4 w-4 text-gold-600" aria-hidden="true" />
              Growing From Bengaluru
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy-900">
              {COMPANY.serviceVision}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500 sm:text-base">
              {COMPANY.serviceReachCopy}
            </p>
          </div>
          <PrimaryButton to="/contact">Arrange a Site Visit</PrimaryButton>
        </div>
      </section>

      <CTASection />
    </>
  );
}

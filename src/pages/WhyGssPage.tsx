import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import {
  COMPANY,
  WHY_CHOOSE_GSS,
  PEOPLE_FRAMEWORK,
  QUALITY_CYCLE,
  WORKING_PROCESS,
} from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { PageNavigator } from '../components/ui/PageNavigator';
import { CTASection } from '../components/sections/CTASection';
import { PrimaryButton } from '../components/ui/Buttons';
import { ARCHITECTURAL_EASE, RevealText } from '../components/ui/MotionPrimitives';

const PILLAR_DETAILS: string[] = [
  'Security, housekeeping, technical upkeep and amenities teams report through one aligned escalation line instead of disconnected vendors.',
  'Post orders, zone frequencies and staffing ratios are drafted after inspecting your actual property layout, footfall and operating hours.',
  'Defined site contacts, incident registers and review rhythms ensure committees and facility heads stay informed without chasing updates.',
  'Shift handover books, area-wise checklists, attendance tracking and planned supervisory visits anchor daily execution.',
  'Scope adjusts cleanly for occupancy changes, seasonal peaks, expansion phases or multi-site rollouts subject to agreed terms.',
  'Periodic review meetings document observations, assign owners and track corrective actions through closure.',
];

const DELIVERABLES = [
  'Property overview, operational gaps and expectations documented',
  'Physical walkthrough covering gates, assets and staffing zones',
  'Draft scope of work, post orders, schedules and escalation matrix',
  'Commercial proposal stating assumptions, inclusions and exclusions',
  'Mobilisation after contract sign-off and applicable statutory approvals',
];

export function WhyGssPage() {
  const [step, setStep] = useState(0);
  const [openPillar, setOpenPillar] = useState<number>(0);

  return (
    <>
      <SeoHead
        title="Why Partner with GSS | Trust & Accountability"
        description="Discover why residential associations, corporates and industrial facilities choose GSS for integrated coordination, site-specific planning and operational discipline."
        canonicalPath="/why-gss"
      />

      {/* UNIQUE OVERSIZED TYPOGRAPHY WHITE HERO */}
      <section className="border-b border-navy-900/10 bg-white pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-20">
        <div className="site-container">
          <Breadcrumbs items={[{ label: 'Why GSS' }]} tone="light" currentPath="/why-gss" />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex rounded-full bg-gold-100 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-navy-900">
                Why Partner With GSS
              </span>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.02] text-navy-900 sm:text-5xl lg:text-[4.1rem]">
                <RevealText immediate>Trust is built</RevealText>
                <RevealText immediate delay={0.1} className="text-brand-blue">
                  through the details.
                </RevealText>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500">
                {COMPANY.commitment}
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5 text-xs font-bold text-navy-900">
                {['No Fragmented Vendors', 'Site-Specific SOPs', 'Clear Escalation'].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy-900/15 bg-surface-bg px-3.5 py-2"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
                    {chip}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryButton to="/contact">Schedule a Walkthrough</PrimaryButton>
                <Link
                  to="/quality-compliance"
                  className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-navy-900/20 px-6 py-3 text-sm font-bold text-navy-900 hover:bg-navy-900 hover:text-white"
                >
                  <span>Quality &amp; Compliance</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5">
              <img
                src="/assets/cutouts/gss-team-collage.webp"
                alt="GSS uniformed female security officer and two GSS fire safety drill officers"
                width={1000}
                height={928}
                loading="eager"
                className="h-auto w-full max-w-[460px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL NUMBERED LEDGER (Alternating Rows — NOT card boxes!) */}
      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
            Six Operational Pillars
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
            How GSS keeps standards visible every day.
          </h2>

          <div className="mt-10 divide-y divide-navy-900/12 border-y border-navy-900/12">
            {WHY_CHOOSE_GSS.map((item, idx) => {
              const expanded = openPillar === idx;
              return (
                <div key={item.number} className="py-5 sm:py-6">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenPillar(expanded ? -1 : idx)}
                    className="grid w-full items-center gap-3 text-left md:grid-cols-12"
                  >
                    <span className="font-display text-2xl font-bold text-gold-600 md:col-span-2">
                      {item.number}
                    </span>
                    <h3 className="font-display text-xl font-bold text-navy-900 sm:text-2xl md:col-span-4">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-500 sm:text-base md:col-span-5">
                      {item.description}
                    </p>
                    <span className="hidden justify-end md:col-span-1 md:flex">
                      <ChevronDown
                        className={`h-5 w-5 text-brand-blue transition-transform ${
                          expanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                  {expanded && (
                    <div className="mt-4 grid md:grid-cols-12">
                      <div className="rounded-xl border border-brand-blue/25 bg-brand-blue-soft px-5 py-3.5 text-sm font-medium text-navy-900 md:col-span-10 md:col-start-3">
                        <strong className="text-brand-blue">How this works on site:</strong>{' '}
                        {PILLAR_DETAILS[idx]}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 5-STEP MOBILISATION TIMELINE */}
      <section className="bg-[#041226] py-16 text-white lg:py-24">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                Working Process
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Five clear steps to mobilisation.
              </h2>
            </div>
            <p className="text-sm text-slate-300">
              Click any step below to view the deliverable.
            </p>
          </div>

          <div className="mt-8 mb-6 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <motion.div
              animate={{ width: `${((step + 1) / WORKING_PROCESS.length) * 100}%` }}
              transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
              className="h-full rounded-full bg-gold-500"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {WORKING_PROCESS.map((p, idx) => {
              const active = idx === step;
              return (
                <button
                  key={p.step}
                  type="button"
                  onClick={() => setStep(idx)}
                  className={`rounded-2xl border p-5 text-left transition-colors ${
                    active
                      ? 'border-gold-400 bg-[#0D2E5E]'
                      : 'border-white/15 bg-[#092042] hover:border-gold-400/70'
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-display text-xs font-bold ${
                      active ? 'bg-gold-500 text-navy-950' : 'bg-white/10 text-gold-400'
                    }`}
                  >
                    {p.step}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold uppercase text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{p.description}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold-500/40 bg-[#071D39] px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-sm text-white">
              <strong className="uppercase text-gold-400">
                Step {WORKING_PROCESS[step].step} Output:
              </strong>{' '}
              {DELIVERABLES[step]}
            </p>
            <Link
              to="/contact"
              className="shrink-0 text-sm font-bold text-gold-400 hover:text-gold-300"
            >
              Discuss Step {WORKING_PROCESS[step].step} &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Compact People + Cycle White Footer Strip */}
      <section className="bg-white py-16 lg:py-20">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                People &amp; Discipline
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy-900">
                Trained teams supported by active supervision.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                Operational quality is sustained through structured induction, attendance checks,
                refresher training and documented supervisory visits.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {QUALITY_CYCLE.map((c) => (
                  <span
                    key={c.stage}
                    className="rounded-lg bg-navy-900 px-3 py-1.5 font-display text-xs font-bold text-gold-400"
                  >
                    {c.stage}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {PEOPLE_FRAMEWORK.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-navy-900/10 bg-surface-bg p-4"
                >
                  <p className="font-display text-sm font-bold text-navy-900">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-500">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Operations in Action Photo Strip */}
      <section className="border-t border-navy-900/10 bg-surface-bg py-16">
        <div className="site-container">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
              In Daily Practice
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Discipline you can see on every shift.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                img: '/assets/services/core-security.webp',
                alt: 'Indian corporate security guard checking visitor pass beside turnstiles',
                label: 'Visible Turnout & Access Control',
                desc: 'Uniformed personnel following post orders, visitor logs and handover records.',
              },
              {
                img: '/assets/services/core-housekeeping.webp',
                alt: 'Two uniformed housekeeping staff maintaining elevator doors inside a marble lobby',
                label: 'Zoned Hygiene & Audits',
                desc: 'Scheduled cleaning charts, safe chemicals and signed supervisor inspections.',
              },
              {
                img: '/assets/services/core-qrt.webp',
                alt: 'Two QRT officers coordinating via walkie-talkie and CCTV monitors',
                label: 'Control-Room Oversight',
                desc: 'Clear escalation channels and timely reporting when attention is needed.',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-sm"
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-navy-900">{item.label}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageNavigator
        prev={{ label: 'Industries', to: '/industries' }}
        center={{ label: 'All Services', to: '/services' }}
        next={{ label: 'Quality & Compliance', to: '/quality-compliance' }}
      />

      <CTASection />
    </>
  );
}

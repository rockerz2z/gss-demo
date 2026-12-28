import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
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
import { PrimaryButton } from '../components/ui/Buttons';
import { ARCHITECTURAL_EASE } from '../components/ui/MotionPrimitives';

const DELIVERABLES = [
  'Property overview, pain points & operating hours captured',
  'Physical walkthrough covering gates, assets & staffing zones',
  'Draft scope of work, post orders, schedules & escalation matrix',
  'Commercial quote stating assumptions, inclusions & exclusions',
  'Deployment after contract sign-off & required statutory approvals',
];

export function WhyGssPage() {
  const [step, setStep] = useState(0);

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
        image="/assets/security/operations-control-room.webp"
        imageAlt="GSS operations specialist monitoring commercial site feeds"
      />

      {/* 6 Pillars + 3-Officer GSS Team Collage */}
      <section className="bg-white py-16 lg:py-24">
        <div className="site-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_GSS.map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl border border-navy-900/10 bg-surface-bg p-6"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 font-display text-xs font-bold text-gold-400">
                    {item.number}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-bold text-navy-900">{item.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-center lg:col-span-5">
              <img
                src="/assets/cutouts/gss-team-collage.webp"
                alt="GSS uniformed female security officer and two GSS fire safety drill officers"
                width={1000}
                height={928}
                loading="lazy"
                className="h-auto w-full max-w-[460px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* People, Training & Supervision */}
      <section className="bg-[#041226] py-16 text-white lg:py-24">
        <div className="site-container">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            People, Training &amp; Supervision
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PEOPLE_FRAMEWORK.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gold-500/35 bg-[#092042] p-6"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-gold-400" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-3 border-t border-white/15 pt-8 sm:grid-cols-5">
            {QUALITY_CYCLE.map((c, idx) => (
              <div key={c.stage} className="rounded-xl border border-white/15 bg-[#071D39] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-gold-400">{c.stage}</span>
                  {idx < QUALITY_CYCLE.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-white/40 sm:block" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-1.5 text-xs text-slate-200">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 5-Step Mobilisation Stepper */}
      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container">
          <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
            How We Start Working Together
          </h2>

          <div className="mt-8 mb-5 hidden h-1.5 w-full overflow-hidden rounded-full bg-slate-200 lg:block">
            <motion.div
              animate={{ width: `${((step + 1) / WORKING_PROCESS.length) * 100}%` }}
              transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
              className="h-full rounded-full bg-navy-900"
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
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-navy-900/10 bg-white text-navy-900 hover:border-brand-blue'
                  }`}
                >
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl font-display text-sm font-bold ${
                      active ? 'bg-gold-500 text-navy-950' : 'bg-navy-900 text-gold-400'
                    }`}
                  >
                    {p.step}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold uppercase">{p.title}</h3>
                  <p className={`mt-1.5 text-xs leading-relaxed ${active ? 'text-slate-200' : 'text-ink-500'}`}>
                    {p.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl border border-brand-blue/25 bg-brand-blue-soft px-5 py-4 text-sm text-navy-900">
            <strong className="uppercase text-brand-blue">
              Step {WORKING_PROCESS[step].step} Deliverable:
            </strong>{' '}
            {DELIVERABLES[step]}
          </div>

          <div className="mt-8">
            <PrimaryButton to="/contact">Request a Site Assessment</PrimaryButton>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

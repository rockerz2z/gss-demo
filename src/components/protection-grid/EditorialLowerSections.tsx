import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { CheckCircle2, FileText, ShieldCheck, ArrowRight, Phone, MapPin } from 'lucide-react';
import {
  COMPANY,
  WHY_CHOOSE_GSS,
  QUALITY_CYCLE,
  COMPLIANCE_AREAS,
  QUALITY_MANAGEMENT_ITEMS,
  WORKING_PROCESS,
  FAQS,
} from '../../data/gssData';
import { SectionReveal, SpotlightCard } from '../ui/MotionPrimitives';
import { PrimaryButton, SecondaryButton } from '../ui/Buttons';
import { FAQAccordion } from '../sections/FAQAccordion';

export function WhyGssEditorial() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="site-container">
        <div className="flex items-center gap-4 border-b border-line-200 pb-6">
          <span className="font-display text-4xl font-bold leading-none text-gold-500">10</span>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
            Why Partner With GSS
          </p>
        </div>

        <SectionReveal className="mt-10 max-w-4xl">
          <h2 className="font-display text-4xl font-bold leading-[1.01] tracking-[-0.03em] text-navy-900 sm:text-6xl lg:text-[4.25rem]">
            TRUST IS BUILT
            <br />
            <span className="text-brand-blue">THROUGH THE DETAILS.</span>
          </h2>
        </SectionReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {WHY_CHOOSE_GSS.map((item, idx) => {
            const spans = [
              'lg:col-span-5',
              'lg:col-span-4',
              'lg:col-span-3',
              'lg:col-span-3',
              'lg:col-span-4',
              'lg:col-span-5',
            ];
            const isNavy = idx === 0 || idx === 5;
            return (
              <SectionReveal key={item.number} delay={idx * 0.05} className={spans[idx]}>
                <SpotlightCard
                  className={`h-full rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-0.5 ${
                    isNavy
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-line-200 bg-surface-bg text-navy-900 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <span
                    className={`font-display text-xs font-bold tracking-[0.16em] ${
                      isNavy ? 'text-gold-400' : 'text-gold-600'
                    }`}
                  >
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold">{item.title}</h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isNavy ? 'text-white/75' : 'text-ink-500'
                    }`}
                  >
                    {item.description}
                  </p>
                </SpotlightCard>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PeopleQualityCycle() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-navy-900 py-24 text-white lg:py-28">
      <div className="site-container">
        <div className="flex items-center gap-4 border-b border-white/12 pb-6">
          <span className="font-display text-4xl font-bold leading-none text-gold-500">11</span>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
            People, Training &amp; Quality Cycle
          </p>
        </div>

        <h2 className="mt-10 max-w-3xl font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
          Professional people. Consistent processes.
        </h2>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {QUALITY_CYCLE.map((c, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={c.stage}
                type="button"
                onClick={() => setActive(idx)}
                className={`flex flex-col justify-between rounded-2xl border p-6 text-left transition-all ${
                  isSelected
                    ? 'border-gold-500 bg-navy-950 shadow-[0_0_28px_rgba(240,179,42,0.18)]'
                    : 'border-white/12 bg-white/[0.04] hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold text-gold-400">
                    {c.stage}
                  </span>
                  {idx < QUALITY_CYCLE.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-white/35 lg:block" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-white/75">{c.detail}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ComplianceLedger() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="site-container">
        <div className="flex items-center gap-4 border-b-2 border-navy-900 pb-6">
          <span className="font-display text-4xl font-bold leading-none text-gold-500">12</span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-900">
              Quality &amp; Statutory Compliance
            </p>
            <p className="text-xs text-ink-500">Documented commitments &bull; Assignment-specific verification</p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <SectionReveal className="rounded-none border-t border-l border-r border-b border-navy-900/20 bg-surface-bg/50 p-7 sm:p-9">
            <div className="flex items-center gap-3 border-b border-navy-900/15 pb-4">
              <FileText className="h-5 w-5 text-navy-900" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-navy-900">
                01. Compliance Areas Addressed
              </h3>
            </div>
            <ul className="mt-6 space-y-4">
              {COMPLIANCE_AREAS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-navy-900" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionReveal>

          <SectionReveal delay={0.08} className="rounded-none border-t border-l border-r border-b border-navy-900/20 bg-white p-7 sm:p-9">
            <div className="flex items-center gap-3 border-b border-navy-900/15 pb-4">
              <ShieldCheck className="h-5 w-5 text-brand-blue" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-navy-900">
                02. Quality Assurance Approach
              </h3>
            </div>
            <ul className="mt-6 space-y-4">
              {QUALITY_MANAGEMENT_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionReveal>
        </div>

        <p className="mt-6 border-l-4 border-gold-500 bg-surface-bg px-5 py-4 text-xs leading-relaxed text-ink-700">
          <strong>Transparent representation:</strong> {COMPANY.transparencyDisclaimer}
        </p>
      </div>
    </section>
  );
}

export function WorkingProcessScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 55%'],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  return (
    <section ref={ref} className="bg-surface-bg py-24 lg:py-32">
      <div className="site-container">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-200 pb-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-4xl font-bold leading-none text-gold-500">13</span>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
              Working Process &bull; Mobilisation
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500">
            <MapPin className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            {COMPANY.serviceVision}
          </span>
        </div>

        <h2 className="mt-10 max-w-3xl font-display text-3xl font-bold leading-tight text-navy-900 sm:text-5xl">
          Five structured steps to mobilisation.
        </h2>

        {/* Scroll-driven horizontal progress rule */}
        <div className="relative mt-12">
          <div className="hidden h-1 w-full overflow-hidden rounded-full bg-line-200 lg:block">
            <motion.div
              style={{ scaleX: prefersReduced ? 1 : scaleX, transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-navy-900 via-brand-blue to-gold-500"
            />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-5">
            {WORKING_PROCESS.map((item, idx) => (
              <SectionReveal key={item.step} delay={idx * 0.06}>
                <p className="font-display text-4xl font-bold text-navy-900/20">
                  {item.step}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold uppercase text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.description}</p>
              </SectionReveal>
            ))}
          </div>
        </div>

        {/* Service reach note */}
        <div className="mt-14 rounded-2xl border border-line-200 bg-white px-6 py-5 text-sm leading-relaxed text-ink-700">
          <strong className="text-navy-900">Growing from Bengaluru:</strong>{' '}
          {COMPANY.serviceReachCopy}
        </div>
      </div>
    </section>
  );
}

export function FAQSectionEditorial() {
  return (
    <section className="bg-white py-24 lg:py-28">
      <div className="site-container grid gap-12 lg:grid-cols-12">
        <SectionReveal className="lg:col-span-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-4xl font-bold leading-none text-gold-500">14</span>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">FAQ</p>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
            Frequently asked questions.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-500">
            Clear answers based directly on our official corporate profile and service scope.
          </p>
        </SectionReveal>
        <div className="lg:col-span-8">
          <FAQAccordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}

export function FinalProtectionCTA() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white lg:py-32">
      <img
        src="/assets/backgrounds/cta-campus.webp"
        alt="Modern Bengaluru commercial office campus at twilight"
        width={1344}
        height={756}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-900/75"
      />

      {/* Concentric Gold Architectural Pattern */}
      <div
        aria-hidden="true"
        className="animate-gss-spin-slow pointer-events-none absolute -right-24 top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full border border-dashed border-gold-500/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-gold-400/20"
      />

      <div className="site-container relative z-10">
        <SectionReveal className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
            {COMPANY.primaryTagline}
          </p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.02] text-white sm:text-6xl">
            LET&rsquo;S BUILD A
            <br />
            SAFER, BETTER-RUN
            <br />
            <span className="text-gold-400">WORKPLACE.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80">
            Share your property location, industry and service priorities to arrange a site
            assessment and customised service proposal.
          </p>
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <PrimaryButton to="/contact" className="btn-shimmer">
              Request a Site Assessment
            </PrimaryButton>
            <SecondaryButton
              href={COMPANY.phoneHref}
              variant="dark"
              leadingIcon={<Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />}
            >
              Call {COMPANY.phoneDisplay}
            </SecondaryButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

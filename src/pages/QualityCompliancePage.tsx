import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  HardHat,
  Mail,
  Phone,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  COMPANY,
  COMPLIANCE_AREAS,
  QUALITY_MANAGEMENT_ITEMS,
  QUALITY_CYCLE,
} from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { PageNavigator } from '../components/ui/PageNavigator';
import { CTASection } from '../components/sections/CTASection';
import { PrimaryButton } from '../components/ui/Buttons';
import { RevealText, SectionReveal } from '../components/ui/MotionPrimitives';

const COMPLIANCE_PILLARS = [
  {
    key: 'psara',
    label: 'PSARA & Licensing',
    icon: ShieldCheck,
    img: '/assets/services/core-security.webp',
    alt: 'Uniformed corporate security guard checking visitor credentials beside glass turnstiles',
    title: 'Regulated Private Security Readiness',
    summary:
      'Private security deployments are reviewed against applicable PSARA licensing and state-specific rules before mobilisation.',
    checks: [
      'State-specific PSARA requirements checked for the assignment location.',
      'Armed guarding considered only where legally permitted with required licences and trained personnel.',
      'Written post orders defining exact legal authority and site duties.',
      'Zero unverified licence, approval or certification claims.',
    ],
  },
  {
    key: 'labour',
    label: 'Labour & Wages',
    icon: Users,
    img: '/assets/services/core-apartment.webp',
    alt: 'Uniformed residential security guard stationed at a gated Bengaluru apartment entrance',
    title: 'Employment & Statutory Obligations',
    summary:
      'Deployment planning accounts for applicable minimum wages, timely payment, working-hour norms and leave obligations.',
    checks: [
      'Attendance registers and shift duty rosters maintained per site.',
      'Applicable EPF, ESI, professional tax and GST responsibilities confirmed per contract.',
      'Transparent commercial proposals separating statutory components clearly.',
      'Structured employee documentation and wage record availability as agreed.',
    ],
  },
  {
    key: 'safety',
    label: 'Safety & PPE',
    icon: HardHat,
    img: '/assets/services/core-technical.webp',
    alt: 'Facility technician wearing yellow hard hat and safety glasses checking utility room gauges',
    title: 'Workplace Health, Safety & Permits',
    summary:
      'Technical, housekeeping and outdoor tasks follow site-specific safety procedures, PPE norms and relevant work permits.',
    checks: [
      'PPE issued and monitored for housekeeping, technical and outdoor tasks.',
      'High-risk electrical, STP and chemical work limited to suitably competent personnel.',
      'Site induction covering emergency exits, assembly points and reporting lines.',
      'Incident and near-miss reporting logged for preventive follow-up.',
    ],
  },
  {
    key: 'hygiene',
    label: 'Hygiene & Env.',
    icon: Sparkles,
    img: '/assets/services/core-housekeeping.webp',
    alt: 'Two uniformed housekeeping staff with gloves cleaning elevator doors in a commercial lobby',
    title: 'Housekeeping, STP & Waste Standards',
    summary:
      'Cleaning, water, pool, pest-control and waste-handling routines follow safe chemical handling and property rules.',
    checks: [
      'Colour-coded cloths and approved chemical dilution procedures where applicable.',
      'STP operations monitoring and testing coordination through qualified personnel.',
      'Pool water-quality logging and pest-control scheduling with licensed operators.',
      'Segregated waste-point upkeep aligned to authorised waste handlers.',
    ],
  },
  {
    key: 'audits',
    label: 'Audits & Reviews',
    icon: ClipboardCheck,
    img: '/assets/services/core-qrt.webp',
    alt: 'Two Quick Response Team security officers reviewing site logs and CCTV monitors',
    title: 'Inspections & Corrective Tracking',
    summary:
      'Operational discipline is sustained through planned supervisory checks, clear escalation matrices and periodic reviews.',
    checks: [
      'Daily occurrence books, visitor logs and washroom checklists.',
      'Complaint and incident registers with assigned closure owners.',
      'Planned surprise and scheduled supervisor walkthroughs.',
      'Monthly performance summaries and corrective-action review meetings.',
    ],
  },
];

const SAFETY_SHOWCASE = [
  {
    title: 'PPE & Work-Permit Discipline',
    desc: 'Task-appropriate protective gear, safe access boundaries and competent technicians for electrical, plumbing and pump-room works.',
    img: '/assets/services/core-technical.webp',
    alt: 'Facility technician wearing safety helmet and glasses inspecting pump gauges',
    tag: 'Technical Safety',
  },
  {
    title: 'Colour-Coded Hygiene Practices',
    desc: 'Gloves, microfibre cloths, safe chemical procedures and signed washroom/lobby checklists across high-footfall areas.',
    img: '/assets/services/core-housekeeping.webp',
    alt: 'Two uniformed housekeeping staff wearing gloves sanitising elevator doors',
    tag: 'Hygiene Safety',
  },
  {
    title: 'Incident Logging & Escalation',
    desc: 'Structured alert acknowledgement, CCTV observation support, occurrence records and statutory emergency coordination.',
    img: '/assets/services/core-qrt.webp',
    alt: 'Two uniformed QRT security officers coordinating via radio and CCTV monitors',
    tag: 'Operational Oversight',
  },
];

const DOCUMENTATION_CHECKLIST = [
  { code: 'DOC-01', item: 'Site mobilisation checklist & signed scope of work', freq: 'Pre-Mobilisation' },
  { code: 'DOC-02', item: 'Identity & background verification records (as applicable)', freq: 'Pre-Deployment' },
  { code: 'DOC-03', item: 'Written post orders, SOPs & emergency escalation matrix', freq: 'Pre-Deployment' },
  { code: 'DOC-04', item: 'Daily attendance, shift handover & duty-roster registers', freq: 'Daily' },
  { code: 'DOC-05', item: 'Visitor, vehicle & material movement gate logs', freq: 'Daily' },
  { code: 'DOC-06', item: 'Housekeeping area-wise & washroom cleaning checklists', freq: 'Shift / Daily' },
  { code: 'DOC-07', item: 'Incident, complaint & corrective-action logs', freq: 'Per Event' },
  { code: 'DOC-08', item: 'Periodic client inspection & review summaries', freq: 'Monthly' },
];

const CYCLE_OUTPUTS = [
  'Scope, risk profile, post orders, shift rosters and checklists agreed in writing.',
  'Verified personnel inducted on site rules, safety procedures and escalation lines.',
  'Daily attendance checks, occurrence records and planned supervisor visits.',
  'Periodic client meetings covering service gaps, feedback and open items.',
  'Corrective actions assigned to owners and re-checked to prevent recurrence.',
];

const CAPA_STEPS = [
  { num: '01', title: 'Observe', desc: 'Gap or risk flagged during shift check or client visit' },
  { num: '02', title: 'Log', desc: 'Recorded in site incident or complaint register' },
  { num: '03', title: 'Assign', desc: 'Owner and practical closure timeline agreed' },
  { num: '04', title: 'Resolve', desc: 'Corrective action executed and documented' },
  { num: '05', title: 'Verify', desc: 'Supervisor re-inspects and closes during review' },
];

export function QualityCompliancePage() {
  const [pillarIdx, setPillarIdx] = useState(0);
  const [cycleIdx, setCycleIdx] = useState(0);
  const activePillar = COMPLIANCE_PILLARS[pillarIdx];
  const PillarIcon = activePillar.icon;

  return (
    <>
      <SeoHead
        title="Quality & Statutory Compliance | GSS Bengaluru"
        description="GSS's responsible operations framework covering applicable PSARA rules, labour-law obligations, safety procedures, site documentation, inspections and transparent representation."
        canonicalPath="/quality-compliance"
      />

      {/* DARK NAVY AUTHORITY HERO WITH REAL SAFETY PHOTOGRAPHY */}
      <section className="relative overflow-hidden bg-[#041226] pt-28 pb-16 text-white sm:pt-32 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="site-container relative z-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Breadcrumbs
              items={[{ label: 'Quality & Compliance' }]}
              tone="dark"
              currentPath="/quality-compliance"
            />
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-400">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GSS Standards &amp; Governance</span>
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.04] text-white sm:text-5xl lg:text-[3.75rem]">
              <RevealText immediate>Responsible operations.</RevealText>
              <RevealText immediate delay={0.1} className="text-gold-400">
                Verified before deployment.
              </RevealText>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Security and facility assignments are governed by applicable laws, site-specific
              safety procedures, documented SOPs and transparent commercial representation—never
              unverified certification badges.
            </p>

            {/* Quick Section Anchor Pills */}
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
              <a href="#framework" className="rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-white hover:border-gold-400 hover:text-gold-400">
                Framework
              </a>
              <a href="#safety" className="rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-white hover:border-gold-400 hover:text-gold-400">
                Health &amp; Safety
              </a>
              <a href="#docs" className="rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-white hover:border-gold-400 hover:text-gold-400">
                Documentation
              </a>
              <a href="#cycle" className="rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-white hover:border-gold-400 hover:text-gold-400">
                Review Cycle
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#071D39] shadow-2xl">
              <img
                src="/assets/services/core-technical.webp"
                alt="Uniformed facility technician wearing hard hat and safety glasses inspecting utility gauges"
                width={1152}
                height={864}
                loading="eager"
                className="aspect-[4/3] w-full object-cover object-top"
              />
              <div className="flex items-center justify-between px-5 py-3.5 text-xs">
                <span className="font-bold text-gold-400">SOP-Led &bull; Site-Specific</span>
                <span className="text-slate-300">Documented Oversight</span>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-gold-500" />
      </section>

      {/* TRANSPARENT REPRESENTATION NOTICE */}
      <section className="border-b border-navy-900/10 bg-brand-blue-soft py-6">
        <div className="site-container flex items-start gap-3.5 text-sm leading-relaxed text-navy-900">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
          <p>
            <strong>Transparent Representation:</strong> {COMPANY.transparencyDisclaimer}
          </p>
        </div>
      </section>

      {/* INTERACTIVE 5-PILLAR COMPLIANCE FRAMEWORK */}
      <section id="framework" className="scroll-mt-24 bg-white py-16 lg:py-24">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
              Interactive Compliance Matrix
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              Inspect every governance pillar before mobilisation.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Compliance pillars"
            className="mt-8 flex flex-wrap gap-2"
          >
            {COMPLIANCE_PILLARS.map((p, idx) => {
              const Icon = p.icon;
              const active = pillarIdx === idx;
              return (
                <button
                  key={p.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPillarIdx(idx)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    active
                      ? 'border-navy-900 bg-navy-900 text-gold-400'
                      : 'border-navy-900/15 bg-surface-bg text-ink-700 hover:border-brand-blue'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={activePillar.title}
            className="mt-6 grid items-center gap-8 overflow-hidden rounded-3xl border border-navy-900/10 bg-surface-bg p-5 sm:p-8 lg:grid-cols-12"
          >
            <div className="overflow-hidden rounded-2xl bg-navy-900 lg:col-span-5">
              <img
                src={activePillar.img}
                alt={activePillar.alt}
                width={1152}
                height={864}
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
                <PillarIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                {activePillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-500 sm:text-base">
                {activePillar.summary}
              </p>
              <ul className="mt-5 space-y-2.5">
                {activePillar.checks.map((ck) => (
                  <li key={ck} className="flex items-start gap-2.5 text-sm font-medium text-navy-900 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{ck}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HEALTH, SAFETY & PPE VISUAL SHOWCASE (3 REAL PHOTO CARDS) */}
      <section id="safety" className="scroll-mt-24 border-y border-navy-900/10 bg-surface-bg py-16 lg:py-24">
        <div className="site-container">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                Safety On Site
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                Practical safety built into daily routines.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-navy-900"
            >
              <span>Request Site Walkthrough</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SAFETY_SHOWCASE.map((card) => (
              <article
                key={card.title}
                className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                  <img
                    src={card.img}
                    alt={card.alt}
                    width={1152}
                    height={864}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-lg bg-[#041226]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-400">
                    {card.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-navy-900">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{card.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STATUTORY & QUALITY SUMMARY LEDGER + DOC REGISTER TABLE */}
      <section id="docs" className="scroll-mt-24 bg-white py-16 lg:py-24">
        <div className="site-container space-y-14">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-navy-900/12 bg-surface-bg p-7 sm:p-8">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-gold-600">
                Section 01
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-navy-900">
                Statutory Areas Reviewed
              </h2>
              <ul className="mt-5 space-y-3">
                {COMPLIANCE_AREAS.map((area) => (
                  <li key={area} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-navy-900/12 bg-surface-bg p-7 sm:p-8">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-gold-600">
                Section 02
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-navy-900">
                Quality Management Controls
              </h2>
              <ul className="mt-5 space-y-3">
                {QUALITY_MANAGEMENT_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700">
                    <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 8-Row Documentation Register */}
          <div>
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-gold-600">
                  Section 03
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                  Site Documentation Register
                </h2>
              </div>
              <p className="text-xs text-ink-500">Maintained per assignment scope</p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-navy-900/12 shadow-sm">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#071D39] text-white">
                  <tr>
                    <th className="px-5 py-4 font-mono text-xs uppercase tracking-wider">Ref</th>
                    <th className="px-5 py-4 font-display font-bold">Document / Record</th>
                    <th className="px-5 py-4 font-display font-bold">Frequency</th>
                    <th className="px-5 py-4 text-right font-display font-bold">Applicability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {DOCUMENTATION_CHECKLIST.map((doc) => (
                    <tr key={doc.code} className="hover:bg-surface-bg">
                      <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-bold text-brand-blue">
                        {doc.code}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-navy-900">{doc.item}</td>
                      <td className="px-5 py-3.5 text-xs font-semibold text-ink-500">{doc.freq}</td>
                      <td className="px-5 py-3.5 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue-soft px-2.5 py-0.5 text-[11px] font-bold text-navy-900">
                          <FileCheck2 className="h-3 w-3 text-brand-blue" aria-hidden="true" />
                          Site-Specific
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CONTINUOUS IMPROVEMENT & CORRECTIVE ACTION FLOW */}
      <section id="cycle" className="scroll-mt-24 bg-[#041226] py-16 text-white lg:py-24">
        <div className="site-container space-y-12">
          <SectionReveal>
            <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-gold-400">
                  Section 04
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-bold text-white">
                  Continuous Improvement Cycle
                </h2>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                Click any stage to inspect its output
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-5">
              {QUALITY_CYCLE.map((c, idx) => {
                const active = cycleIdx === idx;
                return (
                  <button
                    key={c.stage}
                    type="button"
                    onClick={() => setCycleIdx(idx)}
                    className={`rounded-2xl border p-5 text-left transition-colors ${
                      active
                        ? 'border-gold-400 bg-[#0D2E5E]'
                        : 'border-white/15 bg-[#092042] hover:border-gold-400/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-gold-400">0{idx + 1}</span>
                      <CheckCircle2 className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    </div>
                    <p className="mt-2 font-display text-base font-bold text-white">{c.stage}</p>
                    <p className="mt-1 text-xs leading-snug text-slate-300">{c.detail}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-gold-500/40 bg-[#071D39] px-6 py-4 text-sm text-white">
              <strong className="uppercase text-gold-400">
                {QUALITY_CYCLE[cycleIdx].stage} Output:
              </strong>{' '}
              {CYCLE_OUTPUTS[cycleIdx]}
            </div>
          </SectionReveal>

          {/* Corrective Action Tracking Flow */}
          <div className="rounded-3xl border border-white/15 bg-[#071D39] p-6 sm:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-gold-400">
              Corrective-Action Flow
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
              How observations are tracked to closure.
            </h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {CAPA_STEPS.map((st) => (
                <div key={st.num} className="rounded-xl border border-white/12 bg-[#041226] p-4">
                  <span className="font-mono text-xs font-bold text-gold-400">{st.num}</span>
                  <p className="mt-1 font-display text-base font-bold text-white">{st.title}</p>
                  <p className="mt-1 text-xs leading-snug text-slate-300">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Compliance Desk Card */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/15 bg-white p-7 text-navy-900 sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
                Compliance Questions?
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-navy-900">
                Discuss statutory &amp; SOP requirements for your site.
              </h3>
              <p className="mt-1.5 text-sm text-ink-500">
                Speak directly with our Bengaluru team before drafting your service agreement.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-navy-900 px-5 text-sm font-bold text-white hover:bg-brand-blue"
              >
                <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
              <a
                href={COMPANY.emailHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-navy-900/20 px-5 text-sm font-bold text-navy-900 hover:bg-brand-blue-soft"
              >
                <Mail className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                <span>Email GSS</span>
              </a>
              <PrimaryButton to="/contact">Request Proposal</PrimaryButton>
            </div>
          </div>
        </div>
      </section>

      <PageNavigator
        prev={{ label: 'Why GSS', to: '/why-gss' }}
        center={{ label: 'Privacy Policy', to: '/privacy-policy' }}
        next={{ label: 'FAQ', to: '/faq' }}
      />

      <CTASection />
    </>
  );
}

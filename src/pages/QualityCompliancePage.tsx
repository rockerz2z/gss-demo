import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import {
  COMPANY,
  COMPLIANCE_AREAS,
  QUALITY_MANAGEMENT_ITEMS,
  QUALITY_CYCLE,
} from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { CTASection } from '../components/sections/CTASection';
import { RevealText, SectionReveal } from '../components/ui/MotionPrimitives';

const DOCUMENTATION_CHECKLIST = [
  { code: 'DOC-01', item: 'Site mobilisation checklist & signed scope of work' },
  { code: 'DOC-02', item: 'Identity & background verification records (as applicable)' },
  { code: 'DOC-03', item: 'Written post orders, SOPs & emergency escalation matrix' },
  { code: 'DOC-04', item: 'Daily attendance, shift handover & duty-roster registers' },
  { code: 'DOC-05', item: 'Incident, complaint & corrective-action logs' },
  { code: 'DOC-06', item: 'Periodic client inspection & review summaries' },
];

export function QualityCompliancePage() {
  return (
    <>
      <SeoHead
        title="Quality & Statutory Compliance | GSS Bengaluru"
        description="GSS's responsible operations framework covering applicable PSARA rules, labour-law obligations, safety procedures, inspections and transparent representation."
        canonicalPath="/quality-compliance"
      />

      {/* UNIQUE DOSSIER / AUDIT-DOCUMENT MASTHEAD HERO (Crisp light architectural paper feel) */}
      <section className="border-b-2 border-navy-900 bg-surface-bg pt-28 pb-12 sm:pt-32 lg:pt-36">
        <div className="site-container">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs font-medium text-ink-500"
          >
            <Link to="/" className="hover:text-navy-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />
            <span className="font-bold text-navy-900">Quality &amp; Compliance</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-md border border-navy-900/20 bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-navy-900">
                <Scale className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
                <span>GSS Standards Dossier</span>
              </div>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] text-navy-900 sm:text-5xl">
                <RevealText immediate>Responsible operations.</RevealText>
                <RevealText immediate delay={0.1} className="text-brand-blue">
                  Verified before deployment.
                </RevealText>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-500">
                Every assignment is governed by applicable laws, site-specific safety protocols,
                written SOPs and transparent documentation—never unverified claims or badges.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-navy-900/15 bg-white p-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  Quick Sections
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
                  <a href="#statutory" className="rounded-lg bg-surface-bg px-3 py-1.5 text-navy-900 hover:bg-brand-blue-soft">
                    § 01 Statutory
                  </a>
                  <a href="#quality" className="rounded-lg bg-surface-bg px-3 py-1.5 text-navy-900 hover:bg-brand-blue-soft">
                    § 02 Quality Controls
                  </a>
                  <a href="#docs" className="rounded-lg bg-surface-bg px-3 py-1.5 text-navy-900 hover:bg-brand-blue-soft">
                    § 03 Documentation
                  </a>
                  <a href="#cycle" className="rounded-lg bg-surface-bg px-3 py-1.5 text-navy-900 hover:bg-brand-blue-soft">
                    § 04 Review Cycle
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOSSIER BODY — Structured Document Layout */}
      <section className="bg-white py-16 lg:py-24">
        <div className="site-container space-y-14">
          {/* Transparent Representation Notice FIRST (high-integrity corporate tone) */}
          <div className="rounded-2xl border border-brand-blue/30 bg-brand-blue-soft p-6 text-sm leading-relaxed text-navy-900 sm:p-7">
            <div className="flex items-start gap-3.5">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <div>
                <p className="font-display text-base font-bold text-navy-900">
                  Transparent Representation Notice
                </p>
                <p className="mt-1.5 text-ink-700">{COMPANY.transparencyDisclaimer}</p>
              </div>
            </div>
          </div>

          {/* § 01 Statutory Compliance */}
          <div id="statutory" className="scroll-mt-28 grid gap-8 border-t border-navy-900/15 pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-bold text-gold-600">SECTION 01</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Statutory &amp; Regulatory Areas
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                Obligations depend on service category, state rules, establishment type and
                contract terms. Every applicable item is reviewed before mobilisation.
              </p>
            </div>
            <div className="divide-y divide-slate-200 rounded-2xl border border-navy-900/12 bg-surface-bg lg:col-span-8">
              {COMPLIANCE_AREAS.map((area, idx) => (
                <div key={area} className="flex items-start gap-4 p-5">
                  <span className="font-mono text-xs font-bold text-brand-blue">
                    1.{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-ink-700 sm:text-base">{area}</p>
                </div>
              ))}
            </div>
          </div>

          {/* § 02 Quality Controls */}
          <div id="quality" className="scroll-mt-28 grid gap-8 border-t border-navy-900/15 pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-bold text-gold-600">SECTION 02</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Operational Quality Controls
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                Measurable routines keep standards consistent across shifts and visible to client
                management.
              </p>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8">
              {QUALITY_MANAGEMENT_ITEMS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-navy-900/12 bg-white p-5"
                >
                  <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-navy-900">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* § 03 Site Documentation Register */}
          <div id="docs" className="scroll-mt-28 grid gap-8 border-t border-navy-900/15 pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-bold text-gold-600">SECTION 03</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Site Documentation Register
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                Standard records maintained per assignment where applicable to the agreed scope.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-navy-900/12 lg:col-span-8">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#071D39] text-white">
                  <tr>
                    <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider">Ref</th>
                    <th className="px-5 py-3.5 font-display font-bold">Document / Record</th>
                    <th className="px-5 py-3.5 text-right font-display font-bold">Status Basis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {DOCUMENTATION_CHECKLIST.map((doc) => (
                    <tr key={doc.code} className="hover:bg-surface-bg">
                      <td className="px-5 py-3.5 font-mono text-xs font-bold text-brand-blue">
                        {doc.code}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-navy-900">{doc.item}</td>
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

          {/* § 04 Continuous Improvement Cycle */}
          <div id="cycle" className="scroll-mt-28">
            <SectionReveal className="rounded-3xl bg-[#041226] p-7 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-bold text-gold-400">SECTION 04</p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                  Continuous Improvement Cycle
                </h2>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                Plan &rarr; Deploy &rarr; Supervise &rarr; Review &rarr; Improve
              </p>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-5">
              {QUALITY_CYCLE.map((c, idx) => (
                <div key={c.stage} className="rounded-xl border border-gold-500/35 bg-[#092042] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-gold-400">0{idx + 1}</span>
                    <CheckCircle2 className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  </div>
                  <p className="mt-2 font-display text-sm font-bold text-white">{c.stage}</p>
                  <p className="mt-1 text-xs leading-snug text-slate-300">{c.detail}</p>
                </div>
              ))}
            </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

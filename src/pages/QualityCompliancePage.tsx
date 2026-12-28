import { CheckCircle2, ClipboardCheck, FileText, ShieldAlert, ShieldCheck } from 'lucide-react';
import {
  COMPANY,
  COMPLIANCE_AREAS,
  QUALITY_MANAGEMENT_ITEMS,
  QUALITY_CYCLE,
} from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { CTASection } from '../components/sections/CTASection';

const DOCUMENTATION_CHECKLIST = [
  'Site mobilisation checklist & signed scope of work',
  'Identity & background verification records (as applicable)',
  'Written post orders, SOPs & emergency escalation matrix',
  'Daily attendance, shift handover & duty-roster registers',
  'Incident, complaint & corrective-action logs',
  'Periodic client inspection & review summaries',
];

export function QualityCompliancePage() {
  return (
    <>
      <SeoHead
        title="Quality & Statutory Compliance | GSS Bengaluru"
        description="GSS's responsible operations framework covering applicable PSARA rules, labour-law obligations, safety procedures, inspections and transparent representation."
        canonicalPath="/quality-compliance"
      />

      <PageBanner
        eyebrow="Quality & Compliance"
        title="Responsible operations. Professional standards."
        description="GSS recognises that security and facility assignments must be delivered in line with applicable laws, licences, client policies and site-specific safety requirements."
        breadcrumbs={[{ label: 'Quality & Compliance' }]}
        image="/assets/engineering/utility-pump-room.webp"
        imageAlt="Well-maintained electrical and mechanical utility room"
      />

      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container space-y-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-navy-900/10 bg-white p-7 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Compliance Areas Addressed
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                Requirements vary by service, state, establishment type and contract. Applicable
                obligations are reviewed and verified before mobilisation.
              </p>
              <ul className="mt-6 space-y-3.5">
                {COMPLIANCE_AREAS.map((area) => (
                  <li key={area} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-navy-900/10 bg-white p-7 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
                  <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Quality Management Approach
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                Documented processes keep daily service standards measurable and visible to
                client teams and associations.
              </p>
              <ul className="mt-6 space-y-3.5">
                {QUALITY_MANAGEMENT_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Workforce & Site Documentation Checklist */}
          <div className="rounded-3xl border border-navy-900/10 bg-white p-7 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-blue-soft text-navy-900">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Site Documentation Checklist
              </h2>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DOCUMENTATION_CHECKLIST.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl border border-navy-900/10 bg-surface-bg p-4 text-sm font-medium text-navy-900"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Representation */}
          <div className="rounded-2xl border border-brand-blue/25 bg-brand-blue-soft p-6 text-sm leading-relaxed text-navy-900">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <div>
                <p className="font-bold">Transparent Representation</p>
                <p className="mt-1">{COMPANY.transparencyDisclaimer}</p>
              </div>
            </div>
          </div>

          {/* Continuous Improvement Cycle */}
          <div className="rounded-3xl bg-[#041226] p-7 text-white sm:p-8">
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              Continuous Improvement Cycle
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-5">
              {QUALITY_CYCLE.map((c) => (
                <div key={c.stage} className="rounded-xl border border-gold-500/40 bg-[#092042] p-4">
                  <p className="font-display text-sm font-bold text-gold-400">{c.stage}</p>
                  <p className="mt-1.5 text-xs text-slate-200">{c.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

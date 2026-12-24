import { CheckCircle2, ClipboardCheck, FileText, ShieldAlert } from 'lucide-react';
import {
  COMPANY,
  COMPLIANCE_AREAS,
  QUALITY_MANAGEMENT_ITEMS,
  QUALITY_CYCLE,
} from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { CTASection } from '../components/sections/CTASection';
import { SectionReveal } from '../components/ui/MotionPrimitives';

export function QualityCompliancePage() {
  return (
    <>
      <SeoHead
        title="Quality & Statutory Compliance"
        description="GSS's responsible operations framework covering applicable PSARA rules, labour-law obligations, safety procedures, inspections and transparent representation."
        canonicalPath="/quality-compliance"
      />

      <PageBanner
        eyebrow="Quality & Compliance"
        title="Responsible operations. Professional standards."
        description="GSS recognises that security and facility assignments must be delivered in line with applicable laws, licences, client policies and site-specific safety requirements."
        breadcrumbs={[{ label: 'Quality & Compliance' }]}
      />

      <section className="bg-surface-bg py-20 lg:py-24">
        <div className="site-container space-y-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <SectionReveal className="rounded-3xl border border-line-200 bg-white p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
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
                  <li key={area} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </SectionReveal>

            <SectionReveal delay={0.08} className="rounded-3xl border border-line-200 bg-white p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue-soft text-navy-900">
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
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SectionReveal>
          </div>

          <div className="rounded-2xl border border-gold-500/40 bg-gold-100/55 p-6 text-sm leading-relaxed text-navy-900">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
              <div>
                <p className="font-bold">Transparent Representation</p>
                <p className="mt-1">{COMPANY.transparencyDisclaimer}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-navy-900 p-8 text-white">
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              Continuous Improvement Cycle
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-5">
              {QUALITY_CYCLE.map((c) => (
                <div key={c.stage} className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
                  <p className="font-display text-sm font-bold text-gold-400">{c.stage}</p>
                  <p className="mt-1.5 text-xs text-white/75">{c.detail}</p>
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

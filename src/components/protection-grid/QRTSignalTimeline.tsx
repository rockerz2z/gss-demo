import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ArrowRight, Radio } from 'lucide-react';
import { Link } from 'react-router-dom';
import { QRT_STEPS } from '../../data/gssData';
import { SectionReveal, ARCHITECTURAL_EASE } from '../ui/MotionPrimitives';

export function QRTSignalTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const progressPct = ((activeIdx + 1) / QRT_STEPS.length) * 100;

  return (
    <section className="bg-navy-grid relative overflow-hidden border-t border-white/10 py-24 text-white lg:py-32">
      <div className="site-container relative z-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span className="font-display text-4xl font-bold leading-none text-gold-500">04</span>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                Quick Response Team (QRT)
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.02] text-white sm:text-6xl">
              WHEN EVERY MOMENT
              <br />
              <span className="text-gold-400">MATTERS.</span>
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.1} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-white/78 sm:text-base">
              For eligible sites where a risk assessment justifies a dedicated rapid-response
              layer, GSS can propose a structured QRT arrangement covering communication
              channels, incident acknowledgement, attendance under agreed terms, escalation
              and reporting.
            </p>
          </SectionReveal>
        </div>

        {/* Moving gold signal bar */}
        <div className="mt-14">
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              className="h-full rounded-full bg-gradient-to-r from-brand-blue via-gold-500 to-gold-400"
            />
            <div className="animate-gss-pulse-line pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {QRT_STEPS.map((s, idx) => {
              const active = idx === activeIdx;
              const passed = idx <= activeIdx;
              return (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group rounded-2xl border p-5 text-left transition-all duration-250 ${
                    active
                      ? 'border-gold-500 bg-navy-900 shadow-[0_0_32px_rgba(240,179,42,0.2)]'
                      : passed
                        ? 'border-gold-500/35 bg-white/[0.06]'
                        : 'border-white/12 bg-white/[0.03] hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold ${
                        passed ? 'text-gold-400' : 'text-white/50'
                      }`}
                    >
                      {s.step}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-transform ${
                        active
                          ? 'scale-125 bg-gold-400 shadow-[0_0_12px_#F0B32A]'
                          : passed
                            ? 'bg-gold-500/70'
                            : 'bg-white/20'
                      }`}
                    />
                  </div>
                  <p className="mt-3 font-display text-sm font-bold tracking-[0.08em] text-white">
                    {s.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70">{s.detail}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Statutory emergency disclaimer */}
        <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-gold-500/30 bg-navy-950/80 p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-white/80">
              <strong className="text-white">Important operating principle:</strong> QRT is a
              support and coordination service, not a substitute for police, fire, ambulance
              or statutory emergency responders. No guaranteed response time is implied;
              actual service levels are documented in the client agreement.
            </p>
          </div>
          <Link
            to="/services/quick-response-team"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-gold-400 hover:text-gold-300"
          >
            Full QRT Scope
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

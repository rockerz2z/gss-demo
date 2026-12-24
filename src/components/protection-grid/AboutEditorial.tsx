import { motion, useReducedMotion } from 'framer-motion';
import { COMPANY } from '../../data/gssData';
import { ImageMaskReveal, SectionReveal } from '../ui/MotionPrimitives';
import { SecondaryButton } from '../ui/Buttons';

export function AboutEditorial() {
  const prefersReduced = useReducedMotion();

  const marqueeText =
    'SECURITY  ×  FACILITY MANAGEMENT  ×  OPERATIONAL SUPPORT  ×  HOUSEKEEPING  ×  TECHNICAL CARE  ×  ';

  return (
    <section id="about-gss" className="relative overflow-hidden bg-white pt-24 pb-16 lg:pt-32 lg:pb-20">
      <div className="site-container">
        {/* Top Row: Gold Section Index + Editorial Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-200 pb-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-4xl font-bold leading-none text-gold-500 sm:text-5xl">
              01
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                About GSS
              </p>
              <p className="text-xs text-ink-500">Bengaluru, Karnataka &bull; {COMPANY.secondaryTagline}</p>
            </div>
          </div>

          <div className="hidden rounded-xl border border-line-200 bg-surface-bg px-3 py-1.5 sm:flex sm:items-center sm:gap-2">
            <img
              src="/assets/brand/gss-logo-header.webp"
              alt="GSS mark"
              width={380}
              height={151}
              loading="lazy"
              className="h-7 w-auto object-contain"
            />
          </div>
        </div>

        {/* Oversized Editorial Headline + Asymmetric Photo Grid */}
        <div className="mt-12 grid items-end gap-12 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-7">
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-navy-900 sm:text-6xl lg:text-[4.2rem]">
              BUILT AROUND
              <br />
              PEOPLE. PROPERTY.
              <br />
              <span className="text-brand-blue">AND RESPONSIBILITY.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg">
              GSS Security and Facility Management Services brings security, housekeeping,
              technical maintenance and specialised facility support together under one
              coordinated management structure—helping residential communities, corporate
              offices, industries and institutions simplify vendor oversight and maintain
              consistent standards.
            </p>

            <div className="mt-8 grid gap-4 border-t border-line-200 pt-7 sm:grid-cols-3">
              {[
                { label: 'Purpose', copy: 'Responsive, disciplined and customer-focused site support.' },
                { label: 'Vision', copy: 'Trusted partner built on accountability and service quality.' },
                { label: 'Promise', copy: 'Your Safety, Our Priority — every shift, every site.' },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{item.copy}</p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <SecondaryButton to="/about">Read Our Corporate Profile</SecondaryButton>
            </div>
          </SectionReveal>

          <div className="relative lg:col-span-5">
            <ImageMaskReveal
              src="/assets/industries/it-park-campus.webp"
              alt="Contemporary glass-facade IT park and commercial campus in Bengaluru"
              width={1152}
              height={864}
              aspectClassName="aspect-[4/3]"
            />
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="mt-4 grid grid-cols-2 gap-4"
            >
              <ImageMaskReveal
                src="/assets/security/lobby-access-control.webp"
                alt="Corporate reception access control turnstiles"
                width={1152}
                height={864}
                aspectClassName="aspect-[4/3]"
              />
              <div className="flex flex-col justify-between rounded-2xl bg-navy-900 p-5 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-400">
                  Single Structure
                </p>
                <p className="font-display text-base font-bold leading-snug sm:text-lg">
                  One partner. Multiple solutions.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Animated Editorial Marquee Strip */}
      <div className="mt-16 overflow-hidden border-y border-line-200 bg-surface-bg py-5 lg:mt-24">
        <div className="animate-gss-marquee flex items-center whitespace-nowrap">
          {[0, 1].map((dup) => (
            <span
              key={dup}
              aria-hidden={dup === 1}
              className="font-display text-2xl font-bold tracking-[0.06em] text-navy-900/18 sm:text-4xl"
            >
              {marqueeText}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

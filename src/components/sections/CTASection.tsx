import { Phone } from 'lucide-react';
import { COMPANY } from '../../data/gssData';
import { PrimaryButton, SecondaryButton } from '../ui/Buttons';
import { SectionReveal } from '../ui/MotionPrimitives';

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white lg:py-32">
      {/* Background campus visual */}
      <img
        src="/assets/backgrounds/cta-campus.webp"
        alt="Modern commercial office complex in Bengaluru at twilight"
        loading="lazy"
        width={1344}
        height={756}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-navy-950/82"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-gold-500"
      />

      <div className="site-container relative z-10">
        <SectionReveal className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
            <span className="h-[2px] w-7 bg-gold-500" aria-hidden="true" />
            Ready to Discuss Your Site
          </p>
          <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
            Let&rsquo;s build a safer, better-run workplace.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Tell us about your property and service requirements. Our team can discuss a
            site assessment and prepare a customised service proposal aligned to your operations.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <PrimaryButton href="#contact">Request a Site Assessment</PrimaryButton>
            <SecondaryButton
              href={COMPANY.phoneHref}
              variant="dark"
              leadingIcon={<Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />}
            >
              Call GSS
            </SecondaryButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

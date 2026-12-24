import { Target, Eye, HeartHandshake, CheckCircle2, MapPin } from 'lucide-react';
import { COMPANY, CORE_VALUES, PEOPLE_FRAMEWORK, QUALITY_CYCLE } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { CTASection } from '../components/sections/CTASection';
import { ImageMaskReveal, SectionReveal } from '../components/ui/MotionPrimitives';
import { PrimaryButton } from '../components/ui/Buttons';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About GSS"
        description="Learn about GSS Security and Facility Management Services in Bengaluru — our vision, mission, core values and integrated operating approach."
        canonicalPath="/about"
      />

      <PageBanner
        eyebrow="About GSS"
        title="A dependable partner for safer places and better-managed facilities."
        description="GSS Security and Facility Management Services unites security, housekeeping, technical maintenance and specialised facility support under one coordinated service approach."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Company Overview */}
      <section className="bg-white py-20 lg:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              One partner. Multiple solutions.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-500">
              Based in Bengaluru, Karnataka, GSS focuses on delivering coordinated security,
              housekeeping, technical maintenance and specialised facility support to
              residential communities, corporate offices, commercial properties, industries
              and institutions.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-500">
              Our approach begins with understanding the site, defining responsibilities,
              planning manpower and service schedules, and establishing clear communication
              and reporting. Bringing multiple support functions under one coordinated
              structure simplifies vendor oversight and supports consistent day-to-day standards.
            </p>

            <div className="mt-7 rounded-2xl border border-navy-900/10 bg-brand-blue-soft p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                Our Promise
              </p>
              <p className="mt-2 font-display text-lg font-bold text-navy-900">
                {COMPANY.primaryTagline}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{COMPANY.promise}</p>
            </div>
          </SectionReveal>

          <div className="lg:col-span-6">
            <ImageMaskReveal
              src="/assets/industries/it-park-campus.webp"
              alt="Modern corporate campus in Bengaluru"
              aspectClassName="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Purpose, Vision & Mission */}
      <section className="bg-surface-bg py-20 lg:py-24">
        <div className="site-container grid gap-6 md:grid-cols-3">
          {[
            { icon: HeartHandshake, label: 'Our Purpose', body: COMPANY.purpose },
            { icon: Eye, label: 'Our Vision', body: COMPANY.vision },
            { icon: Target, label: 'Our Mission', body: COMPANY.mission },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <SectionReveal
                key={card.label}
                delay={idx * 0.08}
                className="rounded-3xl border border-line-200 bg-white p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-xl font-bold text-navy-900">{card.label}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{card.body}</p>
              </SectionReveal>
            );
          })}
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 lg:py-24">
        <div className="site-container">
          <SectionReveal className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
              Our Core Values
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              The principles behind every GSS assignment.
            </h2>
          </SectionReveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <SectionReveal
                key={val.title}
                delay={idx * 0.05}
                className="rounded-2xl border border-line-200 bg-surface-bg p-6"
              >
                <p className="text-xs font-bold text-gold-600">0{idx + 1}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-navy-900">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{val.description}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* People & Quality Cycle */}
      <section className="bg-navy-900 py-20 text-white lg:py-24">
        <div className="site-container">
          <SectionReveal className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-400">
              People, Training &amp; Supervision
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Clear roles, structured induction and active oversight.
            </h2>
          </SectionReveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PEOPLE_FRAMEWORK.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/12 bg-white/[0.04] p-5"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/75">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-3 border-t border-white/12 pt-8 sm:grid-cols-5">
            {QUALITY_CYCLE.map((c) => (
              <div key={c.stage} className="rounded-xl bg-navy-950/60 p-4">
                <p className="font-display text-sm font-bold text-gold-400">{c.stage}</p>
                <p className="mt-1 text-xs text-white/70">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Vision */}
      <section className="bg-white py-16">
        <div className="site-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
              <MapPin className="h-4 w-4 text-gold-600" aria-hidden="true" />
              Growing From Bengaluru
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-500 sm:text-base">
              {COMPANY.serviceReachCopy}
            </p>
          </div>
          <PrimaryButton to="/contact">Arrange a Site Visit</PrimaryButton>
        </div>
      </section>

      <CTASection />
    </>
  );
}

import { Target, Eye, HeartHandshake, CheckCircle2, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY, CORE_VALUES, PEOPLE_FRAMEWORK, QUALITY_CYCLE } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { CTASection } from '../components/sections/CTASection';
import { PrimaryButton } from '../components/ui/Buttons';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About GSS"
        description="Learn about GSS Security and Facility Management Services in Bengaluru — our vision, mission, core values, people framework and integrated operating approach."
        canonicalPath="/about"
      />

      <PageBanner
        eyebrow="About GSS"
        title="A dependable partner for safer places and better-managed facilities."
        description="GSS Security and Facility Management Services unites security, housekeeping, technical maintenance and specialised facility support under one coordinated management structure."
        breadcrumbs={[{ label: 'About Us' }]}
        image="/assets/industries/it-park-campus.webp"
        imageAlt="Modern Bengaluru commercial IT park campus"
      />

      {/* Company Overview + Uploaded 3-Officer GSS Team Collage */}
      <section className="bg-white py-16 lg:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
              <span className="h-0.5 w-6 rounded-full bg-gold-500" aria-hidden="true" />
              One Partner &bull; Multiple Solutions
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight text-navy-900 sm:text-4xl">
              Security and facility care aligned under one structure.
            </h2>
            <p className="text-base leading-relaxed text-ink-500">
              Based in Bengaluru, Karnataka, GSS focuses on delivering coordinated security,
              housekeeping, technical maintenance and specialised facility support to residential
              communities, corporate offices, commercial properties, industries and institutions.
            </p>
            <p className="text-base leading-relaxed text-ink-500">
              Every engagement starts with understanding the site, defining responsibilities,
              planning manpower and service schedules, and establishing clear communication and
              reporting channels.
            </p>

            <div className="rounded-2xl border border-brand-blue/25 bg-brand-blue-soft p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
                Our Promise
              </p>
              <p className="mt-1.5 font-display text-xl font-bold text-navy-900">
                {COMPANY.primaryTagline}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{COMPANY.promise}</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <PrimaryButton to="/services">Explore Our Services</PrimaryButton>
              <Link
                to="/why-gss"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-navy-900/20 px-6 py-3 text-sm font-bold text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white"
              >
                <span>Why Choose GSS</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-6">
            <img
              src="/assets/cutouts/gss-team-collage.webp"
              alt="GSS uniformed female security officer and two GSS fire safety drill officers"
              width={1000}
              height={928}
              loading="lazy"
              className="h-auto w-full max-w-[520px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* Purpose, Vision & Mission */}
      <section className="border-y border-navy-900/8 bg-surface-bg py-16 lg:py-24">
        <div className="site-container grid gap-6 md:grid-cols-3">
          {[
            { icon: HeartHandshake, label: 'Our Purpose', body: COMPANY.purpose },
            { icon: Eye, label: 'Our Vision', body: COMPANY.vision },
            { icon: Target, label: 'Our Mission', body: COMPANY.mission },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-3xl border border-navy-900/10 bg-white p-7 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-xl font-bold text-navy-900">{card.label}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{card.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 lg:py-24">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
              Our Core Values
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              The principles behind every GSS assignment.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="rounded-2xl border border-navy-900/10 bg-surface-bg p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 font-display text-xs font-bold text-gold-400">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-navy-900">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* People & Quality Cycle */}
      <section className="bg-[#041226] py-16 text-white lg:py-24">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
              People, Training &amp; Supervision
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Clear roles, structured induction and active oversight.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PEOPLE_FRAMEWORK.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gold-500/35 bg-[#092042] p-5"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-gold-400" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-3 border-t border-white/15 pt-8 sm:grid-cols-5">
            {QUALITY_CYCLE.map((c) => (
              <div key={c.stage} className="rounded-xl border border-white/15 bg-[#071D39] p-4">
                <p className="font-display text-sm font-bold text-gold-400">{c.stage}</p>
                <p className="mt-1 text-xs text-slate-200">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growing From Bengaluru */}
      <section className="bg-white py-16">
        <div className="site-container flex flex-col items-start justify-between gap-6 rounded-3xl border border-navy-900/10 bg-surface-bg p-7 sm:p-9 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
              <MapPin className="h-4 w-4 text-gold-600" aria-hidden="true" />
              Growing From Bengaluru
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-700 sm:text-base">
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

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ClipboardCheck, MapPin, Pause, Play, Phone, ShieldAlert, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { COMPANY, SERVICES, QRT_STEPS, type ServiceItem } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { CTASection } from '../components/sections/CTASection';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { PrimaryButton, SecondaryButton } from '../components/ui/Buttons';
import { QRTProtocolOrb } from '../components/home/QRTProtocolOrb';
import { ARCHITECTURAL_EASE } from '../components/ui/MotionPrimitives';

const SERVICE_CONTACT_LABEL: Record<string, string> = {
  security: 'Security Services',
  facility: 'Housekeeping Services',
  apartment: 'Apartment & Facility Management',
  technical: 'Technical & Engineering Services',
  qrt: 'Quick Response Team (QRT)',
  amenities: 'Amenities & Outdoor Services',
};

export function ServiceDetailPage({ service }: { service: ServiceItem }) {
  const prefersReduced = useReducedMotion();
  const otherServices = SERVICES.filter((s) => s.id !== service.id);
  const contactService = SERVICE_CONTACT_LABEL[service.id] ?? '';

  // Animated QRT orb state (used on QRT page)
  const [qrtActive, setQrtActive] = useState(0);
  const [qrtPlaying, setQrtPlaying] = useState(true);

  useEffect(() => {
    if (service.id !== 'qrt' || !qrtPlaying || prefersReduced) return;
    const timer = window.setInterval(() => {
      setQrtActive((prev) => (prev + 1) % QRT_STEPS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [service.id, qrtPlaying, prefersReduced]);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    provider: {
      '@type': 'LocalBusiness',
      name: 'GSS Security and Facility Management Services',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    },
    areaServed: 'Bengaluru, Karnataka',
  };

  return (
    <>
      <SeoHead
        title={`${service.title} | GSS Bengaluru`}
        description={service.summary}
        canonicalPath={service.path}
        ogImage={service.image}
        jsonLd={serviceSchema}
      />

      <PageBanner
        eyebrow={`${service.number} • GSS Services`}
        title={service.title}
        description={service.tagline}
        breadcrumbs={[{ label: 'Services', to: '/services' }, { label: service.shortTitle }]}
        image={service.image}
        imageAlt={service.imageAlt}
      />

      {/* Quick Service Switcher Bar */}
      <nav aria-label="Switch service" className="border-b border-navy-900/10 bg-white py-3.5">
        <div className="site-container flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SERVICES.map((srv) => {
            const active = srv.id === service.id;
            return (
              <Link
                key={srv.id}
                to={srv.path}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'border-navy-900 bg-navy-900 text-gold-400'
                    : 'border-navy-900/15 bg-surface-bg text-ink-700 hover:border-brand-blue'
                }`}
              >
                <ServiceIcon name={srv.iconName} className="h-3.5 w-3.5" />
                <span>{srv.shortTitle}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Overview Split */}
      <section className="bg-white py-16 lg:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
              <ServiceIcon name={service.iconName} className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              Tailored around your site requirements.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-500">{service.description}</p>

            <ul className="mt-6 space-y-3">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-navy-900 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton to={`/contact?service=${encodeURIComponent(contactService)}`}>
                Request Site Assessment
              </PrimaryButton>
              <SecondaryButton to="/services">All Services</SecondaryButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-navy-900/10 bg-[#071D39] p-7 text-white shadow-xl sm:p-9">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-400">
                    Deployment Snapshot
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-white">
                    {service.shortTitle}
                  </p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-500/15 font-display text-lg font-bold text-gold-400 ring-1 ring-gold-500/35">
                  {service.number}
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-white">Site-Specific Planning</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      Manpower, schedules, checklists and escalation lines are finalised after a
                      walkthrough and written scope of work.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-white">Oversight &amp; Accountability</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      Structured registers, shift handovers, supervisory inspections and periodic
                      client reviews keep service delivery transparent.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-white">Bengaluru Headquarters</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      Coordinated from K R Puram, Bengaluru for Karnataka requirements and planned
                      regional growth.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {COMPANY.phoneDisplay}</span>
                </a>
                <Link
                  to="/quality-compliance"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/20 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-gold-400 hover:text-gold-400 sm:text-sm"
                >
                  <span>Quality &amp; Compliance</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apartment Management Highlight Strip */}
      {service.id === 'apartment' && (
        <section className="bg-[#041226] py-14 text-white">
          <div className="site-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                One Point of Coordination
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Built for RWAs, Associations, Property Managers &amp; Developers
              </h2>
              <p className="mt-2 text-sm text-slate-200 sm:text-base">
                Residents and committees get a defined channel for service requests, escalation,
                planned maintenance communication, and monthly performance reviews.
              </p>
            </div>
            <Link
              to="/contact?service=Apartment%20%26%20Facility%20Management"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 hover:bg-gold-400"
            >
              <span>Request RWA Proposal</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      {/* Animated QRT Protocol Orb & 6-Stage Escalation (only on QRT page) */}
      {service.id === 'qrt' && (
        <section className="bg-[#041226] py-16 text-white lg:py-20">
          <div className="site-container">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                  Interactive 6-Stage Flow
                </p>
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                  Coordinated Incident Escalation
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  Click any orbiting icon or stage card below to explore how GSS structures QRT
                  communication, site attendance under agreed terms, escalation, and reporting.
                </p>
                <button
                  type="button"
                  onClick={() => setQrtPlaying((p) => !p)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-gold-500/45 bg-white/5 px-4 py-1.5 text-xs font-bold text-gold-400 hover:bg-white/10"
                >
                  {qrtPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{qrtPlaying ? 'Pause Cycle' : 'Play Cycle'}</span>
                </button>
              </div>
              <div className="lg:col-span-5">
                <QRTProtocolOrb
                  activeIndex={qrtActive}
                  onSelect={(idx) => {
                    setQrtActive(idx);
                    setQrtPlaying(false);
                  }}
                />
              </div>
            </div>

            <div className="mt-10">
              <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                <motion.div
                  animate={{ width: `${((qrtActive + 1) / QRT_STEPS.length) * 100}%` }}
                  transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                  className="h-full rounded-full bg-gold-500"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
                {QRT_STEPS.map((s, idx) => {
                  const active = idx === qrtActive;
                  return (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => {
                        setQrtActive(idx);
                        setQrtPlaying(false);
                      }}
                      className={`rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'border-gold-400 bg-[#0D2E5E]'
                          : 'border-gold-500/45 bg-[#092042] hover:border-gold-400'
                      }`}
                    >
                      <p className="text-xs font-bold text-gold-400">{s.step}</p>
                      <p className="mt-1 font-display text-sm font-bold text-white">{s.label}</p>
                      <p className="mt-1 text-xs leading-snug text-slate-200">{s.detail}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Detailed Scope Sections */}
      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container space-y-8">
          <div
            className={`grid gap-6 ${
              service.detailedSections.length === 1 ? 'max-w-4xl' : 'lg:grid-cols-2'
            }`}
          >
            {service.detailedSections.map((sec) => (
              <div
                key={sec.heading}
                className="rounded-3xl border border-navy-900/10 bg-white p-7 shadow-sm sm:p-8"
              >
                <h2 className="font-display text-xl font-bold text-navy-900 sm:text-2xl">
                  {sec.heading}
                </h2>
                <div className="mt-2 h-[2px] w-10 bg-gold-500" aria-hidden="true" />
                <ul className="mt-5 space-y-3.5">
                  {sec.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-blue" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {service.note && (
            <div className="flex items-start gap-3.5 rounded-2xl border border-brand-blue/25 bg-brand-blue-soft p-5 text-sm leading-relaxed text-navy-900">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <p>
                <strong>Important scope note:</strong> {service.note}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="bg-white py-16 lg:py-20">
        <div className="site-container">
          <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
            Explore Other GSS Services
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={other.path}
                className="group flex flex-col justify-between rounded-2xl border border-navy-900/10 bg-surface-bg p-6 transition-all hover:-translate-y-0.5 hover:border-brand-blue hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 group-hover:bg-brand-blue group-hover:text-white">
                    <ServiceIcon name={other.iconName} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                    {other.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{other.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue">
                  Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

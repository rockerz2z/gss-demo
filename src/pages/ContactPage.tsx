import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Globe,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { COMPANY, FAQS } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { PageNavigator } from '../components/ui/PageNavigator';
import { ContactForm } from '../components/sections/ContactForm';
import { RevealText } from '../components/ui/MotionPrimitives';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') ?? undefined;
  const preselectedProperty = searchParams.get('property') ?? undefined;

  return (
    <>
      <SeoHead
        title="Contact GSS | Request a Site Assessment"
        description="Contact GSS Security and Facility Management Services in K R Puram, Bengaluru for a site assessment and customised security or facility management proposal."
        canonicalPath="/contact"
      />

      {/* UNIQUE SPLIT STUDIO LAYOUT — Contact Form ABOVE the fold immediately! */}
      <section className="bg-surface-bg pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-24">
        <div className="site-container">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} tone="light" currentPath="/contact" />

          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Dark Direct Contact Studio Panel */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#041226] p-7 text-white shadow-xl sm:p-9 lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                  Start a Conversation
                </p>
                <h1 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-white sm:text-4xl">
                  <RevealText immediate>Request a site walkthrough in Bengaluru.</RevealText>
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Share your property type, required services, and any Indian district, locality or
                  6-digit PIN code. Our team prepares a customised scope and commercial proposal
                  after reviewing your site.
                </p>

                <div className="mt-7 space-y-3.5 text-sm">
                  <a
                    href={COMPANY.phoneHref}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-[#092042] p-4 transition-colors hover:border-gold-400"
                  >
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Direct Phone
                      </p>
                      <p className="mt-0.5 font-bold text-white">{COMPANY.phoneDisplay}</p>
                    </div>
                  </a>

                  <a
                    href={COMPANY.emailHref}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-[#092042] p-4 transition-colors hover:border-gold-400"
                  >
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Email Enquiries
                      </p>
                      <p className="mt-0.5 break-all font-bold text-white">{COMPANY.email}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-[#092042] p-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Head Office
                      </p>
                      <p className="mt-1 leading-relaxed text-slate-100">
                        {COMPANY.addressLine1}
                        <br />
                        {COMPANY.addressLine2}
                        <br />
                        {COMPANY.addressLine3}
                      </p>
                      <a
                        href={COMPANY.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-gold-400 hover:underline"
                      >
                        Google Maps Directions
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5 text-xs text-slate-300">
                <a
                  href={COMPANY.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-gold-400 hover:underline"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  gsssecurityindia.com
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                  Bengaluru HQ
                </span>
              </div>
            </div>

            {/* Live Form Directly Above the Fold */}
            <div className="lg:col-span-7">
              <ContactForm
                preselectedService={preselectedService}
                preselectedProperty={preselectedProperty}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Walkthrough Visual Strip + Quick Answers */}
      <section className="border-t border-navy-900/10 bg-white py-16">
        <div className="site-container space-y-12">
          <div className="grid items-center gap-8 rounded-3xl border border-navy-900/10 bg-surface-bg p-6 sm:p-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl bg-navy-900 lg:col-span-5">
              <img
                src="/assets/services/core-security.webp"
                alt="Uniformed GSS corporate security guard at a modern Bengaluru office lobby"
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                What Happens Next
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Three clear steps after you send your enquiry.
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  { n: '01', t: 'Requirement Call', d: 'Confirm property type, shift needs and priorities.' },
                  { n: '02', t: 'Site Walkthrough', d: 'Assess gates, common areas, assets and risks.' },
                  { n: '03', t: 'Custom Proposal', d: 'Share scope, staffing plan and transparent pricing.' },
                ].map((s) => (
                  <div key={s.n} className="rounded-2xl border border-navy-900/10 bg-white p-4">
                    <span className="font-mono text-xs font-bold text-gold-600">{s.n}</span>
                    <h3 className="mt-1 font-display text-sm font-bold text-navy-900">{s.t}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-500">{s.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  Before You Reach Out
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                  Quick enquiry answers.
                </h2>
              </div>
              <Link
                to="/faq"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-navy-900"
              >
                <span>Open Full FAQ</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {FAQS.slice(7, 10).map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-navy-900/10 bg-surface-bg p-6"
                >
                  <h3 className="font-display text-base font-bold text-navy-900">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PageNavigator
        prev={{ label: 'FAQ', to: '/faq' }}
        center={{ label: 'All 6 Services', to: '/services' }}
        next={{ label: 'Why GSS', to: '/why-gss' }}
      />
    </>
  );
}

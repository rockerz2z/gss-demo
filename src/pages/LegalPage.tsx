import { Link } from 'react-router-dom';
import { ArrowUp, Mail, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { PageNavigator } from '../components/ui/PageNavigator';

const PRIVACY_SECTIONS = [
  {
    id: 'overview',
    title: '1. Scope & Commitment',
    body: [
      `This Privacy Policy explains how ${COMPANY.name} ("GSS", "we", "our") handles information shared when you browse ${COMPANY.website} or contact us regarding security and facility management services.`,
      'We respect the privacy of apartment associations, businesses, institutions, vendors, and website visitors. We do not sell, rent, or trade contact details to third parties.',
    ],
  },
  {
    id: 'collection',
    title: '2. Information You Voluntarily Provide',
    body: [
      'When you use the Request a Site Assessment form, you may enter your name, organisation/RWA name, email address, phone number, property type, required services, site location, and project message.',
      'When you submit the Request a Site Assessment form, your name, organisation/RWA name, email address, phone number, property type, required services, site location, and project message are transmitted securely over TLS to our official email inbox via encrypted SMTP. We do not maintain a third-party marketing database of website form submissions.',
    ],
  },
  {
    id: 'usage',
    title: '3. How We Use Information',
    body: [
      'Contact details sent voluntarily via email or phone are used strictly to respond to your enquiry, schedule site assessments, prepare customised commercial proposals, and coordinate service discussions.',
      'We retain business correspondence only as long as reasonably required for enquiry follow-up, contractual records, or applicable legal obligations.',
    ],
  },
  {
    id: 'cookies',
    title: '4. Cookies & Third-Party Links',
    body: [
      'This website does not run advertising trackers or sell browsing profiles. External links (such as Google Maps directions) are governed by the privacy policies of those respective third-party platforms.',
    ],
  },
  {
    id: 'rights',
    title: '5. Security & Your Choices',
    body: [
      'Please avoid emailing sensitive personal identification documents (such as Aadhaar/PAN numbers, banking credentials, or private passwords) through initial website enquiries.',
      `To request correction or deletion of correspondence you have emailed to us, contact ${COMPANY.email} directly.`,
    ],
  },
  {
    id: 'contact',
    title: '6. Policy Updates & Contact',
    body: [
      'We may update this Privacy Policy periodically as our website features or applicable laws evolve. Any updates will be published directly on this page with the revised effective date.',
    ],
  },
];

const TERMS_SECTIONS = [
  {
    id: 'overview',
    title: '1. Informational Overview',
    body: [
      `Welcome to the official website of ${COMPANY.name} (${COMPANY.website}). All content on this site is provided strictly for general informational purposes to introduce our security and facility management capabilities.`,
      'Nothing on this website constitutes a binding commercial offer, guaranteed manpower availability, fixed quotation, or representation of unverified statutory licences or awards.',
    ],
  },
  {
    id: 'agreements',
    title: '2. Site-Specific Proposals & Agreements',
    body: [
      COMPANY.transparencyDisclaimer,
      'Service scope, shift patterns, staffing strength, equipment, consumables, pricing, liability limits, and statutory obligations take effect only under a signed client-specific service agreement.',
    ],
  },
  {
    id: 'security-qrt',
    title: '3. Security & Quick Response Team (QRT) Clarification',
    body: [
      'Private security personnel operate within assigned post orders, client instructions, and applicable law. Armed guarding is considered only where legally permitted with required licences, authorisations, and trained personnel.',
      'QRT support is a coordination and response-assistance service for eligible sites. It is not a substitute for police, firefighting, ambulance, or other statutory emergency services, and no guaranteed response time is implied outside an executed agreement.',
    ],
  },
  {
    id: 'technical',
    title: '4. Technical, STP & Regulated Works',
    body: [
      'Electrical, plumbing, STP monitoring, pump/motor care, swimming pool chemical handling, and pest-control services are executed or coordinated solely through suitably competent, qualified, or appropriately licensed personnel subject to relevant permits and safety procedures.',
    ],
  },
  {
    id: 'ip',
    title: '5. Intellectual Property & Accuracy',
    body: [
      'The GSS name, official logo, written content, and site design remain the property of GSS Security and Facility Management Services. You may view and reference this website for evaluating our services; unauthorised reuse, logo modification, or misrepresentation is prohibited.',
    ],
  },
  {
    id: 'jurisdiction',
    title: '6. Governing Law & Jurisdiction',
    body: [
      'These Terms & Conditions and any website-related disputes are governed by the laws of India, with Bengaluru, Karnataka as the primary place of business.',
    ],
  },
];

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const path = isPrivacy ? '/privacy-policy' : '/terms-and-conditions';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <>
      <SeoHead
        title={`${title} | GSS Security & Facility Management Services`}
        description={`${title} governing the use of ${COMPANY.name} (${COMPANY.website}).`}
        canonicalPath={path}
      />

      {/* UNIQUE MINIMAL WHITE LEGAL MASTHEAD WITH DOCUMENT SWITCHER TABS */}
      <section className="border-b border-navy-900/15 bg-white pt-28 pb-10 sm:pt-32 lg:pt-36">
        <div className="site-container">
          <Breadcrumbs
            items={[{ label: 'Legal' }, { label: title }]}
            tone="light"
            currentPath={path}
          />

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-brand-blue">
                Legal Center &bull; Effective December 2026
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-5xl">
                {title}
              </h1>
            </div>

            {/* Instant Legal Doc Switcher */}
            <div className="inline-flex rounded-full border border-navy-900/15 bg-surface-bg p-1">
              <Link
                to="/privacy-policy"
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  isPrivacy ? 'bg-navy-900 text-gold-400' : 'text-ink-700 hover:text-navy-900'
                }`}
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-and-conditions"
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  !isPrivacy ? 'bg-navy-900 text-gold-400' : 'text-ink-700 hover:text-navy-900'
                }`}
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-bg py-14 lg:py-20">
        <div className="site-container grid items-start gap-8 lg:grid-cols-12">
          <aside className="space-y-5 lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-2xl border border-navy-900/10 bg-white p-6">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                On This Page
              </p>
              <nav aria-label="Document sections" className="space-y-1">
                {sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition-colors hover:bg-brand-blue-soft hover:text-navy-900"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#071D39] text-white">
              <img
                src="/assets/services/core-apartment.webp"
                alt="GSS Security and Facility Management Services Bengaluru office coverage"
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-top"
              />
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-400">
                  Legal Contact
                </p>
                <p className="mt-2 text-sm text-slate-200">{COMPANY.fullAddress}</p>
                <div className="mt-4 space-y-2.5 text-sm">
                  <a
                    href={COMPANY.phoneHref}
                    className="flex items-center gap-2 font-bold text-white hover:text-gold-400"
                  >
                    <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    {COMPANY.phoneDisplay}
                  </a>
                  <a
                    href={COMPANY.emailHref}
                    className="flex items-center gap-2 break-all text-slate-200 hover:text-gold-400"
                  >
                    <Mail className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </div>
          </aside>

          <article className="space-y-8 rounded-2xl border border-navy-900/10 bg-white p-7 sm:p-10 lg:col-span-8">
            {sections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-28 border-b border-slate-100 pb-7 last:border-b-0 last:pb-0"
              >
                <h2 className="font-display text-xl font-bold text-navy-900 sm:text-2xl">
                  {sec.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                  {sec.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </section>
            ))}

            <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-brand-blue/25 bg-brand-blue-soft p-5 text-xs leading-relaxed text-navy-900 sm:flex-row sm:items-center sm:text-sm">
              <p>
                <strong>Last updated:</strong> December 2026 &bull; Official entity:{' '}
                <strong>{COMPANY.name}</strong>, K R Puram, Bengaluru, Karnataka – 560036.
              </p>
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
                }}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-navy-900 px-4 py-1.5 text-xs font-bold text-gold-400 hover:bg-brand-blue hover:text-white"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to top</span>
              </button>
            </div>
          </article>
        </div>
      </section>

      <PageNavigator
        prev={{ label: 'Quality & Compliance', to: '/quality-compliance' }}
        center={{ label: 'Contact Us', to: '/contact' }}
        next={{
          label: isPrivacy ? 'Terms & Conditions' : 'Privacy Policy',
          to: isPrivacy ? '/terms-and-conditions' : '/privacy-policy',
          caption: 'Related Document',
        }}
      />
    </>
  );
}

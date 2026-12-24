import { COMPANY } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const path = isPrivacy ? '/privacy-policy' : '/terms-and-conditions';

  return (
    <>
      <SeoHead
        title={title}
        description={`${title} for ${COMPANY.name} (${COMPANY.website}).`}
        canonicalPath={path}
      />

      <PageBanner
        eyebrow="Legal Information"
        title={title}
        description={`Information governing the use of the official ${COMPANY.name} website.`}
        breadcrumbs={[{ label: title }]}
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="site-container max-w-4xl space-y-6 text-sm leading-relaxed text-ink-700 sm:text-base">
          {isPrivacy ? (
            <>
              <h2 className="font-display text-2xl font-bold text-navy-900">
                1. Information You Share
              </h2>
              <p>
                This website is an informational corporate website for {COMPANY.name}. When you
                use the Request a Site Assessment form, your details are compiled locally in
                your browser to open a draft email addressed to{' '}
                <a href={COMPANY.emailHref} className="font-semibold text-brand-blue underline">
                  {COMPANY.email}
                </a>
                . This website does not store form submissions on a separate server database.
              </p>

              <h2 className="font-display text-2xl font-bold text-navy-900">
                2. Direct Communication
              </h2>
              <p>
                Information shared voluntarily via email or phone is used solely to respond to
                your enquiry, coordinate site assessments and prepare requested service
                proposals.
              </p>

              <h2 className="font-display text-2xl font-bold text-navy-900">
                3. Contact Details
              </h2>
              <p>
                {COMPANY.name}
                <br />
                {COMPANY.fullAddress}
                <br />
                Phone: {COMPANY.phoneDisplay} | Email: {COMPANY.email}
              </p>
            </>
          ) : (
            <>
              <h2 className="font-display text-2xl font-bold text-navy-900">
                1. Informational Overview
              </h2>
              <p>
                The content on this website provides a general overview of the security and
                facility management services offered by {COMPANY.name}. It does not constitute
                a binding commercial offer, contract or guarantee of service availability at
                any specific location.
              </p>

              <h2 className="font-display text-2xl font-bold text-navy-900">
                2. Site-Specific Scope &amp; Agreements
              </h2>
              <p>{COMPANY.transparencyDisclaimer}</p>

              <h2 className="font-display text-2xl font-bold text-navy-900">
                3. Emergency Services Clarification
              </h2>
              <p>
                Private security personnel and Quick Response Team (QRT) arrangements operate
                within agreed duties and applicable law. They are not a substitute for police,
                fire, ambulance or other statutory emergency services.
              </p>

              <h2 className="font-display text-2xl font-bold text-navy-900">
                4. Technical Works
              </h2>
              <p>
                Technical, electrical, plumbing, STP and water-treatment tasks are undertaken
                by suitably competent personnel subject to qualifications, permits, safety
                procedures and specialist approvals.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}

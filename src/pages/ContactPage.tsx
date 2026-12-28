import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight, Globe, Clock } from 'lucide-react';
import { COMPANY } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { ContactForm } from '../components/sections/ContactForm';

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

      <PageBanner
        eyebrow="Contact Us"
        title="Let's discuss your property and service needs."
        description="Reach our Bengaluru office to arrange a site assessment, operational discussion and tailored commercial proposal."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container grid items-stretch gap-8 lg:grid-cols-12">
          {/* Contact Sidebar */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl bg-[#071D39] p-7 text-white shadow-xl sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-400">
                Direct Contact
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                {COMPANY.name}
              </h2>
              <p className="mt-1 text-xs font-semibold text-gold-400">
                {COMPANY.primaryTagline}
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/5 p-4 transition-colors hover:border-gold-500/60"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Phone
                    </p>
                    <p className="mt-0.5 font-bold text-white">{COMPANY.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={COMPANY.emailHref}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/5 p-4 transition-colors hover:border-gold-500/60"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <p className="mt-0.5 break-all font-bold text-white">{COMPANY.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/5 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Office Address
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
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-gold-400 hover:underline"
                    >
                      Get Directions on Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <a
                  href={COMPANY.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/5 p-4 transition-colors hover:border-gold-500/60"
                >
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Official Website
                    </p>
                    <p className="mt-0.5 font-semibold text-white">www.gsssecurityindia.com</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Balanced Campus Photo Card */}
            <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-sm">
              <img
                src="/assets/industries/it-park-campus.webp"
                alt="Modern Bengaluru commercial business park serviced from K R Puram"
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    Service Reach &amp; Site Visits
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {COMPANY.serviceReachCopy}
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-bold text-navy-900">
                  {COMPANY.secondaryTagline}
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm
              preselectedService={preselectedService}
              preselectedProperty={preselectedProperty}
            />
          </div>
        </div>
      </section>
    </>
  );
}

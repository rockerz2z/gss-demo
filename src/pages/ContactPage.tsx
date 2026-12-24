import { Phone, Mail, MapPin, ArrowUpRight, Globe } from 'lucide-react';
import { COMPANY } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageBanner } from '../components/sections/PageBanner';
import { ContactForm } from '../components/sections/ContactForm';
import { SectionReveal } from '../components/ui/MotionPrimitives';

export function ContactPage() {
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

      <section className="bg-surface-bg py-20 lg:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-12">
          {/* Contact Details Sidebar */}
          <SectionReveal className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-navy-900 p-7 text-white sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-400">
                Direct Contact
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-white">
                {COMPANY.name}
              </h2>
              <p className="mt-1.5 text-xs font-semibold text-gold-400">
                {COMPANY.primaryTagline}
              </p>

              <div className="mt-7 space-y-5 text-sm">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition-colors hover:border-gold-400/50 hover:bg-white/[0.08]"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Phone
                    </p>
                    <p className="mt-0.5 font-bold text-white">{COMPANY.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={COMPANY.emailHref}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition-colors hover:border-gold-400/50 hover:bg-white/[0.08]"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Email
                    </p>
                    <p className="mt-0.5 break-all font-bold text-white">{COMPANY.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Office Address
                    </p>
                    <p className="mt-1 leading-relaxed text-white/90">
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
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-gold-400 hover:text-gold-300"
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
                  className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition-colors hover:border-gold-400/50 hover:bg-white/[0.08]"
                >
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Official Website
                    </p>
                    <p className="mt-0.5 font-semibold text-white">www.gsssecurityindia.com</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-line-200 bg-white">
              <img
                src="/assets/industries/it-park-campus.webp"
                alt="Modern Bengaluru commercial campus"
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                  Service Reach
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {COMPANY.serviceReachCopy}
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Form */}
          <SectionReveal delay={0.08} className="lg:col-span-7">
            <ContactForm />
          </SectionReveal>
        </div>
      </section>
    </>
  );
}

import { Phone, Mail, MapPin, ArrowUpRight, Globe, ShieldCheck } from 'lucide-react';
import { COMPANY, SERVICES } from '../../data/gssData';

const SERVICE_SECTION_MAP: Record<string, string> = {
  security: '#services',
  facility: '#solutions',
  apartment: '#apartment-management',
  technical: '#solutions',
  qrt: '#qrt',
  amenities: '#solutions',
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#041226] text-white">
      {/* Crisp gold accent hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-gold-500" />

      <div className="site-container pt-14 pb-10">
        {/* Top Brand Statement Strip */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div className="flex items-center gap-4">
            <a
              href="#home"
              aria-label={`${COMPANY.name} Home`}
              className="inline-flex rounded-xl bg-white px-3.5 py-2 shadow-lg"
            >
              <img
                src="/assets/brand/gss-logo-header.webp"
                alt="Official GSS Security and Facility Management Services Logo"
                width={380}
                height={151}
                loading="lazy"
                className="h-11 w-auto object-contain sm:h-12"
              />
            </a>
            <div className="hidden sm:block">
              <p className="font-display text-sm font-bold tracking-[0.14em] text-gold-400">
                {COMPANY.secondaryTagline}
              </p>
              <p className="text-xs text-slate-300">{COMPANY.primaryTagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/35 bg-white/5 px-3.5 py-1.5 font-semibold text-gold-400">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Bengaluru HQ
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-slate-200">
              Karnataka
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-slate-300">
              South India Growth
            </span>
          </div>
        </div>

        {/* Main 4-Column Corporate Footer Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 py-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <p className="font-display text-lg font-bold text-white">{COMPANY.name}</p>
            <p className="text-sm leading-relaxed text-slate-300">
              Delivering integrated manned guarding, Quick Response Team support, apartment &amp;
              gated community management, housekeeping, and technical facility maintenance under
              one coordinated management structure.
            </p>
            <a
              href={COMPANY.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-400 hover:text-gold-300"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>www.gsssecurityindia.com</span>
            </a>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mb-4 font-display text-xs font-bold uppercase tracking-[0.16em] text-gold-400">
              Sections
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#services" className="hover:text-white">Our Services</a></li>
              <li><a href="#why-gss" className="hover:text-white">Why Choose GSS</a></li>
              <li><a href="#qrt" className="hover:text-white">QRT Protocol</a></li>
              <li><a href="#industries" className="hover:text-white">Industries</a></li>
              <li><a href="#compliance" className="hover:text-white">Compliance</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-4 font-display text-xs font-bold uppercase tracking-[0.16em] text-gold-400">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <a href={SERVICE_SECTION_MAP[srv.id] ?? '#services'} className="hover:text-white">
                    {srv.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3.5 text-sm text-slate-300 lg:col-span-3">
            <h2 className="mb-4 font-display text-xs font-bold uppercase tracking-[0.16em] text-gold-400">
              Bengaluru Office
            </h2>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <div>
                <p className="leading-relaxed">{COMPANY.fullAddress}</p>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-gold-400 hover:text-gold-300"
                >
                  <span>Google Maps Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
            <a
              href={COMPANY.phoneHref}
              className="flex items-center gap-2.5 font-bold text-white hover:text-gold-400"
            >
              <Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY.emailHref}
              className="flex items-center gap-2.5 break-all hover:text-gold-400"
            >
              <Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <span>{COMPANY.email}</span>
            </a>
          </div>
        </div>

        <p className="pt-6 text-xs leading-relaxed text-slate-400">
          {COMPANY.transparencyDisclaimer}
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {year} {COMPANY.name}. All rights reserved.</p>
          <a href="#home" className="font-semibold text-gold-400 hover:text-gold-300">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}

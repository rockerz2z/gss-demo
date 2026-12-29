import { useEffect, useState, useRef } from 'react';
import { ChevronDown, Menu, X, Phone, ArrowRight } from 'lucide-react';
import { COMPANY, SERVICES } from '../../data/gssData';
import { ServiceIcon } from '../ui/ServiceIcon';

const SERVICE_SECTION_MAP: Record<string, string> = {
  security: '#services',
  facility: '#solutions',
  apartment: '#apartment-management',
  technical: '#solutions',
  qrt: '#qrt',
  amenities: '#solutions',
};

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services', hasDropdown: true },
  { label: 'Why GSS', href: '#why-gss' },
  { label: 'Industries', href: '#industries' },
  { label: 'Compliance', href: '#compliance' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const jumpTo = (href: string) => {
    setMegaOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-gold-500 focus:px-4 focus:py-2 focus:font-bold focus:text-navy-950"
      >
        Skip to main content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#041226]/95 shadow-lg shadow-[#041226]/30 backdrop-blur-lg">
        <div className="site-container flex h-[72px] items-center justify-between gap-3 sm:h-[82px]">
          {/* Official GSS Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              jumpTo('#home');
            }}
            aria-label={`${COMPANY.name} Home`}
            className="flex shrink-0 items-center rounded-xl bg-white/95 px-2.5 py-1.5 shadow-sm ring-1 ring-white/25 transition-opacity hover:opacity-95"
          >
            <img
              src="/assets/brand/gss-logo-header.webp"
              alt="Official GSS Security and Facility Management Services Logo"
              width={380}
              height={151}
              className="h-9 w-auto object-contain sm:h-11"
            />
          </a>

          {/* Desktop Navigation — Single-Page Smooth Section Links */}
          <nav aria-label="Main Navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    ref={megaRef}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      onClick={() => setMegaOpen((prev) => !prev)}
                      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/5 ${
                        megaOpen ? 'text-gold-400' : 'text-slate-200 hover:text-gold-400'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${megaOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    {megaOpen && (
                      <div className="absolute left-1/2 top-full w-[660px] -translate-x-1/2 pt-3">
                        <div className="rounded-2xl border border-navy-900/10 bg-white p-4 shadow-2xl">
                          <div className="mb-3 flex items-center justify-between border-b border-slate-100 px-2 pb-2.5">
                            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                              GSS Integrated Services
                            </span>
                            <a
                              href="#services"
                              onClick={(e) => {
                                e.preventDefault();
                                jumpTo('#services');
                              }}
                              className="inline-flex items-center gap-1 text-xs font-bold text-navy-900 hover:text-brand-blue"
                            >
                              <span>Jump to Services</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {SERVICES.map((srv) => {
                              const target = SERVICE_SECTION_MAP[srv.id] ?? '#services';
                              return (
                                <a
                                  key={srv.id}
                                  href={target}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    jumpTo(target);
                                  }}
                                  className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand-blue-soft"
                                >
                                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                                    <ServiceIcon name={srv.iconName} className="h-5 w-5" />
                                  </span>
                                  <span>
                                    <span className="block font-display text-sm font-bold text-navy-900">
                                      {srv.shortTitle}
                                    </span>
                                    <span className="block text-xs text-ink-500">
                                      {srv.tagline}
                                    </span>
                                  </span>
                                </a>
                              );
                            })}
                          </div>
                          <div className="mt-3 flex items-center justify-between rounded-xl bg-[#071D39] px-4 py-2.5 text-xs text-white">
                            <span className="font-medium text-slate-200">
                              Need a tailored staffing &amp; site assessment plan?
                            </span>
                            <a
                              href="#contact"
                              onClick={(e) => {
                                e.preventDefault();
                                jumpTo('#contact');
                              }}
                              className="shrink-0 font-bold text-gold-400 hover:underline"
                            >
                              Request Quote &rarr;
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(item.href);
                  }}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 hover:text-gold-400"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={COMPANY.phoneHref}
              className="hidden items-center gap-2 text-sm font-semibold text-slate-100 transition-colors hover:text-gold-400 xl:inline-flex"
            >
              <Phone className="h-4 w-4 text-gold-500" aria-hidden="true" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                jumpTo('#contact');
              }}
              className="hidden min-h-[44px] items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 shadow-md transition-colors hover:bg-gold-400 sm:inline-flex"
            >
              <span>Get Free Assessment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-white/15 lg:hidden"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="max-h-[calc(100svh-72px)] space-y-1 overflow-y-auto border-t border-white/10 bg-[#071D39] px-5 pt-4 pb-8 shadow-2xl lg:hidden"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                jumpTo('#home');
              }}
              className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-bold text-slate-100 hover:bg-white/10"
            >
              Home
            </a>
            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex min-h-[48px] w-full items-center justify-between rounded-xl px-4 text-base font-bold text-slate-100 hover:bg-white/10"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-5 w-5 text-gold-400 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="space-y-1 pb-2 pl-4">
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      jumpTo('#services');
                    }}
                    className="flex min-h-[42px] items-center rounded-lg px-3 text-sm font-bold text-gold-400 hover:bg-white/10"
                  >
                    All Core Services
                  </a>
                  {SERVICES.map((srv) => {
                    const target = SERVICE_SECTION_MAP[srv.id] ?? '#services';
                    return (
                      <a
                        key={srv.id}
                        href={target}
                        onClick={(e) => {
                          e.preventDefault();
                          jumpTo(target);
                        }}
                        className="flex min-h-[42px] items-center gap-2.5 rounded-lg px-3 text-sm text-slate-200 hover:bg-white/10"
                      >
                        <ServiceIcon name={srv.iconName} className="h-4 w-4 text-gold-400" />
                        <span>{srv.shortTitle}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
            {[
              { label: 'Why Choose GSS', href: '#why-gss' },
              { label: 'Quick Response Team', href: '#qrt' },
              { label: 'Apartment Management', href: '#apartment-management' },
              { label: 'Industries We Serve', href: '#industries' },
              { label: 'Quality & Compliance', href: '#compliance' },
              { label: 'FAQ', href: '#faq' },
              { label: 'Contact Us', href: '#contact' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  jumpTo(link.href);
                }}
                className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-bold text-slate-100 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
            <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  jumpTo('#contact');
                }}
                className="flex min-h-[48px] items-center justify-center rounded-xl bg-gold-500 px-4 text-sm font-bold text-navy-950"
              >
                Request Site Assessment
              </a>
              <a
                href={COMPANY.phoneHref}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                Call {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

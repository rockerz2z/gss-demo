import { useEffect, useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone, ArrowRight } from 'lucide-react';
import { COMPANY, SERVICES } from '../../data/gssData';
import { ServiceIcon } from '../ui/ServiceIcon';
import { ActionButton } from '../ui/Buttons';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', hasDropdown: true },
  { label: 'Why GSS', to: '/why-gss' },
  { label: 'Industries', to: '/industries' },
  { label: 'Compliance', to: '/quality-compliance' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { pathname } = useLocation();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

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

  const isActive = (to: string) =>
    to === '/' ? pathname === '/' || pathname === '/index.html' : pathname.startsWith(to);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-gold-500 focus:px-4 focus:py-2 focus:font-bold focus:text-navy-950"
      >
        Skip to main content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#041226]/95 shadow-lg shadow-[#041226]/30 backdrop-blur-lg">
        <div className="site-container flex h-[72px] items-center justify-between gap-2 sm:h-[80px] sm:gap-3">
          {/* Official GSS Logo */}
          <Link
            to="/"
            aria-label={`${COMPANY.name} Home`}
            className="flex shrink-0 items-center rounded-xl bg-white/95 px-2 py-1 shadow-sm ring-1 ring-white/25 transition-opacity hover:opacity-95 sm:px-2.5 sm:py-1.5"
          >
            <img
              src="/assets/brand/gss-logo-header.webp"
              alt="Official GSS Security and Facility Management Services Logo"
              width={380}
              height={151}
              className="h-8 w-auto object-contain sm:h-11"
            />
          </Link>

          {/* Desktop Navigation — Direct Route Links */}
          <nav aria-label="Main Navigation" className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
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
                      className={`inline-flex h-11 items-center gap-1 whitespace-nowrap rounded-xl px-2.5 text-sm font-semibold leading-none transition-colors hover:bg-white/5 xl:px-3 ${
                        active || megaOpen ? 'text-gold-400' : 'text-slate-200 hover:text-gold-400'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform ${megaOpen ? 'rotate-180' : ''}`}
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
                            <ActionButton to="/services" variant="outline" size="sm">
                              View All 6 Services
                            </ActionButton>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {SERVICES.map((srv) => (
                              <Link
                                key={srv.id}
                                to={srv.path}
                                className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand-blue-soft"
                              >
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                                  <ServiceIcon name={srv.iconName} className="h-5 w-5" />
                                </span>
                                <span>
                                  <span className="block font-display text-sm font-bold text-navy-900">
                                    {srv.shortTitle}
                                  </span>
                                  <span className="block text-xs text-ink-500">{srv.tagline}</span>
                                </span>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-3 flex items-center justify-between rounded-xl bg-[#071D39] px-4 py-2.5 text-xs text-white">
                            <span className="font-medium text-slate-200">
                              Questions about staffing, scope or compliance?
                            </span>
                            <ActionButton to="/faq" variant="gold" size="sm">
                              Read FAQ
                            </ActionButton>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`relative inline-flex h-11 items-center whitespace-nowrap rounded-xl px-2.5 text-sm font-semibold leading-none transition-colors hover:bg-white/5 xl:px-3 ${
                    active ? 'text-gold-400' : 'text-slate-200 hover:text-gold-400'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 bottom-1.5 h-[2px] rounded-full bg-gold-500 xl:inset-x-3"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href={COMPANY.phoneHref}
              className="hidden h-11 items-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-semibold leading-none text-slate-100 transition-colors hover:bg-white/5 hover:text-gold-400 xl:inline-flex"
            >
              <Phone className="h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <span aria-hidden="true" className="hidden h-5 w-px bg-white/15 xl:block" />
            <Link
              to="/contact"
              className="group inline-flex min-h-[38px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-gold-500 py-1 pl-3.5 pr-1 text-xs font-bold leading-none text-navy-950 shadow-sm transition-all duration-200 hover:bg-gold-400 active:scale-[0.98] sm:min-h-[44px] sm:gap-2.5 sm:py-1.5 sm:pl-5 sm:pr-1.5 sm:text-sm"
            >
              <span>Enquire Now</span>
              <span
                aria-hidden="true"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-950 text-gold-400 transition-transform duration-200 group-hover:bg-navy-900 sm:h-8 sm:w-8"
              >
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-white/15 sm:h-11 sm:w-11 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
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
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-bold text-slate-100 hover:bg-white/10"
            >
              Home
            </Link>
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
                  <Link
                    to="/services"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[42px] items-center rounded-lg px-3 text-sm font-bold text-gold-400 hover:bg-white/10"
                  >
                    All 6 Services Overview
                  </Link>
                  {SERVICES.map((srv) => (
                    <Link
                      key={srv.id}
                      to={srv.path}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[42px] items-center gap-2.5 rounded-lg px-3 text-sm text-slate-200 hover:bg-white/10"
                    >
                      <ServiceIcon name={srv.iconName} className="h-4 w-4 text-gold-400" />
                      <span>{srv.shortTitle}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/why-gss"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-bold text-slate-100 hover:bg-white/10"
            >
              Why Choose GSS
            </Link>
            <Link
              to="/industries"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-bold text-slate-100 hover:bg-white/10"
            >
              Industries We Serve
            </Link>
            <Link
              to="/quality-compliance"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-bold text-slate-100 hover:bg-white/10"
            >
              Quality &amp; Compliance
            </Link>
            <Link
              to="/faq"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-bold text-slate-100 hover:bg-white/10"
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-bold text-slate-100 hover:bg-white/10"
            >
              Contact Us
            </Link>
            <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="group flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gold-500 py-1.5 pl-5 pr-1.5 text-sm font-bold leading-none text-navy-950"
              >
                <span>Enquire Now</span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-950 text-gold-400"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <a
                href={COMPANY.phoneHref}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-sm font-bold text-white"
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

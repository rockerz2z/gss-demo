import { useEffect, useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone, ArrowRight } from 'lucide-react';
import { COMPANY, SERVICES } from '../../data/gssData';
import { ServiceIcon } from '../ui/ServiceIcon';

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/' || pathname === '/index.html';
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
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

  const sectionHref = (hash: string) => (isHome ? hash : `/${hash}`);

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
          <Link
            to="/"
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
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden items-center gap-1 lg:flex">
            <a
              href={sectionHref('#home')}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/5 hover:text-gold-400"
            >
              Home
            </a>
            <a
              href={sectionHref('#why-gss')}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 hover:text-gold-400"
            >
              About Us
            </a>

            {/* Services Dropdown (click, hover & keyboard accessible) */}
            <div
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
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 hover:text-gold-400"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${megaOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {megaOpen && (
                <div className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-3">
                  <div className="grid grid-cols-2 gap-2 rounded-2xl border border-navy-900/10 bg-white p-4 shadow-2xl">
                    {SERVICES.map((srv) => (
                      <Link
                        key={srv.id}
                        to={srv.path}
                        className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand-blue-soft"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue-soft text-navy-900">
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
                </div>
              )}
            </div>

            <a
              href={sectionHref('#industries')}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 hover:text-gold-400"
            >
              Industries
            </a>
            <a
              href={sectionHref('#compliance')}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 hover:text-gold-400"
            >
              Compliance
            </a>
            <a
              href={sectionHref('#contact')}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 hover:text-gold-400"
            >
              Contact
            </a>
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
              href={sectionHref('#contact')}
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
            className="max-h-[calc(100svh-72px)] space-y-1.5 overflow-y-auto border-t border-white/10 bg-[#071D39] px-5 pt-4 pb-8 shadow-2xl lg:hidden"
          >
            {[
              { label: 'Home', href: sectionHref('#home') },
              { label: 'Core Services', href: sectionHref('#services') },
              { label: 'Why Choose GSS', href: sectionHref('#why-gss') },
              { label: 'Quick Response Team (QRT)', href: sectionHref('#qrt') },
              { label: 'Apartment & Facility Care', href: sectionHref('#apartment-management') },
              { label: 'Industries We Serve', href: sectionHref('#industries') },
              { label: 'Quality & Compliance', href: sectionHref('#compliance') },
              { label: 'Contact Us', href: sectionHref('#contact') },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-bold text-slate-100 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
              <a
                href={sectionHref('#contact')}
                onClick={() => setMobileOpen(false)}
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

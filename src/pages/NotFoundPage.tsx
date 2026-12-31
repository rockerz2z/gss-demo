import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/ui/SeoHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { RevealText } from '../components/ui/MotionPrimitives';

const QUICK_DESTINATIONS = [
  { label: 'All 6 Services', to: '/services' },
  { label: 'Why Choose GSS', to: '/why-gss' },
  { label: 'Industries We Serve', to: '/industries' },
  { label: 'Quality & Compliance', to: '/quality-compliance' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact Us', to: '/contact' },
];

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) | GSS"
        description="The requested page could not be found on GSS Security and Facility Management Services."
        canonicalPath="/404"
        noIndex
      />
      <section className="relative overflow-hidden bg-[#041226] pt-28 pb-0 text-white sm:pt-32 lg:pt-36">
        {/* Subtle gold architectural grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(240,179,42,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,179,42,0.12) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="site-container relative z-10 grid items-end gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 pb-12 lg:col-span-7 lg:pb-20">
            <Breadcrumbs items={[{ label: '404 Not Found' }]} tone="dark" currentPath="/404" />
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/5 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Error 404 &bull; Outside Perimeter
            </span>

            <p className="font-display text-7xl font-bold leading-none text-gold-400 sm:text-8xl lg:text-9xl">
              <RevealText immediate>404</RevealText>
            </p>
            <h1 className="font-display text-3xl font-bold uppercase leading-tight text-white sm:text-5xl">
              <RevealText immediate delay={0.08}>PAGE NOT FOUND.</RevealText>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-lg">
              Looks like this page has moved beyond our perimeter.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
              <Link
                to="/"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold uppercase tracking-wide text-navy-950 transition-colors hover:bg-gold-400"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>BACK TO HOMEPAGE</span>
              </Link>
              <Link
                to="/services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#1E75C0]"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:border-gold-400 hover:text-gold-400"
              >
                <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                <span>CONTACT GSS</span>
              </Link>
            </div>
          </div>

          <div className="flex items-end justify-center lg:col-span-5 lg:justify-end">
            <img
              src="/assets/cutouts/gss-hero-officer.webp"
              alt="GSS security officer"
              width={598}
              height={900}
              className="h-[300px] w-auto select-none object-contain object-bottom sm:h-[380px] lg:h-[440px]"
            />
          </div>
        </div>
        <div aria-hidden="true" className="h-[2px] w-full bg-gold-500" />
      </section>

      <section className="bg-surface-bg py-14">
        <div className="site-container">
          <h2 className="font-display text-lg font-bold text-navy-900">Popular Destinations</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {QUICK_DESTINATIONS.map((dest) => (
              <Link
                key={dest.to}
                to={dest.to}
                className="flex min-h-[54px] items-center justify-between rounded-2xl border border-navy-900/10 bg-white px-5 py-3 text-sm font-bold text-navy-900 shadow-sm transition-colors hover:border-brand-blue hover:bg-brand-blue-soft"
              >
                <span>{dest.label}</span>
                <ArrowRight className="h-4 w-4 text-brand-blue" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

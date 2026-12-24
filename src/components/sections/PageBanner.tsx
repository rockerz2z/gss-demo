import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { RevealText } from '../ui/MotionPrimitives';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; to?: string }[];
}

export function PageBanner({ eyebrow, title, description, breadcrumbs }: PageBannerProps) {
  return (
    <section className="bg-navy-grid relative overflow-hidden pt-28 pb-14 text-white sm:pt-32 lg:pt-36 lg:pb-18">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] bg-gold-500"
      />
      <div className="site-container relative z-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-white/65">
          <Link to="/" className="hover:text-gold-400">
            Home
          </Link>
          {breadcrumbs.map((crumb) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-gold-400">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-gold-400">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
          <span className="h-[2px] w-7 bg-gold-500" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-3xl font-bold leading-[1.06] text-white sm:text-5xl lg:text-6xl">
          <RevealText immediate>{title}</RevealText>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/78 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}

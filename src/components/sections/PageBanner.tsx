import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { RevealText } from '../ui/MotionPrimitives';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; to?: string }[];
  rightContent?: React.ReactNode;
  image?: string;
  imageAlt?: string;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbs,
  rightContent,
  image,
  imageAlt = '',
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#041226] pt-28 pb-14 text-white sm:pt-32 lg:pt-36 lg:pb-16">
      {/* Subtle architectural grid background (solid color base, zero gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-gold-500" />

      <div className="site-container relative z-10">
        <div
          className={`grid items-center gap-10 ${
            rightContent || image ? 'lg:grid-cols-12' : ''
          }`}
        >
          <div className={rightContent || image ? 'lg:col-span-7' : 'max-w-4xl'}>
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-300"
            >
              <Link to="/" className="hover:text-gold-400">
                Home
              </Link>
              {breadcrumbs.map((crumb) => (
                <span key={crumb.label} className="inline-flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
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

            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-400">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="mt-5 font-display text-3xl font-bold leading-[1.06] text-white sm:text-5xl lg:text-[3.5rem]">
              <RevealText immediate>{title}</RevealText>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base lg:text-lg">
              {description}
            </p>
          </div>

          {rightContent ? (
            <div className="lg:col-span-5">{rightContent}</div>
          ) : image ? (
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#071D39] shadow-2xl">
                <img
                  src={image}
                  alt={imageAlt}
                  width={1152}
                  height={864}
                  loading="eager"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

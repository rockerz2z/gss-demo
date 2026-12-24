import { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INDUSTRIES } from '../../data/gssData';
import { ServiceIcon } from '../ui/ServiceIcon';
import { SectionReveal } from '../ui/MotionPrimitives';

export function IndustriesHorizontal() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <section className="overflow-hidden bg-surface-bg py-24 lg:py-32">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line-200 pb-6">
          <SectionReveal>
            <div className="flex items-center gap-4">
              <span className="font-display text-4xl font-bold leading-none text-gold-500">09</span>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                Industries We Serve
              </p>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-navy-900 sm:text-5xl">
              Tailored across eight environments.
            </h2>
          </SectionReveal>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Scroll industries left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-300 bg-white text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-gold-400"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Scroll industries right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-300 bg-white text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-gold-400"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-bleed horizontal snap carousel */}
      <div
        ref={scrollRef}
        className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {INDUSTRIES.map((industry, idx) => (
          <Link
            key={industry.id}
            to="/industries"
            className="group relative flex h-[430px] w-[82vw] max-w-[360px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl bg-navy-950 p-6 text-white sm:w-[340px]"
          >
            <img
              src={industry.image}
              alt={industry.imageAlt}
              width={1152}
              height={864}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/35 to-navy-950/30"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-navy-950/70 text-gold-400 backdrop-blur-sm">
                <ServiceIcon name={industry.iconName} className="h-5 w-5" />
              </span>
              <span className="font-display text-sm font-bold text-white/60">
                {`0${idx + 1}`}
              </span>
            </div>

            <div className="relative z-10">
              <h3 className="font-display text-2xl font-bold leading-tight text-white">
                {industry.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/80">
                {industry.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {industry.supportFocus.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-white/90 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-gold-400">
                Sector Focus <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

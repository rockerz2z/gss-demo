import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../data/gssData';
import { ServiceIcon } from '../ui/ServiceIcon';
import { SectionReveal, SpotlightCard } from '../ui/MotionPrimitives';
import { SecondaryButton } from '../ui/Buttons';

export function CoreServicesBento() {
  const ordered = [
    { item: SERVICES[0], span: 'lg:col-span-7', height: 'min-h-[380px] sm:min-h-[430px]' }, // Security
    { item: SERVICES[4], span: 'lg:col-span-5', height: 'min-h-[340px] sm:min-h-[430px]' }, // QRT
    { item: SERVICES[2], span: 'lg:col-span-5', height: 'min-h-[360px] sm:min-h-[410px]' }, // Apartment
    { item: SERVICES[1], span: 'lg:col-span-7', height: 'min-h-[360px] sm:min-h-[410px]' }, // Housekeeping
    { item: SERVICES[3], span: 'lg:col-span-6', height: 'min-h-[330px]' }, // Technical
    { item: SERVICES[5], span: 'lg:col-span-6', height: 'min-h-[330px]' }, // Amenities
  ];

  return (
    <section className="bg-surface-bg py-20 lg:py-28">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 border-b border-line-200 pb-8 md:flex-row md:items-end">
          <SectionReveal className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="font-display text-4xl font-bold leading-none text-gold-500">
                02
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                Core Services &bull; The Protection Grid
              </p>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.06] text-navy-900 sm:text-5xl">
              Six coordinated capabilities.
              <br />
              One accountable partner.
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.08}>
            <SecondaryButton to="/services">Explore All Services</SecondaryButton>
          </SectionReveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {ordered.map(({ item, span, height }, idx) => (
            <SectionReveal key={item.id} delay={(idx % 2) * 0.06} className={span}>
              <SpotlightCard
                spotlightColor="rgba(240, 179, 42, 0.22)"
                className={`group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-3xl bg-navy-950 ${height}`}
              >
                <Link
                  to={item.path}
                  className={`relative flex h-full w-full flex-col justify-between p-6 sm:p-8 ${height}`}
                >
                  {/* Full-bleed background photograph */}
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={1152}
                    height={864}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.055]"
                  />
                  {/* Layered tonal overlay for crisp readability */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/50 to-navy-950/25 transition-opacity duration-300 group-hover:via-navy-950/60"
                  />

                  {/* Top Row: Oversized translucent number + icon */}
                  <div className="relative z-10 flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-navy-950/65 text-gold-400 backdrop-blur-md transition-colors duration-300 group-hover:border-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950">
                      <ServiceIcon name={item.iconName} className="h-5 w-5" />
                    </span>
                    <span className="font-display text-5xl font-bold leading-none text-white/25 transition-colors duration-300 group-hover:text-gold-400/50 sm:text-6xl">
                      {`0${idx + 1}`}
                    </span>
                  </div>

                  {/* Bottom Row: Title, Summary & Gold Accent Rule */}
                  <div className="relative z-10 mt-16">
                    <div className="mb-3 h-[2px] w-10 bg-gold-500 transition-all duration-300 group-hover:w-20" />
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                      {item.shortTitle}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/78">
                      {item.summary}
                    </p>
                    <span className="mt-5 inline-flex w-fit items-center gap-2.5 rounded-full border border-gold-500/45 bg-navy-950/90 py-1.5 pl-4 pr-1.5 text-xs font-bold uppercase tracking-[0.1em] text-gold-400 transition-colors duration-200 group-hover:border-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950">
                      <span>Learn More</span>
                      <span
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-500 text-navy-950 transition-colors duration-200 group-hover:bg-navy-950 group-hover:text-gold-400"
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </span>
                  </div>
                </Link>
              </SpotlightCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

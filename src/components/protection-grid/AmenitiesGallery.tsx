import { Waves, Trees, Bug, Trash2, Coffee } from 'lucide-react';
import { ImageMaskReveal, SectionReveal } from '../ui/MotionPrimitives';
import { SecondaryButton } from '../ui/Buttons';

const AMENITY_CARDS = [
  { icon: Waves, title: 'Pool Maintenance', detail: 'Routine cleaning, filtration observation, water-quality coordination and records.' },
  { icon: Trees, title: 'Gardening & Landscaping', detail: 'Lawn care, pruning, watering, seasonal planting and garden-waste upkeep.' },
  { icon: Bug, title: 'Pest-Control Coordination', detail: 'Preventive plans coordinated with qualified or licensed pest-control providers.' },
  { icon: Trash2, title: 'Waste & Sanitation', detail: 'Collection-point upkeep, segregation support, bin cleaning and odour control.' },
  { icon: Coffee, title: 'Pantry & Hospitality', detail: 'Pantry upkeep, refreshment assistance and meeting or clubhouse readiness.' },
];

export function AmenitiesGallery() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 border-b border-line-200 pb-6 md:flex-row md:items-end">
          <div className="flex items-center gap-4">
            <span className="font-display text-4xl font-bold leading-none text-gold-500">08</span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                Amenities &amp; Outdoor Services
              </p>
              <p className="text-xs text-ink-500">Shared spaces, hygiene &amp; outdoor presentation</p>
            </div>
          </div>
          <SecondaryButton to="/services/amenities-outdoor-services">
            View Amenities Scope
          </SecondaryButton>
        </div>

        <SectionReveal className="mt-10 max-w-3xl">
          <h2 className="font-display text-4xl font-bold leading-[1.04] text-navy-900 sm:text-5xl">
            EVERY DETAIL OF YOUR
            <br />
            <span className="text-brand-blue">PROPERTY MATTERS.</span>
          </h2>
        </SectionReveal>

        {/* Asymmetric Full-Width Editorial Gallery */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <ImageMaskReveal
              src="/assets/amenities/pool-and-landscaping.webp"
              alt="Residential swimming pool surrounded by lush landscaped gardens"
              width={1152}
              height={864}
              aspectClassName="aspect-[16/10] lg:h-full lg:min-h-[420px]"
            />
          </div>
          <div className="grid gap-5 lg:col-span-5">
            <ImageMaskReveal
              src="/assets/apartments/gated-community-towers.webp"
              alt="Manicured apartment walkways and landscaped entrance"
              width={1344}
              height={756}
              aspectClassName="aspect-[16/9]"
            />
            <ImageMaskReveal
              src="/assets/industries/hospital-atrium.webp"
              alt="Clean welcoming indoor atrium with planters"
              width={1152}
              height={864}
              aspectClassName="aspect-[16/9]"
            />
          </div>
        </div>

        {/* 5 Crisp Overlapping Amenity Strip Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {AMENITY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <SectionReveal
                key={card.title}
                delay={idx * 0.05}
                className="rounded-2xl border border-line-200 bg-surface-bg p-5 transition-all hover:-translate-y-0.5 hover:border-navy-900/20 hover:bg-white hover:shadow-md"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 font-display text-sm font-bold text-navy-900">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{card.detail}</p>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

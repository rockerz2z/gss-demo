import { useState } from 'react';
import { Sparkles, CheckCircle2, Clock, ClipboardCheck, Droplets, Trash2 } from 'lucide-react';
import { SectionReveal, ImageMaskReveal } from '../ui/MotionPrimitives';
import { SecondaryButton } from '../ui/Buttons';

const CARDS = [
  { icon: Sparkles, title: 'Common-Area Cleaning', desc: 'Daily care of lobbies, corridors, staircases, lift doors and high-touch points.' },
  { icon: Droplets, title: 'Washroom Hygiene', desc: 'Scheduled sanitation rounds, replenishment checks and odour-free upkeep.' },
  { icon: CheckCircle2, title: 'Deep Cleaning', desc: 'Periodic floor scrubbing, basement care and glass/partition upkeep within safe limits.' },
  { icon: Trash2, title: 'Waste Management', desc: 'Collection-point cleaning, segregation support and authorised-handler coordination.' },
  { icon: Clock, title: 'Cleaning Schedules', desc: 'Zone-based daily, weekly and monthly frequencies mapped to occupancy.' },
  { icon: ClipboardCheck, title: 'Quality Inspections', desc: 'Supervisor walkthroughs, signed checklists and corrective re-inspections.' },
];

export function HousekeepingEditorial() {
  const [split, setSplit] = useState(52);

  return (
    <section className="bg-surface-bg py-24 lg:py-32">
      <div className="site-container">
        <div className="flex flex-wrap items-center gap-4 border-b border-line-200 pb-6">
          <span className="font-display text-4xl font-bold leading-none text-gold-500">06</span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
              Professional Housekeeping
            </p>
            <p className="text-xs text-ink-500">Dark-to-light editorial shift &bull; Spotless spaces</p>
          </div>
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-5">
            <h2 className="font-display text-4xl font-bold leading-[1.03] text-navy-900 sm:text-5xl">
              CLEANER SPACES.
              <br />
              <span className="text-brand-blue">BETTER EXPERIENCES.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-500">
              Every cleaning programme is designed around site zoning, frequency charts,
              colour-coded tools where applicable, PPE and documented supervisor inspections—no
              guesswork, no missed corners.
            </p>
            <div className="mt-8">
              <SecondaryButton to="/services/housekeeping-services">
                View Housekeeping Scope
              </SecondaryButton>
            </div>
          </SectionReveal>

          {/* Interactive Hygiene Standard Preview Slider (Daylit / Presentation Contrast — illustrative, no fake project claims) */}
          <SectionReveal delay={0.08} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-line-200 bg-white shadow-[0_18px_50px_rgba(3,34,81,0.08)]">
              <div className="relative aspect-[16/10] w-full select-none overflow-hidden">
                {/* Base: Muted/Unmaintained tone simulation */}
                <img
                  src="/assets/housekeeping/commercial-marble-lobby.webp"
                  alt="Standard unscheduled lobby lighting view"
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="h-full w-full object-cover brightness-75 contrast-90 grayscale-[45%]"
                />
                {/* Top clipped: Maintained bright presentation */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                >
                  <img
                    src="/assets/housekeeping/commercial-marble-lobby.webp"
                    alt="Spotless gleaming lobby maintained under structured housekeeping checklists"
                    width={1152}
                    height={864}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Gold divider line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-[2px] bg-gold-500 shadow-[0_0_12px_rgba(240,179,42,0.8)]"
                  style={{ left: `${split}%` }}
                >
                  <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-navy-900 text-xs font-bold text-gold-400 shadow-lg">
                    ⇆
                  </span>
                </div>

                <span className="absolute left-4 top-4 rounded-full bg-navy-900/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-400 backdrop-blur-sm">
                  Zoned Standard
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-navy-950/65 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm">
                  Visual Concept
                </span>

                <input
                  type="range"
                  min={15}
                  max={85}
                  value={split}
                  onChange={(e) => setSplit(Number(e.target.value))}
                  aria-label="Compare housekeeping presentation visual concept"
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
              <div className="flex items-center justify-between border-t border-line-200 px-5 py-3 text-[11px] text-ink-500">
                <span>Drag slider to preview lighting &amp; upkeep contrast concept.</span>
                <span className="font-semibold text-navy-900">Illustrative view</span>
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* 6 Crisp Interactive Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <SectionReveal
                key={card.title}
                delay={idx * 0.04}
                className="group rounded-2xl border border-line-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-[0_14px_34px_rgba(3,34,81,0.06)]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-soft text-navy-900 transition-colors group-hover:bg-navy-900 group-hover:text-gold-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy-900">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{card.desc}</p>
              </SectionReveal>
            );
          })}
        </div>

        <div className="sr-only">
          <ImageMaskReveal
            src="/assets/housekeeping/commercial-marble-lobby.webp"
            alt="Spotless commercial lobby"
          />
        </div>
      </div>
    </section>
  );
}

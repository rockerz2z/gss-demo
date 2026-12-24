import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PrimaryButton } from '../ui/Buttons';
import { SectionReveal, ARCHITECTURAL_EASE } from '../ui/MotionPrimitives';

const CAPABILITIES = [
  {
    id: 'estate',
    label: 'Estate Manager',
    title: 'Single Point of Coordination',
    desc: 'A dedicated facility or estate manager anchors daily manpower planning, vendor follow-up, association communication, inspections and monthly reporting.',
    bullets: ['Daily site rounds & checklists', 'Association review coordination', 'Vendor follow-up & registers'],
    image: '/assets/apartments/gated-community-towers.webp',
    alt: 'Modern gated residential apartment community with landscaped gardens in Bengaluru',
  },
  {
    id: 'security',
    label: 'Security & Gates',
    title: 'Main-Gate & Visitor Discipline',
    desc: 'Trained guards and supervisors manage resident-friendly gate operations, delivery verification, vehicle logs, patrols and escalation protocols.',
    bullets: ['Visitor & delivery verification', 'Parking & vehicle logs', 'Round-the-clock shift handovers'],
    image: '/assets/hero/hero-security.webp',
    alt: 'Corporate security supervisor on duty at building entrance',
  },
  {
    id: 'housekeeping',
    label: 'Housekeeping',
    title: 'Lobbies, Corridors & Common Areas',
    desc: 'Structured daily cleaning schedules keep tower lobbies, staircases, lifts, basements, clubhouses and waste points spotless and welcoming.',
    bullets: ['Tower lobbies & staircases', 'Lift & basement upkeep', 'Scheduled deep cleaning'],
    image: '/assets/housekeeping/commercial-marble-lobby.webp',
    alt: 'Spotless modern residential lobby with polished marble floors',
  },
  {
    id: 'technical',
    label: 'Technical & STP',
    title: 'Essential Systems Care',
    desc: 'Plumbing, common-area electrical upkeep, pump/motor checks and STP monitoring delivered through suitably competent personnel.',
    bullets: ['Electrical & plumbing support', 'STP operation logs', 'Pump & water-supply checks'],
    image: '/assets/engineering/utility-pump-room.webp',
    alt: 'Organized electrical switchgear and water pump utility room',
  },
  {
    id: 'amenities',
    label: 'Amenities & Gardens',
    title: 'Outdoor & Clubhouse Presentation',
    desc: 'Pool cleaning coordination, lawn care, landscaping and qualified pest-control scheduling keep shared community spaces vibrant.',
    bullets: ['Pool upkeep & water testing', 'Gardening & pruning schedules', 'Pest-control coordination'],
    image: '/assets/amenities/pool-and-landscaping.webp',
    alt: 'Residential swimming pool surrounded by lush manicured tropical landscaping',
  },
];

export function ApartmentShowcase() {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const current = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="site-container">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-200 pb-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-4xl font-bold leading-none text-gold-500">05</span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                Apartment &amp; Gated Community Management
              </p>
              <p className="text-xs text-ink-500">For RWAs, Associations, Property Managers &amp; Developers</p>
            </div>
          </div>
        </div>

        <SectionReveal className="mt-10 max-w-4xl">
          <h2 className="font-display text-4xl font-bold leading-[1.02] text-navy-900 sm:text-6xl">
            ONE PROPERTY.
            <br />
            <span className="text-brand-blue">ONE COORDINATED PARTNER.</span>
          </h2>
        </SectionReveal>

        {/* Interactive Capability Selector Bar */}
        <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Apartment capabilities">
          {CAPABILITIES.map((cap) => {
            const active = cap.id === activeId;
            return (
              <button
                key={cap.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(cap.id)}
                className={`min-h-[44px] rounded-full border px-5 py-2 text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? 'border-navy-900 bg-navy-900 text-gold-400 shadow-sm'
                    : 'border-line-300 bg-surface-bg text-ink-700 hover:border-navy-900/40'
                }`}
              >
                {cap.label}
              </button>
            );
          })}
        </div>

        {/* Layered Architectural Showcase */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-3xl bg-navy-900/5 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.alt}
                width={1344}
                height={756}
                initial={{ opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.42, ease: ARCHITECTURAL_EASE }}
                className="aspect-[16/10] h-full w-full object-cover"
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950/70 to-transparent"
            />
            <div className="absolute bottom-5 left-6 rounded-full border border-white/25 bg-navy-950/70 px-4 py-1.5 text-xs font-bold text-gold-400 backdrop-blur-md">
              {current.label} Layer Active
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-line-200 bg-surface-bg p-7 lg:col-span-4 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">
                  Community Framework
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-navy-900">
                  {current.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{current.desc}</p>
                <ul className="mt-6 space-y-3 border-t border-line-200 pt-5">
                  {current.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-sm font-semibold text-navy-900">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8">
              <PrimaryButton to="/services/apartment-facility-management" className="w-full">
                Apartment Management Details
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

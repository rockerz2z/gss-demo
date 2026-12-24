import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { PrimaryButton } from '../ui/Buttons';
import { SectionReveal, ARCHITECTURAL_EASE } from '../ui/MotionPrimitives';

const SECURITY_TABS = [
  {
    id: 'manned',
    label: 'Manned Guarding',
    title: 'Disciplined presence at every designated post.',
    copy: 'Unarmed security guarding for reception desks, entry points, lobbies, gates and perimeters across commercial, residential, industrial and institutional sites. Armed guarding is considered only where legally permitted with required licences, authorisations and trained personnel.',
    points: [
      'Day, night and round-the-clock shift coverage',
      'Written post orders defined before deployment',
      'Site supervisors and shift-handover registers',
    ],
    image: '/assets/hero/hero-security.webp',
    alt: 'Indian corporate security supervisor standing at modern glass entrance atrium',
  },
  {
    id: 'gate',
    label: 'Gate Management',
    title: 'Orderly entry, exit and material control.',
    copy: 'Structured gate procedures keep vehicles, deliveries, vendors and contractors flowing smoothly while maintaining complete daily occurrence and movement logs.',
    points: [
      'Vehicle entry, parking & exit registers',
      'Material inward / outward verification records',
      'Delivery & vendor protocol enforcement',
    ],
    image: '/assets/industries/manufacturing-gatehouse.webp',
    alt: 'Modern architectural security gatehouse with boom barrier',
  },
  {
    id: 'access',
    label: 'Access Control',
    title: 'Polite, firm verification at every threshold.',
    copy: 'Reception and lobby security personnel coordinate visitor registration, employee pass checks, key control and authorised-area access protocols aligned with client instructions.',
    points: [
      'Visitor registration & pass-issue workflows',
      'Employee & contractor entry verification',
      'Key-cabinet control & access-card protocols',
    ],
    image: '/assets/security/lobby-access-control.webp',
    alt: 'Modern corporate reception lobby with glass access control turnstiles',
  },
  {
    id: 'patrol',
    label: 'Patrolling',
    title: 'Scheduled rounds and perimeter observation.',
    copy: 'Regular patrolling across internal corridors, basements, parking areas, dispatch zones and outer perimeters helps identify unlocked access points, hazards or unusual activity early.',
    points: [
      'Scheduled route rounds across agreed zones',
      'Observation logs & suspicious-activity alerts',
      'Lighting, door and perimeter vulnerability checks',
    ],
    image: '/assets/industries/warehouse-logistics.webp',
    alt: 'Organized warehouse aisle monitored under scheduled perimeter patrol rounds',
  },
  {
    id: 'event',
    label: 'Event Security',
    title: 'Structured crowd flow based on approved plans.',
    copy: 'Entry screening support, queue organisation, access-zone control and crowd observation delivered strictly around an approved event plan and organiser coordination.',
    points: [
      'Entry screening & queue organisation',
      'VIP / restricted access-zone monitoring',
      'Coordination with organisers & emergency services',
    ],
    image: '/assets/industries/it-park-campus.webp',
    alt: 'Spacious corporate business park plaza suitable for organized events',
  },
  {
    id: 'control',
    label: 'Control-Room Support',
    title: 'Observant coordination where client systems exist.',
    copy: 'CCTV observation support, alarm escalation and incident communication operated using client-owned systems where authorised access is provided.',
    points: [
      'CCTV observation & visual logging support',
      'Alarm acknowledgement & escalation protocols',
      'Structured communication to site response leads',
    ],
    image: '/assets/security/operations-control-room.webp',
    alt: 'Corporate security operator coordinating at CCTV monitoring console',
  },
];

const CALLOUTS = [
  { label: 'ACCESS CONTROL', top: '14%', left: '-6%' },
  { label: 'MANNED GUARDING', top: '34%', left: '-10%' },
  { label: 'VISITOR MANAGEMENT', top: '56%', left: '-6%' },
  { label: 'PATROLLING', top: '24%', right: '-6%' },
  { label: 'INCIDENT REPORTING', top: '68%', right: '-6%' },
];

export function SecurityShowcase() {
  const [activeId, setActiveId] = useState(SECURITY_TABS[0].id);
  const current = SECURITY_TABS.find((t) => t.id === activeId) ?? SECURITY_TABS[0];

  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 60% at 24% 40%, rgba(24,103,168,0.22) 0%, transparent 70%)',
        }}
      />

      <div className="site-container relative z-10">
        <div className="flex flex-wrap items-center gap-4 border-b border-white/12 pb-6">
          <span className="font-display text-4xl font-bold leading-none text-gold-500">03</span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
              Security Services
            </p>
            <p className="text-xs text-white/60">Visible Presence &bull; Vigilant Protection</p>
          </div>
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
          {/* LEFT: Layered Visual + Gold Perimeter Callout Annotations */}
          <SectionReveal className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div className="relative overflow-hidden rounded-3xl border border-gold-500/30 bg-navy-900 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.alt}
                    width={1344}
                    height={756}
                    initial={{ opacity: 0.25, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-gold-400">
                  <span>{current.label}</span>
                  <span className="text-white/70">Site-Specific Protocol</span>
                </div>
              </div>

              {/* Floating perimeter labels with gold connector ticks (desktop) */}
              {CALLOUTS.map((c) => (
                <div
                  key={c.label}
                  style={{ top: c.top, left: c.left, right: c.right }}
                  className="pointer-events-none absolute z-20 hidden items-center gap-2 rounded-full border border-gold-500/40 bg-navy-950/90 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-white shadow-lg backdrop-blur-md xl:flex"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          </SectionReveal>

          {/* RIGHT: Interactive 6-Tab Switcher */}
          <SectionReveal delay={0.1} className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold leading-[1.05] text-white sm:text-5xl">
              VISIBLE PRESENCE.
              <br />
              <span className="text-gold-400">VIGILANT PROTECTION.</span>
            </h2>

            {/* Tab Controls */}
            <div
              role="tablist"
              aria-label="Security service capabilities"
              className="mt-8 flex flex-wrap gap-2"
            >
              {SECURITY_TABS.map((tab) => {
                const active = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(tab.id)}
                    className={`min-h-[42px] rounded-full border px-4 py-2 text-xs font-bold transition-all duration-200 ${
                      active
                        ? 'border-gold-500 bg-gold-500 text-navy-950'
                        : 'border-white/15 bg-white/[0.04] text-white/80 hover:border-gold-400/50 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                className="mt-7 rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7"
              >
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {current.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/78 sm:text-base">
                  {current.copy}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {current.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-white/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-white/60">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <span>
                Security personnel operate within defined duties and legal authority. They do
                not replace police, fire, ambulance or statutory emergency services.
              </span>
            </div>

            <div className="mt-7">
              <PrimaryButton to="/services/security-services" className="btn-shimmer">
                Discuss Security Requirements
              </PrimaryButton>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

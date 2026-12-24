import { Suspense, lazy, useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Zap, Droplets, Settings, Waves, Hammer, CalendarCheck, ShieldAlert } from 'lucide-react';
import type { BuildingSystemKey } from '../three/FacilitySystemsScene';
import { WebGLBoundary, canUseWebGL } from '../three/WebGLBoundary';
import { SectionReveal, ARCHITECTURAL_EASE } from '../ui/MotionPrimitives';
import { SecondaryButton } from '../ui/Buttons';

const FacilitySystemsScene = lazy(() => import('../three/FacilitySystemsScene'));

const SYSTEMS: {
  key: BuildingSystemKey;
  label: string;
  level: string;
  summary: string;
  icon: typeof Zap;
}[] = [
  {
    key: 'electrical',
    label: 'Electrical Systems',
    level: 'Level 03 • Distribution & Lighting',
    summary:
      'Lighting and fixture maintenance, common-area electrical checks, complaint response and electrical-room coordination by suitably competent electricians.',
    icon: Zap,
  },
  {
    key: 'plumbing',
    label: 'Plumbing',
    level: 'Level 02 • Supply & Drainage',
    summary:
      'Routine plumbing inspections, leak reporting, tap and fixture repairs, drainage concerns and planned maintenance coordination.',
    icon: Droplets,
  },
  {
    key: 'pumps',
    label: 'Pumps & Motors',
    level: 'Level 01 • Water Infrastructure',
    summary:
      'Monitoring and coordination of domestic pumps, motors, overhead/underground tanks and water-supply systems including planned service visits.',
    icon: Settings,
  },
  {
    key: 'stp',
    label: 'STP Support',
    level: 'Basement • Treatment Plant',
    summary:
      'Scheduled operation monitoring, basic log maintenance, plant-room housekeeping and coordination of testing, specialist maintenance and statutory requirements.',
    icon: Waves,
  },
  {
    key: 'building',
    label: 'Building Maintenance',
    level: 'Level 04 • Structure & Interiors',
    summary:
      'Minor civil repairs, doors, locks, fittings, painting touch-ups and coordination of specialist contractors as agreed.',
    icon: Hammer,
  },
  {
    key: 'preventive',
    label: 'Preventive Maintenance',
    level: 'Whole-Building System Layer',
    summary:
      'Asset registers (where provided), preventive maintenance calendars, work orders, service histories and pending-work tracking across all building levels.',
    icon: CalendarCheck,
  },
];

function IsometricFallback({
  activeKey,
  onSelect,
}: {
  activeKey: BuildingSystemKey;
  onSelect: (k: BuildingSystemKey) => void;
}) {
  const stackOrder: BuildingSystemKey[] = ['preventive', 'building', 'electrical', 'plumbing', 'pumps', 'stp'];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2.5 p-6">
      {stackOrder.map((key) => {
        const sys = SYSTEMS.find((s) => s.key === key)!;
        const active = activeKey === key || activeKey === 'preventive';
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            className={`w-full max-w-xs -skew-x-12 rounded-lg border px-5 py-3 text-left text-xs font-bold uppercase tracking-[0.1em] transition-all ${
              active
                ? 'translate-x-2 border-gold-400 bg-gold-500 text-navy-950 shadow-lg'
                : 'border-white/20 bg-navy-800/80 text-white/75 hover:border-gold-400/50'
            }`}
          >
            <span className="inline-block skew-x-12">{sys.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function TechnicalBuilding3D() {
  const [activeKey, setActiveKey] = useState<BuildingSystemKey>('electrical');
  const [use3D, setUse3D] = useState(false);
  const prefersReduced = useReducedMotion();
  const activeSys = SYSTEMS.find((s) => s.key === activeKey) ?? SYSTEMS[0];
  const ActiveIcon = activeSys.icon;

  useEffect(() => {
    if (!prefersReduced && canUseWebGL()) {
      setUse3D(true);
    }
  }, [prefersReduced]);

  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="bg-navy-grid pointer-events-none absolute inset-0 opacity-50"
      />
      <div className="site-container relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-4xl font-bold leading-none text-gold-500">07</span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                Technical &amp; Engineering Services
              </p>
              <p className="text-xs text-white/60">Interactive 3D Building Systems Explorer</p>
            </div>
          </div>
          <span className="hidden rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] text-white/75 sm:inline-block">
            Drag to rotate &bull; Click a layer to inspect
          </span>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* LEFT: Interactive Three.js Isometric Cutaway */}
          <div className="relative h-[400px] overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-navy-900 to-navy-950 shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:h-[460px] lg:col-span-6">
            {use3D ? (
              <WebGLBoundary fallback={<IsometricFallback activeKey={activeKey} onSelect={setActiveKey} />}>
                <Suspense fallback={<IsometricFallback activeKey={activeKey} onSelect={setActiveKey} />}>
                  <FacilitySystemsScene activeKey={activeKey} onSelect={setActiveKey} />
                </Suspense>
              </WebGLBoundary>
            ) : (
              <IsometricFallback activeKey={activeKey} onSelect={setActiveKey} />
            )}

            <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-semibold text-white/70">
              <span className="text-gold-400">{activeSys.level}</span>
              <span>Interactive Facility Model</span>
            </div>
          </div>

          {/* RIGHT: System Selector & Readout */}
          <SectionReveal className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold leading-[1.06] text-white sm:text-5xl">
              KEEPING YOUR
              <br />
              <span className="text-gold-400">FACILITIES RUNNING.</span>
            </h2>

            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {SYSTEMS.map((sys) => {
                const Icon = sys.icon;
                const active = sys.key === activeKey;
                return (
                  <button
                    key={sys.key}
                    type="button"
                    onClick={() => setActiveKey(sys.key)}
                    className={`flex min-h-[56px] items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all ${
                      active
                        ? 'border-gold-500 bg-gold-500 text-navy-950 shadow-md'
                        : 'border-white/12 bg-white/[0.04] text-white/80 hover:border-gold-400/50 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="leading-tight">{sys.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSys.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: ARCHITECTURAL_EASE }}
                className="mt-6 rounded-2xl border border-gold-500/25 bg-white/[0.05] p-6 backdrop-blur-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                    <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {activeSys.label}
                    </h3>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-400">
                      {activeSys.level}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/80">{activeSys.summary}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-white/60">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <span>
                Technical works are performed only by suitably competent personnel. High-risk
                electrical, STP, water-treatment and regulated work requires relevant
                qualifications, permits and specialist approvals.
              </span>
            </div>

            <div className="mt-7">
              <SecondaryButton to="/services/technical-engineering-services" variant="dark">
                Explore Engineering Scope
              </SecondaryButton>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

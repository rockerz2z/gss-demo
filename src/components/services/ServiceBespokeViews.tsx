import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bug,
  Building2,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Coffee,
  Droplets,
  Gauge,
  Hammer,
  HardHat,
  Leaf,
  Pause,
  Play,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  Waves,
  Wrench,
  Zap,
} from 'lucide-react';
import { COMPANY, QRT_STEPS, type ServiceItem } from '../../data/gssData';
import { PrimaryButton } from '../ui/Buttons';
import { QRTProtocolOrb } from '../home/QRTProtocolOrb';
import { Breadcrumbs } from '../ui/Breadcrumbs';
import { ARCHITECTURAL_EASE, RevealText } from '../ui/MotionPrimitives';

function BreadcrumbBar({
  label,
  path,
  dark = false,
}: {
  label: string;
  path?: string;
  dark?: boolean;
}) {
  return (
    <Breadcrumbs
      items={[{ label: 'Services', to: '/services' }, { label }]}
      tone={dark ? 'dark' : 'light'}
      currentPath={path}
    />
  );
}

/* ============================================================
   1. SECURITY SERVICES — Dark Officer Cutout Hero + Post Tabs
   ============================================================ */
const SECURITY_POSTS = [
  {
    key: 'guarding',
    label: 'Manned Guarding',
    heading: 'Visible, disciplined uniformed presence across agreed posts.',
    points: [
      'Unarmed security guarding aligned to site risk profile and post orders.',
      'Armed guarding considered only where legally permitted with required licences and authorisations.',
      'Reception, lobby, gate, perimeter and designated-zone coverage.',
      'Day, night and round-the-clock rosters subject to agreed staffing terms.',
    ],
  },
  {
    key: 'access',
    label: 'Gate & Access Control',
    heading: 'Structured movement records for people, vehicles and material.',
    points: [
      'Employee, visitor, contractor and vendor entry/exit protocols.',
      'Vehicle logs, gate-pass verification and material movement registers.',
      'Key control, access-card checks and visitor-pass management.',
      'Clear shift-handover entries and daily occurrence books.',
    ],
  },
  {
    key: 'patrol',
    label: 'Patrolling & Events',
    heading: 'Active perimeter observation and organised crowd support.',
    points: [
      'Scheduled perimeter patrolling and suspicious-activity escalation.',
      'Entry screening, queue organisation and crowd observation at events.',
      'Lighting, gate-lock and perimeter vulnerability observations.',
      'Coordination with statutory emergency responders whenever needed.',
    ],
  },
  {
    key: 'cctv',
    label: 'CCTV & Control Room',
    heading: 'Observation and alarm escalation using client-provided systems.',
    points: [
      'CCTV monitoring support where client systems and authorised access exist.',
      'Immediate logging of alarms and abnormal observations.',
      'Structured escalation to the site in-charge and client contact.',
      'Incident summaries prepared after notable events.',
    ],
  },
];

export function SecurityServiceView({ service }: { service: ServiceItem }) {
  const [tab, setTab] = useState(0);
  const current = SECURITY_POSTS[tab];

  return (
    <>
      <section className="relative overflow-hidden bg-[#041226] pt-28 text-white sm:pt-32 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="site-container relative z-10 grid items-end gap-8 lg:grid-cols-12">
          <div className="pb-14 lg:col-span-7 lg:pb-20">
            <BreadcrumbBar label={service.shortTitle} path={service.path} dark />
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-400">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              01 &bull; Security Operations
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.03] text-white sm:text-5xl lg:text-[4rem]">
              <RevealText immediate>Visible presence.</RevealText>
              <RevealText immediate delay={0.1} className="text-gold-400">
                Vigilant protection.
              </RevealText>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {service.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <PrimaryButton to="/contact?service=Security%20Services">
                Discuss Security Plan
              </PrimaryButton>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white hover:border-gold-400 hover:text-gold-400"
              >
                <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:col-span-5">
            <div className="pointer-events-none absolute top-8 left-2 hidden rounded-xl border border-gold-500/45 bg-[#071D39] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-gold-400 sm:block">
              Access Control
            </div>
            <div className="pointer-events-none absolute top-28 right-0 hidden rounded-xl border border-white/20 bg-[#071D39] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-200 sm:block">
              Perimeter Patrol
            </div>
            <img
              src="/assets/cutouts/gss-hero-officer.webp"
              alt="Uniformed GSS security officer using two-way radio"
              width={598}
              height={900}
              loading="eager"
              className="h-[340px] w-auto object-contain sm:h-[420px] lg:h-[460px]"
            />
          </div>
        </div>
        <div aria-hidden="true" className="h-[2px] w-full bg-gold-500" />
      </section>

      {/* Interactive Post-Order Tabs */}
      <section className="bg-white py-16 lg:py-24">
        <div className="site-container">
          <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Security capabilities">
            {SECURITY_POSTS.map((p, idx) => (
              <button
                key={p.key}
                type="button"
                role="tab"
                aria-selected={tab === idx}
                onClick={() => setTab(idx)}
                className={`min-h-[44px] rounded-full border px-5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  tab === idx
                    ? 'border-navy-900 bg-navy-900 text-gold-400'
                    : 'border-navy-900/15 bg-surface-bg text-ink-700 hover:border-brand-blue'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid items-center gap-8 rounded-3xl border border-navy-900/10 bg-surface-bg p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-blue">
                {current.label}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                {current.heading}
              </h2>
              <ul className="mt-5 space-y-3">
                {current.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-ink-700 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-2xl border border-navy-900/10 lg:col-span-5">
              <img
                src={service.image}
                alt={service.imageAlt}
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
          </div>

          {service.note && (
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-brand-blue/25 bg-brand-blue-soft p-5 text-sm text-navy-900">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <p>{service.note}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/* ============================================================
   2. HOUSEKEEPING — Bright Light-Blue Studio Hero + Zone Explorer
   ============================================================ */
const HK_ZONES = [
  {
    zone: 'Lobbies & Corridors',
    freq: 'Scheduled Daily',
    tasks: [
      'Floor sweeping, wet mopping and entrance mat upkeep.',
      'Touchpoint sanitisation across railings, handles and glass doors.',
      'Lift interiors, button panels and staircase landings.',
    ],
  },
  {
    zone: 'Washroom Hygiene',
    freq: 'Hourly / Shift Checks',
    tasks: [
      'Fixture scrubbing, mirror polishing and odour control.',
      'Soap, tissue and consumable replenishment monitoring.',
      'Signed washroom cleaning log sheets checked by supervisors.',
    ],
  },
  {
    zone: 'Parking & Basements',
    freq: 'Daily + Periodic',
    tasks: [
      'Litter clearance, sweeping and cobweb removal.',
      'Waste collection-point cleaning and segregation support.',
      'Drain-grating visual checks and reporting.',
    ],
  },
  {
    zone: 'Deep Cleaning & Floors',
    freq: 'Periodic Planned',
    tasks: [
      'Scheduled machine scrubbing and floor-care upkeep.',
      'Internal glass and accessible partition detailing within safe limits.',
      'Clubhouse, amenity and common-area reset programmes.',
    ],
  },
];

export function HousekeepingServiceView({ service }: { service: ServiceItem }) {
  const [zoneIdx, setZoneIdx] = useState(0);

  return (
    <>
      <section className="border-b border-navy-900/10 bg-[#EBF3FA] pt-28 pb-14 sm:pt-32 lg:pt-36">
        <div className="site-container grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <BreadcrumbBar label={service.shortTitle} path={service.path} />
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-blue shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
              02 &bull; Facility Hygiene
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.03] text-navy-900 sm:text-5xl lg:text-[3.75rem]">
              <RevealText immediate>Cleaner spaces.</RevealText>
              <RevealText immediate delay={0.1} className="text-brand-blue">
                Better daily experiences.
              </RevealText>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base">
              {service.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <PrimaryButton to="/contact?service=Housekeeping%20Services">
                Request Cleaning Plan
              </PrimaryButton>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white bg-white p-2.5 shadow-xl">
              <img
                src={service.image}
                alt={service.imageAlt}
                width={1152}
                height={864}
                loading="eager"
                className="aspect-[16/10] w-full rounded-2xl object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Zone Checklist Explorer */}
      <section className="bg-white py-16 lg:py-24">
        <div className="site-container">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
              Zone-Based Cleaning Matrix
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              Inspect how each zone is maintained.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-2.5 lg:col-span-4">
              {HK_ZONES.map((z, idx) => (
                <button
                  key={z.zone}
                  type="button"
                  onClick={() => setZoneIdx(idx)}
                  className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-colors ${
                    zoneIdx === idx
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-navy-900/12 bg-surface-bg text-navy-900 hover:border-brand-blue'
                  }`}
                >
                  <span className="font-display text-base font-bold">{z.zone}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      zoneIdx === idx
                        ? 'bg-gold-500 text-navy-950'
                        : 'bg-white text-brand-blue'
                    }`}
                  >
                    {z.freq}
                  </span>
                </button>
              ))}
            </div>

            <div className="rounded-3xl border border-navy-900/12 bg-surface-bg p-7 sm:p-8 lg:col-span-8">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-blue">
                {HK_ZONES[zoneIdx].freq}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                {HK_ZONES[zoneIdx].zone}
              </h3>
              <ul className="mt-5 space-y-3.5">
                {HK_ZONES[zoneIdx].tasks.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-ink-700 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quality Controls Row */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.detailedSections[1].items.map((ctrl, idx) => (
              <div
                key={ctrl}
                className="rounded-2xl border border-navy-900/10 bg-surface-bg p-5"
              >
                <span className="font-mono text-xs font-bold text-gold-600">QC-0{idx + 1}</span>
                <p className="mt-2 text-sm leading-relaxed text-navy-900">{ctrl}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ============================================================
   3. APARTMENT MANAGEMENT — Full-Bleed Architectural Photo Hero
   ============================================================ */
const COMMUNITY_ZONES = [
  {
    name: 'Estate Manager & RWA Desk',
    desc: 'Single point of coordination for committee updates, attendance tracking, vendor follow-up, complaint registers and monthly reporting.',
    icon: Building2,
  },
  {
    name: 'Main Gate & Resident Security',
    desc: 'Uniformed guards, visitor and delivery logging, contractor verification, vehicle movement checks and scheduled perimeter patrols.',
    icon: ShieldCheck,
  },
  {
    name: 'Lobbies, Lifts & Common Areas',
    desc: 'Dedicated housekeeping teams maintaining entrance presentation, corridors, staircases, clubhouses, basements and waste points.',
    icon: Sparkles,
  },
  {
    name: 'Plumbing, Electrical & STP',
    desc: 'Routine maintenance support, common-area electrical checks and STP operations monitoring by suitably competent personnel.',
    icon: Wrench,
  },
  {
    name: 'Pool, Pest & Gardens',
    desc: 'Swimming pool upkeep coordination, pest-control scheduling with qualified providers, lawn care and landscape presentation.',
    icon: Leaf,
  },
];

export function ApartmentServiceView({ service }: { service: ServiceItem }) {
  const [selected, setSelected] = useState(0);
  const active = COMMUNITY_ZONES[selected];
  const ActiveIcon = active.icon;

  return (
    <>
      {/* Full-Bleed Architectural Photo Hero */}
      <section className="relative flex min-h-[540px] items-end overflow-hidden bg-[#041226] pt-28 pb-12 lg:min-h-[600px]">
        <img
          src={service.image}
          alt={service.imageAlt}
          width={1152}
          height={864}
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#041226]/55"
        />
        <div className="site-container relative z-10">
          <div className="max-w-2xl rounded-3xl border border-white/15 bg-[#041226]/92 p-7 text-white shadow-2xl sm:p-9">
            <BreadcrumbBar label={service.shortTitle} path={service.path} dark />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
              03 &bull; For RWAs, Associations &amp; Developers
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
              <RevealText immediate>One community. One coordinated partner.</RevealText>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              {service.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PrimaryButton to="/contact?service=Apartment%20%26%20Facility%20Management&property=Apartment%20%2F%20Gated%20Community">
                Request RWA Proposal
              </PrimaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Community Zone Switcher */}
      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container">
          <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
            Every touchpoint inside a gated community.
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {COMMUNITY_ZONES.map((z, idx) => {
                const Icon = z.icon;
                return (
                  <button
                    key={z.name}
                    type="button"
                    onClick={() => setSelected(idx)}
                    className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-colors ${
                      selected === idx
                        ? 'border-navy-900 bg-navy-900 text-white'
                        : 'border-navy-900/10 bg-white text-navy-900 hover:border-brand-blue'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        selected === idx
                          ? 'bg-gold-500 text-navy-950'
                          : 'bg-brand-blue-soft text-navy-900'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm font-bold sm:text-base">{z.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-navy-900/10 bg-white p-8 shadow-sm lg:col-span-7">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
                  <ActiveIcon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                  {active.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-500">{active.desc}</p>
              </div>
              <div className="mt-8 grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-2">
                {service.highlights.slice(0, 4).map((h) => (
                  <p key={h} className="flex items-start gap-2 text-xs font-semibold text-navy-900 sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{h}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ============================================================
   4. TECHNICAL & ENGINEERING — Blueprint Grid Hero + 6-System Matrix
   ============================================================ */
const TECH_SYSTEMS = [
  {
    key: 'electrical',
    title: 'Electrical Systems',
    icon: Zap,
    scope: 'Lighting & fixture maintenance, common-area checks, complaint response and electrical-room coordination.',
  },
  {
    key: 'plumbing',
    title: 'Plumbing Services',
    icon: Droplets,
    scope: 'Routine inspections, leak reporting, tap and fixture repairs, drainage and pump-room coordination.',
  },
  {
    key: 'stp',
    title: 'STP Support',
    icon: Gauge,
    scope: 'Scheduled operation monitoring, basic log maintenance, plant housekeeping and statutory testing coordination.',
  },
  {
    key: 'pumps',
    title: 'Pumps & Motors',
    icon: Wrench,
    scope: 'Monitoring overhead/sump tanks, booster pumps, motors and planned specialist service visits.',
  },
  {
    key: 'civil',
    title: 'Building Maintenance',
    icon: Hammer,
    scope: 'Minor civil repairs, doors, locks, hardware fittings, touch-ups and external specialist coordination.',
  },
  {
    key: 'pm',
    title: 'Preventive PM',
    icon: CalendarClock,
    scope: 'Asset registers (where provided), maintenance calendars, work orders and pending-work tracking.',
  },
];

export function TechnicalServiceView({ service }: { service: ServiceItem }) {
  const [sysIdx, setSysIdx] = useState(0);
  const current = TECH_SYSTEMS[sysIdx];
  const CurrentIcon = current.icon;

  return (
    <>
      <section className="relative overflow-hidden bg-[#071D39] pt-28 pb-16 text-white sm:pt-32 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(240,179,42,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,179,42,0.12) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="site-container relative z-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <BreadcrumbBar label={service.shortTitle} path={service.path} dark />
            <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-gold-400">
              <HardHat className="h-4 w-4" aria-hidden="true" />
              04 &bull; Building Systems Engineering
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.04] text-white sm:text-5xl">
              <RevealText immediate>Keeping critical utilities running smoothly.</RevealText>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
              {service.description}
            </p>
            <div className="mt-7">
              <PrimaryButton to="/contact?service=Technical%20%26%20Engineering%20Services">
                Discuss Technical Scope
              </PrimaryButton>
            </div>
          </div>

          {/* Interactive 6-System Blueprint Selector */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {TECH_SYSTEMS.map((s, idx) => {
                const Icon = s.icon;
                const active = sysIdx === idx;
                return (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setSysIdx(idx)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-gold-400 bg-gold-500 text-navy-950'
                        : 'border-white/20 bg-[#041226]/90 text-white hover:border-gold-400'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                    <span className="mt-3 block font-display text-sm font-bold">{s.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Selected System Spec Readout + Utility Room Photo */}
      <section className="bg-white py-16 lg:py-24">
        <div className="site-container space-y-10">
          <div className="grid items-center gap-8 rounded-3xl border border-navy-900/12 bg-surface-bg p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
                <CurrentIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider text-brand-blue">
                System 0{sysIdx + 1} / 06
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-navy-900">
                {current.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-700">{current.scope}</p>
            </div>
            <div className="overflow-hidden rounded-2xl lg:col-span-6">
              <img
                src={service.image}
                alt={service.imageAlt}
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Preventive Maintenance Cadence Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { tag: 'Daily', title: 'Utility & Tank Rounds', desc: 'Visual checks of panels, pump rooms, overhead tanks and water levels.' },
              { tag: 'Weekly', title: 'Leak & Lighting Audits', desc: 'Common-area fixture sweeps, plumbing drips and minor hardware checks.' },
              { tag: 'Monthly', title: 'Preventive Calendar', desc: 'Planned service visit tracking, work-order closure and pending-items review.' },
              { tag: 'Mandatory', title: 'Permits & Safety PPE', desc: 'High-risk electrical or STP tasks restricted to suitably qualified staff.' },
            ].map((cad) => (
              <div key={cad.title} className="rounded-2xl border border-navy-900/10 bg-surface-bg p-5">
                <span className="inline-block rounded-full bg-navy-900 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-gold-400">
                  {cad.tag}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-navy-900">{cad.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{cad.desc}</p>
              </div>
            ))}
          </div>

          {service.note && (
            <div className="flex items-start gap-3 rounded-2xl border border-brand-blue/25 bg-brand-blue-soft p-5 text-sm text-navy-900">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <p>
                <strong>Safety &amp; qualification notice:</strong> {service.note}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/* ============================================================
   5. QUICK RESPONSE TEAM — Live Animated Radar Orb inside Hero
   ============================================================ */
export function QrtServiceView({ service }: { service: ServiceItem }) {
  const prefersReduced = useReducedMotion();
  const [qrtActive, setQrtActive] = useState(0);
  const [qrtPlaying, setQrtPlaying] = useState(true);

  useEffect(() => {
    if (!qrtPlaying || prefersReduced) return;
    const timer = window.setInterval(() => {
      setQrtActive((prev) => (prev + 1) % QRT_STEPS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [qrtPlaying, prefersReduced]);

  return (
    <>
      <section className="bg-[#041226] pt-28 pb-16 text-white sm:pt-32 lg:pt-36">
        <div className="site-container grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BreadcrumbBar label={service.shortTitle} path={service.path} dark />
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-400">
              05 &bull; Incident Coordination Layer
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.03] text-white sm:text-5xl lg:text-[3.75rem]">
              <RevealText immediate>Responsive support</RevealText>
              <RevealText immediate delay={0.1} className="text-gold-400">
                when every moment counts.
              </RevealText>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {service.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <PrimaryButton to="/contact?service=Quick%20Response%20Team%20(QRT)">
                Discuss QRT Eligibility
              </PrimaryButton>
              <button
                type="button"
                onClick={() => setQrtPlaying((p) => !p)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-gold-500/45 bg-white/5 px-5 py-2.5 text-sm font-bold text-gold-400 hover:bg-white/10"
              >
                {qrtPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{qrtPlaying ? 'Pause Cycle' : 'Play Cycle'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <QRTProtocolOrb
              activeIndex={qrtActive}
              onSelect={(idx) => {
                setQrtActive(idx);
                setQrtPlaying(false);
              }}
            />
          </div>
        </div>

        {/* 6-Stage Escalation Strip */}
        <div className="site-container mt-12">
          <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <motion.div
              animate={{ width: `${((qrtActive + 1) / QRT_STEPS.length) * 100}%` }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              className="h-full rounded-full bg-gold-500"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {QRT_STEPS.map((s, idx) => (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setQrtActive(idx);
                  setQrtPlaying(false);
                }}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  idx === qrtActive
                    ? 'border-gold-400 bg-[#0D2E5E]'
                    : 'border-white/15 bg-[#092042] hover:border-gold-400'
                }`}
              >
                <p className="font-mono text-xs font-bold text-gold-400">{s.step}</p>
                <p className="mt-1 font-display text-sm font-bold text-white">{s.label}</p>
                <p className="mt-1 text-xs leading-snug text-slate-300">{s.detail}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container space-y-8">
          {/* Real QRT Officers Operations Showcase */}
          <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-navy-900/10 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl bg-navy-900 lg:col-span-5">
              <img
                src="/assets/services/core-qrt.webp"
                alt="Two uniformed GSS QRT security officers coordinating via radio and CCTV monitors"
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                Coordinated Communication
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Built to support site teams during urgent alerts.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-500 sm:text-base">
                Every QRT arrangement is customised for eligible sites with approved communication
                channels, designated personnel, safe scene-observation protocols and documented
                post-incident reports.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {['Approved Alert Channel', 'Emergency Liaison', 'Post-Incident Log'].map((tag) => (
                  <div
                    key={tag}
                    className="flex items-center gap-2 rounded-xl border border-navy-900/10 bg-surface-bg px-3.5 py-2.5 text-xs font-bold text-navy-900"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {service.detailedSections.map((sec) => (
              <div
                key={sec.heading}
                className="rounded-3xl border border-navy-900/10 bg-white p-7 shadow-sm sm:p-8"
              >
                <h2 className="font-display text-2xl font-bold text-navy-900">{sec.heading}</h2>
                <ul className="mt-5 space-y-3">
                  {sec.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink-700 sm:text-base">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {service.note && (
            <div className="flex items-start gap-3 rounded-2xl border border-brand-blue/25 bg-brand-blue-soft p-5 text-sm text-navy-900">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <p>
                <strong>Important scope disclaimer:</strong> {service.note}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/* ============================================================
   6. AMENITIES & OUTDOOR — Editorial Gallery Hero + 5 Care Cards
   ============================================================ */
const AMENITY_CARDS = [
  {
    icon: Waves,
    tag: 'Water & Hygiene',
    title: 'Swimming Pool Maintenance',
    desc: 'Routine cleaning, filtration observation, water-quality testing coordination and logs. Chemical handling by trained personnel using approved procedures.',
  },
  {
    icon: Bug,
    tag: 'Licensed Coordination',
    title: 'Pest-Control Scheduling',
    desc: 'Preventive plans, inspection calendars, complaint response and coordination with appropriately licensed or qualified pest-control operators.',
  },
  {
    icon: Leaf,
    tag: 'Landscape Care',
    title: 'Gardening & Landscaping',
    desc: 'Lawn care, pruning, watering, plant-health monitoring, seasonal planting and garden waste clearance aligned to property rules.',
  },
  {
    icon: Trash2,
    tag: 'Sanitation',
    title: 'Waste & Sanitation Support',
    desc: 'Collection-point upkeep, waste segregation support, bin cleaning, odour control and coordination with authorised waste handlers.',
  },
  {
    icon: Coffee,
    tag: 'Hospitality',
    title: 'Pantry & Clubhouse Support',
    desc: 'Pantry upkeep, refreshment assistance, meeting-room or clubhouse readiness and agreed workplace hospitality tasks.',
  },
];

export function AmenitiesServiceView({ service }: { service: ServiceItem }) {
  return (
    <>
      <section className="bg-white pt-28 pb-16 sm:pt-32 lg:pt-36">
        <div className="site-container grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <BreadcrumbBar label={service.shortTitle} path={service.path} />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
              06 &bull; Property Care &amp; Shared Spaces
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.03] text-navy-900 sm:text-5xl lg:text-[3.75rem]">
              <RevealText immediate>Every detail outside your lobby matters.</RevealText>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-500">
              {service.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <PrimaryButton to="/contact?service=Amenities%20%26%20Outdoor%20Services">
                Request Property Care Plan
              </PrimaryButton>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-navy-900/10 bg-navy-900 shadow-xl">
              <img
                src={service.image}
                alt={service.imageAlt}
                width={1152}
                height={864}
                loading="eager"
                className="aspect-[4/3] w-full object-cover object-top"
              />
              <div className="bg-[#041226] px-6 py-4 text-xs font-semibold text-gold-400">
                Pool upkeep &bull; Pest-control coordination &bull; Landscaping &bull; Pantry
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              Five specialised outdoor &amp; amenity programmes.
            </h2>
            <span className="hidden items-center gap-1.5 text-xs font-bold text-brand-blue sm:inline-flex">
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              Checklist-tracked
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AMENITY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-3xl border border-navy-900/10 bg-white p-7 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-brand-blue-soft px-3 py-1 text-[11px] font-bold text-brand-blue">
                        {card.tag}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-navy-900">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{card.desc}</p>
                  </div>
                  <Link
                    to="/contact?service=Amenities%20%26%20Outdoor%20Services"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-brand-blue"
                  >
                    <span>Include in proposal</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Supporting Care Schedule Strip */}
          <div className="mt-12 grid items-center gap-6 overflow-hidden rounded-3xl border border-navy-900/10 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3 lg:col-span-6">
              <img
                src="/assets/services/core-housekeeping.webp"
                alt="Uniformed housekeeping staff maintaining shared commercial areas"
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover object-top"
              />
              <img
                src="/assets/services/core-apartment.webp"
                alt="Uniformed security guard stationed at landscaped gated community entrance"
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover object-top"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                Aligned Property Care
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-navy-900">
                One routine across grounds, lobbies &amp; clubhouses.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-500">
                Amenities teams coordinate directly with housekeeping and gate security so pool
                areas, gardens, waste bays and common lobbies stay clean and guest-ready.
              </p>
              <Link
                to="/contact?service=Amenities%20%26%20Outdoor%20Services"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-blue"
              >
                <span>Schedule Property Walkthrough</span>
                <ArrowRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  Eye,
  Factory,
  GraduationCap,
  HeartPulse,
  Home,
  Hotel,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  Radio,
  Scale,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trees,
  Users,
  Warehouse,
  Wrench,
  X,
} from 'lucide-react';
import { COMPANY, FAQS, QRT_STEPS, WORKING_PROCESS } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { LocationAutocomplete } from '../components/home/LocationAutocomplete';
import { HeroSecurityScene } from '../components/home/HeroSecurityScene';
import { QRTProtocolOrb } from '../components/home/QRTProtocolOrb';
import { ActionButton } from '../components/ui/Buttons';
import { formatTurnstileError, TurnstileWidget } from '../components/ui/TurnstileWidget';
import { ARCHITECTURAL_EASE } from '../components/ui/MotionPrimitives';

interface ServiceModalData {
  key: string;
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  note: string;
}

const SERVICE_CARDS = [
  {
    key: 'security',
    title: 'Security Guard Services',
    shortLabel: 'Security Guards',
    desc: 'Manned guarding, reception & lobby security, gate access control, visitor logs, perimeter patrols, event support, and CCTV observation.',
    img: '/assets/services/core-security.webp',
    alt: 'Indian corporate security guard checking a visitor pass beside glass access-control turnstiles',
    icon: ShieldCheck,
  },
  {
    key: 'apartment',
    title: 'Apartment & Facility Mgmt',
    shortLabel: 'Apartment Mgmt',
    desc: 'Single-point coordination uniting estate managers, security, housekeeping, technical upkeep, vendor follow-up, and resident helpdesk.',
    img: '/assets/services/core-apartment.webp',
    alt: 'Uniformed residential security guard stationed at a gated Bengaluru apartment entrance with boom barrier',
    icon: Building2,
  },
  {
    key: 'housekeeping',
    title: 'Housekeeping Services',
    shortLabel: 'Housekeeping',
    desc: 'Zoned cleaning schedules, lobby & washroom hygiene, deep cleaning, waste-point upkeep, area-wise checklists, and supervisor audits.',
    img: '/assets/services/core-housekeeping.webp',
    alt: 'Two uniformed housekeeping staff cleaning elevator doors with a trolley inside a marble commercial lobby',
    icon: Sparkles,
  },
  {
    key: 'technical',
    title: 'Technical & Engineering',
    shortLabel: 'Technical & STP',
    desc: 'Preventive & responsive electrical, plumbing, STP operations support, pumps, motors, and general building maintenance by competent staff.',
    img: '/assets/services/core-technical.webp',
    alt: 'Facility maintenance technician with safety helmet checking pressure gauges beside switchgear panels',
    icon: Wrench,
  },
  {
    key: 'qrt',
    title: 'Quick Response Team (QRT)',
    shortLabel: 'QRT Support',
    desc: 'Incident alert acknowledgement, site attendance per agreed terms, initial assessment, emergency-service liaison, and incident reporting.',
    img: '/assets/services/core-qrt.webp',
    alt: 'Two Quick Response Team security officers coordinating via radio and CCTV monitors in operations room',
    icon: Radio,
  },
  {
    key: 'amenities',
    title: 'Amenities & Outdoor Care',
    shortLabel: 'Amenities Care',
    desc: 'Swimming pool maintenance, pest-control coordination, gardening & landscaping, waste sanitation support, and pantry hospitality.',
    img: '/assets/services/core-amenities.webp',
    alt: 'Uniformed facility landscaping staff trimming shrubs beside a residential swimming pool',
    icon: Trees,
  },
];

const SERVICE_DETAILS: Record<string, ServiceModalData> = {
  security: {
    key: 'security',
    eyebrow: 'Service 01 • Security Services',
    title: 'Visible Presence. Vigilant Protection.',
    description:
      'Security plans are structured around your actual site risks, layout, operating hours, client instructions, and applicable law.',
    points: [
      'Unarmed manned guarding for reception, lobbies, gates, perimeters & designated posts',
      'Armed guarding only where legally permitted with required licences & trained personnel',
      'Visitor, employee, contractor, vehicle & material movement access registers',
      'Scheduled perimeter patrolling, key control & access-card protocols',
      'Event & crowd management support based on approved event plans',
      'CCTV observation & control-room support where client-owned systems are provided',
      'Documented shift handovers, daily occurrence records & incident escalation',
    ],
    note: 'Security personnel operate strictly within defined site duties and legal authority. They do not replace police, fire, ambulance, or statutory emergency services.',
  },
  apartment: {
    key: 'apartment',
    eyebrow: 'Service 02 • Residential Communities',
    title: 'Apartment & Gated Community Management',
    description:
      'A single management framework for apartment associations, RWAs, property managers, and developers with one defined point of coordination.',
    points: [
      'Facility / Estate Manager for daily coordination & monthly association reporting',
      'Gate security operations, visitor/delivery verification & resident-focused patrols',
      'Common-area housekeeping for lobbies, corridors, lifts, staircases & clubhouses',
      'Electrical & plumbing support alongside scheduled STP operations monitoring',
      'Swimming pool maintenance coordination, pest-control scheduling & landscaping',
      'Helpdesk complaint logging, task tracking to closure & vendor coordination',
    ],
    note: 'Exact staffing patterns, duty hours, cleaning frequencies, and consumables are finalised after a physical property assessment.',
  },
  housekeeping: {
    key: 'housekeeping',
    eyebrow: 'Service 03 • Professional Housekeeping',
    title: 'Structured Cleaning & Hygiene Programmes',
    description:
      'Designed around site zoning, scheduled frequencies, trained personnel, area-wise checklists, and active supervisory inspections.',
    points: [
      'Daily cleaning of floors, lobbies, corridors, staircases & common touchpoints',
      'Washroom hygiene, replenishment checks & odour control',
      'Accessible internal glass, partitions, lift areas, parking & basement upkeep',
      'Periodic deep cleaning and floor-care programmes',
      'Waste collection-point cleaning, segregation support & consumable monitoring',
      'Colour-coded tools where applicable, safe chemical practices, PPE & supervisor audits',
    ],
    note: 'Cleaning checklists and inspection formats are customised and approved with each client prior to mobilisation.',
  },
  technical: {
    key: 'technical',
    eyebrow: 'Service 04 • Technical & Engineering',
    title: 'Preventive & Responsive Building Maintenance',
    description:
      'Keeping residential, commercial, and industrial utilities running reliably through structured maintenance schedules and competent staff.',
    points: [
      'Plumbing inspections, leak reporting, fixture repairs & pump-room coordination',
      'Electrical common-area checks, lighting maintenance & complaint response',
      'STP scheduled operation support, basic logs & specialist testing coordination',
      'Pump, motor, tank & domestic water-supply system monitoring',
      'Minor civil maintenance, doors, locks & specialist vendor coordination',
      'Preventive maintenance calendars, asset registers (where provided) & work-order tracking',
    ],
    note: 'Technical works are performed only by suitably competent personnel. High-risk electrical, STP, and regulated works require relevant qualifications, permits, and safety protocols.',
  },
  qrt: {
    key: 'qrt',
    eyebrow: 'Service 05 • Quick Response Team',
    title: 'Quick Response Team (QRT) Support',
    description:
      'Proposed for eligible sites where the client’s risk assessment and operating plan justify a dedicated rapid-response coordination layer.',
    points: [
      'Designated response personnel under an agreed on-site or nearby deployment model',
      'Incident alert receipt & acknowledgement through approved channels',
      'Attendance within agreed service area & operating conditions',
      'Initial scene observation & safe isolation or access-control assistance',
      'Escalation to client response lead & coordination with police, fire & ambulance',
      'Structured incident logging, response records & post-incident review reports',
    ],
    note: 'QRT does not substitute for police, firefighting, or medical emergency services. No guaranteed response time is implied outside a confirmed service agreement.',
  },
  amenities: {
    key: 'amenities',
    eyebrow: 'Service 06 • Amenities & Outdoor',
    title: 'Amenities, Hygiene & Outdoor Services',
    description:
      'Dedicated frequency charts and checklists to keep shared leisure, outdoor, and hospitality spaces hygienic and welcoming.',
    points: [
      'Swimming pool area cleaning, filtration observation & water-quality testing coordination',
      'Pest-control calendars & coordination with appropriately licensed operators',
      'Gardening, lawn care, pruning, watering & landscape presentation',
      'Waste collection-point upkeep, bin cleaning & authorised waste-handler coordination',
      'Pantry upkeep, refreshment assistance & meeting-room / clubhouse readiness',
    ],
    note: 'Chemical handling for pools and pest control is performed strictly by trained/qualified personnel under approved safety procedures.',
  },
};

const RESIDENTIAL_TABS = [
  {
    id: 'estate',
    label: 'Estate Manager',
    icon: Users,
    title: 'One Point of Coordination',
    desc: 'A dedicated facility or estate manager anchors daily manpower planning, vendor follow-up, association communication, inspections, and monthly reporting.',
    points: ['Daily site rounds & checklists', 'Monthly RWA reporting', 'Vendor follow-up & registers'],
    img: '/assets/services/core-apartment.webp',
    alt: 'Uniformed residential security guard stationed at a gated Bengaluru apartment community',
  },
  {
    id: 'gate',
    label: 'Gate Security',
    icon: ShieldCheck,
    title: 'Resident-Friendly Security',
    desc: 'Disciplined main-gate operations, visitor and delivery verification, vehicle logs, patrols, shift handovers, and escalation procedures.',
    points: ['Visitor & delivery logs', 'Parking & vehicle tracking', '24×7 shift handover records'],
    img: '/assets/hero/hero-security.webp',
    alt: 'Security supervisor stationed at property entrance',
  },
  {
    id: 'hk',
    label: 'Housekeeping',
    icon: Sparkles,
    title: 'Spotless Common Areas',
    desc: 'Daily schedules covering tower lobbies, staircases, lifts, corridors, basements, clubhouses, washrooms, and waste collection points.',
    points: ['Zoned cleaning checklists', 'Periodic deep cleaning', 'Waste segregation support'],
    img: '/assets/services/core-housekeeping.webp',
    alt: 'Two uniformed housekeeping staff maintaining a polished marble lobby',
  },
  {
    id: 'tech',
    label: 'Technical & STP',
    icon: Wrench,
    title: 'Essential Systems Upkeep',
    desc: 'Common-area electrical checks, routine plumbing support, pump/motor monitoring, and STP logs delivered through suitably competent staff.',
    points: ['Electrical & plumbing support', 'Pump & tank monitoring', 'STP log coordination'],
    img: '/assets/services/core-technical.webp',
    alt: 'Facility maintenance technician inspecting electrical and pump utility systems',
  },
  {
    id: 'amenities',
    label: 'Amenities',
    icon: Trees,
    title: 'Leisure & Outdoor Care',
    desc: 'Coordinated pool upkeep, landscaping, gardening, and qualified pest-control scheduling keep shared spaces clean and welcoming.',
    points: ['Pool water-quality checks', 'Lawn & garden upkeep', 'Pest-control scheduling'],
    img: '/assets/services/core-amenities.webp',
    alt: 'Uniformed facility staff maintaining landscaping beside a residential swimming pool',
  },
];

const INDUSTRIES_LIST = [
  {
    title: 'Apartments & Gated Communities',
    cat: 'Residential',
    icon: Home,
    img: '/assets/services/core-apartment.webp',
    desc: 'Integrated estate management, gate security, housekeeping, technical maintenance & amenities.',
  },
  {
    title: 'IT Parks & Corporate Offices',
    cat: 'Commercial',
    icon: Building2,
    img: '/assets/services/core-security.webp',
    desc: 'Reception security, access control, visitor experience, housekeeping & workplace support.',
  },
  {
    title: 'Factories & Manufacturing',
    cat: 'Industrial',
    icon: Factory,
    img: '/assets/services/core-technical.webp',
    desc: 'Industrial guarding, gate & material logs, perimeter observation & facility upkeep.',
  },
  {
    title: 'Warehouses & Logistics',
    cat: 'Industrial',
    icon: Warehouse,
    img: '/assets/services/core-qrt.webp',
    desc: 'Entry/exit vehicle records, dispatch monitoring, perimeter rounds & operational cleaning.',
  },
  {
    title: 'Hospitals & Healthcare',
    cat: 'Institutional',
    icon: HeartPulse,
    img: '/assets/services/core-housekeeping.webp',
    desc: 'Sensitive access management, visitor assistance & public-area hygiene aligned to protocols.',
  },
  {
    title: 'Schools & Educational Campuses',
    cat: 'Institutional',
    icon: GraduationCap,
    img: '/assets/hero/hero-security.webp',
    desc: 'Controlled campus gate security, visitor verification, housekeeping & grounds upkeep.',
  },
  {
    title: 'Retail & Commercial Complexes',
    cat: 'Commercial',
    icon: ShoppingBag,
    img: '/assets/services/core-security.webp',
    desc: 'Customer-facing security, crowd observation, parking support & high-footfall cleanliness.',
  },
  {
    title: 'Hotels & Hospitality',
    cat: 'Commercial',
    icon: Hotel,
    img: '/assets/services/core-amenities.webp',
    desc: 'Courteous entrance security, public-area presentation, pool/garden & back-of-house support.',
  },
];

const INDUSTRY_CATS = [
  { key: 'All', label: 'All Sectors', count: 8 },
  { key: 'Residential', label: 'Residential', count: 1 },
  { key: 'Commercial', label: 'Commercial', count: 3 },
  { key: 'Industrial', label: 'Industrial', count: 2 },
  { key: 'Institutional', label: 'Institutional', count: 2 },
] as const;

const PROCESS_DELIVERABLES = [
  'Property overview, pain points & operating hours captured',
  'Physical walkthrough covering gates, assets & staffing zones',
  'Draft scope of work, post orders, schedules & escalation matrix',
  'Commercial quote stating assumptions, inclusions & exclusions',
  'Deployment after contract sign-off & required statutory approvals',
];

const SPECIALISED_SOLUTIONS = [
  {
    key: 'housekeeping',
    title: 'Zoned Housekeeping',
    desc: 'Lobbies, corridors, washrooms, basements, deep cleaning, area-wise checklists, and supervisor checks.',
    img: '/assets/services/core-housekeeping.webp',
    alt: 'Two uniformed housekeeping staff maintaining a commercial lobby',
  },
  {
    key: 'technical',
    title: 'Electrical, Plumbing & STP',
    desc: 'Preventive maintenance calendars, pumps, motors, water systems, and STP support by competent staff.',
    img: '/assets/services/core-technical.webp',
    alt: 'Facility maintenance technician checking utility room gauges',
  },
  {
    key: 'amenities',
    title: 'Pool, Garden & Outdoor',
    desc: 'Pool water-quality coordination, lawn pruning, pest-control scheduling, waste sanitation & pantry care.',
    img: '/assets/services/core-amenities.webp',
    alt: 'Uniformed facility staff caring for landscaped poolside gardens',
  },
  {
    key: 'security',
    title: 'CCTV & Access Support',
    desc: 'Control-room CCTV observation, visitor & contractor verification, vehicle logs, and shift handovers.',
    img: '/assets/services/core-qrt.webp',
    alt: 'Two Quick Response Team officers coordinating via radio and CCTV monitors',
  },
];

const SERVICE_CHECKBOXES = [
  'Security Services',
  'Quick Response Team (QRT)',
  'Apartment & Facility Management',
  'Housekeeping Services',
  'Technical & Engineering Services',
  'Amenities & Outdoor Services',
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

export function HomePage() {
  const prefersReduced = useReducedMotion();
  const [modalKey, setModalKey] = useState<string | null>(null);
  const [industryCat, setIndustryCat] = useState<string>('All');
  const [resTabId, setResTabId] = useState<string>(RESIDENTIAL_TABS[0].id);
  const [processStep, setProcessStep] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // QRT Animated Escalation state
  const [qrtActive, setQrtActive] = useState(0);
  const [qrtPlaying, setQrtPlaying] = useState(true);

  useEffect(() => {
    if (!qrtPlaying || prefersReduced) return;
    const t = window.setInterval(() => {
      setQrtActive((prev) => (prev + 1) % QRT_STEPS.length);
    }, 2200);
    return () => window.clearInterval(t);
  }, [qrtPlaying, prefersReduced]);

  // Quick finder -> Contact form state
  const [qfLocation, setQfLocation] = useState('');
  const [qfProperty, setQfProperty] = useState('Apartment / Gated Community');
  const [qfService, setQfService] = useState('Security Services');

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [property, setProperty] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [services, setServices] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileError, setTurnstileError] = useState<string | undefined>(undefined);
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [dispatchInfo, setDispatchInfo] = useState<{ mailto: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const activeModal = modalKey ? SERVICE_DETAILS[modalKey] : null;
  const currentResTab = RESIDENTIAL_TABS.find((t) => t.id === resTabId) ?? RESIDENTIAL_TABS[0];
  const visibleIndustries =
    industryCat === 'All' ? INDUSTRIES_LIST : INDUSTRIES_LIST.filter((i) => i.cat === industryCat);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalKey(null);
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalKey ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalKey]);

  const handleQuickFinder = (e: React.FormEvent) => {
    e.preventDefault();
    if (qfLocation.trim()) setLocation(qfLocation.trim());
    setProperty(qfProperty);
    setServices((prev) => (prev.includes(qfService) ? prev : [...prev, qfService]));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => document.getElementById('cf-name')?.focus(), 450);
  };

  const prefillService = (srvName: string) => {
    setServices((prev) => (prev.includes(srvName) ? prev : [...prev, srvName]));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleService = (val: string) => {
    setServices((prev) => (prev.includes(val) ? prev.filter((s) => s !== val) : [...prev, val]));
    if (errors.services) setErrors((prev) => ({ ...prev, services: '' }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10)
      next.phone = 'Please enter a valid 10-digit phone number.';
    if (!property) next.property = 'Please select your property or industry type.';
    if (!location.trim()) next.location = 'Please enter your site location.';
    if (services.length === 0) next.services = 'Please select at least one required service.';
    if (message.trim().length < 10)
      next.message = 'Please provide a brief overview of your requirements.';

    setErrors(next);
    if (!turnstileToken) {
      setTurnstileError('Please complete the security verification check below.');
    }
    if (Object.keys(next).length > 0 || !turnstileToken) return;
    setTurnstileError(undefined);

    const subject = `Site Assessment Enquiry — ${property} (${location.trim()})`;
    const body = [
      'Hello GSS Security and Facility Management Services Team,',
      '',
      'Please find my site assessment enquiry details below:',
      `Full Name: ${name.trim()}`,
      `Company / Association: ${company.trim() || 'Not specified'}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      `Property / Industry Type: ${property}`,
      `Required Services: ${services.join(', ')}`,
      `Site Location: ${location.trim()}`,
      '',
      'Message / Scope Details:',
      message.trim(),
    ].join('\n');

    const text = `To: ${COMPANY.email}\nSubject: ${subject}\n\n${body}`;
    const mailto = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSubmitting(true);
    setSentSuccess(false);
    setSendError(null);
    setDispatchInfo({ mailto, text });
    setCopied(false);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          propertyType: property,
          services,
          siteLocation: location.trim(),
          message: message.trim(),
          website: honeypot,
          turnstileToken,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Could not send enquiry via server.');
      }
      setSentSuccess(true);
      setDispatchInfo(null);
      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setProperty('');
      setLocation('');
      setMessage('');
      setServices([]);
    } catch (err) {
      setSendError(
        err instanceof Error
          ? err.message
          : 'Automatic delivery unavailable right now. Please use the email link below.',
      );
    } finally {
      setSubmitting(false);
      setTurnstileToken('');
      setTurnstileReset((n) => n + 1);
    }
  };

  const handleCopy = async () => {
    if (!dispatchInfo) return;
    try {
      await navigator.clipboard.writeText(dispatchInfo.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2800);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = dispatchInfo.text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2800);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <>
      <SeoHead
        title="GSS Security & Facility Management Services | Bengaluru, Karnataka"
        description="GSS Security and Facility Management Services in Bengaluru, Karnataka — manned guarding, Quick Response Team support, apartment management, housekeeping, technical maintenance, and amenities care."
        canonicalPath="/"
        jsonLd={faqSchema}
      />

      {/* 1. CINEMATIC HERO — TRANSPARENT GSS RADIO OFFICER + REALISTIC PERIMETER DETECTION ANIMATION */}
      <section
        id="home"
        className="relative overflow-hidden bg-[#041226] pt-24 pb-0 text-white sm:pt-28 lg:pt-32"
      >
        <HeroSecurityScene />

        <div className="site-container relative z-10 grid items-end gap-8 pt-4 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 pb-8 lg:col-span-7 lg:pb-24">
            <div className="inline-flex items-start gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur-md sm:items-center sm:rounded-full">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold-500 sm:mt-0" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase leading-snug tracking-[0.16em] text-gold-400 sm:text-xs">
                GSS Security &amp; Facility Management &bull; Bengaluru
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.5rem]">
              <span className="block text-white">Your Safety,</span>
              <span className="mt-1 block text-gold-400">Our Priority.</span>
            </h1>

            <p className="font-display text-lg font-semibold leading-snug text-blue-100 sm:text-2xl">
              {COMPANY.heroSupporting}
            </p>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base lg:text-lg">
              Disciplined security officers, Quick Response Team support, apartment &amp; gated
              community management, housekeeping, and technical maintenance — united under one
              dependable partner.
            </p>

            <div className="flex flex-col items-stretch gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#contact"
                className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-brand-blue px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#1E75C0] sm:text-base"
              >
                <span>Request a Site Assessment</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-gold-500/20 transition-colors hover:bg-gold-400 sm:text-base"
              >
                Explore Our Services
              </a>
            </div>
          </div>

          {/* RIGHT: Clean background-free GSS Radio Officer cutout only */}
          <div className="relative flex items-end justify-center lg:col-span-5 lg:justify-end">
            <motion.img
              src="/assets/cutouts/gss-hero-officer.webp"
              alt="GSS Security officer communicating via walkie-talkie"
              width={598}
              height={900}
              loading="eager"
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: ARCHITECTURAL_EASE }}
              className="relative z-10 h-[340px] w-auto select-none object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)] sm:h-[440px] lg:h-[540px] xl:h-[580px]"
            />
          </div>
        </div>
      </section>

      {/* 2. FLOATING QUICK SERVICE FINDER BAR WITH 1st/2nd-LETTER LOCATION AUTOCOMPLETE */}
      <section aria-label="Quick Site Assessment Finder" className="relative z-20 -mt-8 px-4 sm:-mt-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-2xl border border-navy-900/10 bg-white p-4 shadow-[0_24px_56px_-12px_rgba(7,29,57,0.16)] sm:p-5">
          <form onSubmit={handleQuickFinder} className="grid grid-cols-1 items-stretch gap-3.5 md:grid-cols-2 lg:grid-cols-12">
            <LocationAutocomplete
              id="qf-location"
              label="Location"
              value={qfLocation}
              onChange={setQfLocation}
              placeholder="District, area or PIN..."
              variant="finder"
              className="lg:col-span-4"
            />

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-surface-bg px-3.5 py-2.5 focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-brand-blue/20 lg:col-span-3">
              <Building2 className="h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <div className="w-full min-w-0">
                <label htmlFor="qf-property" className="block text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  Property Type
                </label>
                <select
                  id="qf-property"
                  value={qfProperty}
                  onChange={(e) => setQfProperty(e.target.value)}
                  className="w-full cursor-pointer bg-transparent text-sm font-semibold text-navy-900 focus:outline-none sm:text-base"
                >
                  <option value="Apartment / Gated Community">Apartment / Community</option>
                  <option value="Corporate Office / IT Park">Corporate / IT Park</option>
                  <option value="Industrial / Factory">Industrial / Factory</option>
                  <option value="Warehouse / Logistics">Warehouse / Logistics</option>
                  <option value="Hospital / Healthcare">Hospital / Healthcare</option>
                  <option value="School / Educational Institution">School / Campus</option>
                  <option value="Retail / Commercial">Retail / Commercial</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-surface-bg px-3.5 py-2.5 focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-brand-blue/20 lg:col-span-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <div className="w-full min-w-0">
                <label htmlFor="qf-service" className="block text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  Service Need
                </label>
                <select
                  id="qf-service"
                  value={qfService}
                  onChange={(e) => setQfService(e.target.value)}
                  className="w-full cursor-pointer bg-transparent text-sm font-semibold text-navy-900 focus:outline-none sm:text-base"
                >
                  {SERVICE_CHECKBOXES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-navy-900 px-3.5 text-sm font-bold leading-none text-white shadow-md transition-colors hover:bg-brand-blue lg:col-span-2 xl:px-4"
            >
              <span>Start Plan</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500 text-navy-950 transition-colors group-hover:bg-white group-hover:text-navy-900"
              >
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          </form>
        </div>
      </section>

      {/* 3. POPULAR SOLUTIONS — SOLID NAVY ICON TILE BY DEFAULT (MATCHES UPLOADED IMAGE 1) */}
      <section className="pt-12 pb-6">
        <div className="site-container">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-navy-900 sm:text-2xl">
              Popular Solutions
            </h2>
            <ActionButton href="#services" variant="outline" size="sm">
              View All
            </ActionButton>
          </div>

          <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
            {SERVICE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.key}
                  type="button"
                  onClick={() => setModalKey(card.key)}
                  className="group flex flex-col items-center bg-brand-blue-soft/35 p-4 text-center transition-all hover:-translate-y-0.5 hover:bg-brand-blue-soft sm:p-5"
                >
                  <span className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:bg-brand-blue group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-xs font-bold text-navy-900 sm:text-sm">
                    {card.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR CORE SERVICES — 6 SHIELD-BADGED PHOTO CARDS */}
      <section id="services" className="py-14 lg:py-20">
        <div className="site-container">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                <span className="h-0.5 w-6 rounded-full bg-gold-500" aria-hidden="true" />
                One Partner &bull; Multiple Solutions
              </span>
              <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl">
                Our Core Services
              </h2>
            </div>
            <ActionButton href="#contact" variant="accent">
              Request a Custom Quote
            </ActionButton>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.key}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-[0_10px_32px_-8px_rgba(7,29,57,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_46px_-12px_rgba(7,29,57,0.16)]"
                >
                  <div className="h-56 overflow-hidden bg-navy-900">
                    <img
                      src={card.img}
                      alt={card.alt}
                      width={1152}
                      height={864}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between px-6 pb-6">
                    <div>
                      <div className="relative z-10 -mt-7 mb-3.5 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 shadow-md ring-4 ring-white transition-colors group-hover:bg-brand-blue group-hover:text-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-navy-900">{card.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-500 sm:text-base">
                        {card.desc}
                      </p>
                    </div>
                    <ActionButton
                      type="button"
                      onClick={() => setModalKey(card.key)}
                      variant="card"
                      className="mt-5"
                    >
                      Learn More
                    </ActionButton>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE GSS? + UPLOADED 3-OFFICER GSS TEAM COLLAGE */}
      <section id="why-gss" className="border-y border-navy-900/8 bg-white py-16 lg:py-24">
        <div className="site-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div>
                <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                  <span className="h-0.5 w-6 rounded-full bg-gold-500" aria-hidden="true" />
                  About GSS &amp; Our Promise
                </span>
                <h2 className="font-display text-3xl font-bold leading-tight text-navy-900 sm:text-4xl lg:text-5xl">
                  Why Choose GSS?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-500">
                  We combine disciplined security personnel, structured facility management, and
                  active supervision under one coordinated management structure — built on integrity
                  and accountability.
                </p>
              </div>

              <ul className="space-y-3.5">
                {[
                  ['Integrated Coordination:', 'Security and facility teams aligned under a unified operating structure.'],
                  ['Site-Specific Planning:', 'Post orders, manpower rosters, and schedules tailored to your property.'],
                  ['Operational Discipline:', 'Checklists, attendance records, shift handovers, and planned inspections.'],
                  ['Clear Communication & Escalation:', 'Defined contacts and structured reporting formats for management & RWAs.'],
                  ['Scalable Service Model & Reviews:', 'Scope adapts with occupancy alongside periodic reviews and CAPA tracking.'],
                ].map(([label, text]) => (
                  <li key={label} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div className="text-sm leading-relaxed sm:text-base">
                      <span className="font-bold text-navy-900">{label}</span>{' '}
                      <span className="text-ink-500">{text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Uploaded Image 4: 3 GSS-Uniformed Personnel (Female Officer + Fire Drill Team) */}
            <div className="flex justify-center lg:col-span-6">
              <div className="relative w-full max-w-[520px]">
                <img
                  src="/assets/cutouts/gss-team-collage.webp"
                  alt="GSS uniformed female security officer and two GSS fire safety drill officers"
                  width={1000}
                  height={927}
                  loading="lazy"
                  className="h-auto w-full object-contain drop-shadow-[0_18px_38px_rgba(3,34,81,0.14)]"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 rounded-3xl border border-white/10 bg-[#071D39] px-6 py-7 text-white shadow-xl sm:px-9">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Layers, title: 'Single-Point', sub: 'Integrated Coordination' },
                { icon: ClipboardCheck, title: 'Site-Specific', sub: 'SOPs & Post Orders' },
                { icon: Eye, title: 'Active Oversight', sub: 'Planned Site Inspections' },
                { icon: MapPin, title: 'Bengaluru HQ', sub: 'Karnataka & Regional Reach' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold-500/30 bg-brand-blue/25 text-gold-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-base font-bold text-white sm:text-lg">{item.title}</div>
                      <div className="text-xs text-slate-300 sm:text-sm">{item.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. QRT PROTOCOL — AUTO-ANIMATED 6-STAGE ESCALATION WITH PRE-HOVER GOLD BORDER */}
      <section id="qrt" className="py-16 lg:py-24">
        <div className="site-container">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#041226] p-6 text-white shadow-2xl sm:p-10 lg:p-12">

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  Quick Response Team (QRT) Support
                </span>
                <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  Responsive Support When It Matters.
                </h2>
                <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                  GSS can propose a Quick Response Team arrangement for eligible sites where the
                  client&rsquo;s risk assessment and operating plan justify a dedicated
                  rapid-response function.
                </p>
                <ul className="grid gap-3 text-sm text-slate-100 sm:grid-cols-2 sm:text-base">
                  {[
                    'Designated response personnel (on-site or nearby)',
                    'Approved incident communication channels',
                    'Initial scene observation & safe access assistance',
                    'Police, fire & ambulance service liaison',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-400" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl border border-gold-500/35 bg-[#041226]/80 p-4 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  <strong className="text-gold-400">Important Operating Principle:</strong> QRT is a
                  support and coordination service, not a substitute for police, ambulance,
                  firefighting, or statutory emergency responders. No guaranteed response time is
                  implied; actual arrangements are confirmed in the executed service agreement.
                </div>
              </div>

              <div className="flex flex-col items-center justify-center py-4 lg:col-span-5">
                <QRTProtocolOrb
                  activeIndex={qrtActive}
                  onSelect={(idx) => {
                    setQrtActive(idx);
                    setQrtPlaying(false);
                  }}
                />
              </div>
            </div>

            {/* Animated Signal Progress Bar + Play/Pause Control */}
            <div className="relative z-10 mt-10 border-t border-white/15 pt-7">
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-400">
                  6-Stage Escalation Flow
                </p>
                <button
                  type="button"
                  onClick={() => setQrtPlaying((p) => !p)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-gold-500/45 bg-white/5 px-3.5 py-1 text-xs font-bold text-gold-400 hover:bg-white/10"
                >
                  {qrtPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{qrtPlaying ? 'Pause' : 'Play'}</span>
                </button>
              </div>

              <div className="relative mb-5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                <motion.div
                  animate={{ width: `${((qrtActive + 1) / QRT_STEPS.length) * 100}%` }}
                  transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
                  className="h-full rounded-full bg-gold-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
                {QRT_STEPS.map((s, idx) => {
                  const active = idx === qrtActive;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => {
                        setQrtActive(idx);
                        setQrtPlaying(false);
                      }}
                      className={`relative rounded-2xl border p-4 text-left transition-all duration-300 ${
                        active
                          ? 'scale-[1.03] border-gold-400 bg-[#0D2E5E] shadow-[0_0_26px_rgba(242,184,45,0.28)]'
                          : 'border-gold-500/45 bg-[#092042]/90 hover:border-gold-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gold-400">{s.step}</span>
                        <span
                          className={`h-2.5 w-2.5 rounded-full transition-all ${
                            active
                              ? 'scale-125 bg-gold-400 shadow-[0_0_10px_#F2B82D]'
                              : 'bg-gold-500/40'
                          }`}
                        />
                      </div>
                      <div className="mt-1.5 font-display text-sm font-bold tracking-wider text-white">
                        {s.label}
                      </div>
                      <p className="mt-1 text-xs leading-snug text-slate-200">{s.detail}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RESIDENTIAL COMMUNITIES — INTERACTIVE CAPABILITY TABS UI COMPONENT */}
      <section id="apartment-management" className="border-y border-navy-900/8 bg-white py-16 lg:py-24">
        <div className="site-container">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                <span className="h-0.5 w-6 rounded-full bg-gold-500" aria-hidden="true" />
                Residential Communities
              </span>
              <h2 className="font-display text-3xl font-bold leading-tight text-navy-900 sm:text-4xl lg:text-5xl">
                Complete Care for Better-Managed Communities.
              </h2>
            </div>
            <ActionButton
              href="#contact"
              variant="accent"
              onClick={(e) => {
                e.preventDefault();
                setProperty('Apartment / Gated Community');
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Request RWA Proposal
            </ActionButton>
          </div>

          {/* Interactive Tab Switcher */}
          <div
            role="tablist"
            aria-label="Residential community capabilities"
            className="mb-7 flex flex-wrap gap-2"
          >
            {RESIDENTIAL_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = tab.id === resTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setResTabId(tab.id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold transition-all ${
                    active
                      ? 'border-navy-900 bg-navy-900 text-gold-400 shadow-md'
                      : 'border-navy-900/15 bg-surface-bg text-ink-700 hover:border-brand-blue'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mb-14 grid items-stretch gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-navy-900/5 shadow-lg lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentResTab.id}
                  src={currentResTab.img}
                  alt={currentResTab.alt}
                  width={1344}
                  height={756}
                  initial={{ opacity: 0.3, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                  className="aspect-[16/10] h-full w-full object-cover object-top"
                />
              </AnimatePresence>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-brand-blue/20 bg-brand-blue-soft/65 p-6 sm:p-8 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentResTab.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="inline-block rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-400">
                    {currentResTab.label}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-navy-900">
                    {currentResTab.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                    {currentResTab.desc}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-navy-900/10 pt-4">
                    {currentResTab.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2.5 text-sm font-semibold text-navy-900">
                        <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-brand-blue" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
              <ActionButton
                type="button"
                variant="accent"
                fullWidth
                className="mt-6"
                onClick={() => prefillService('Apartment & Facility Management')}
              >
                Request Community Proposal
              </ActionButton>
            </div>
          </div>

          {/* 4 Specialised Facility Solutions */}
          <div id="solutions" className="pt-4">
            <div className="mb-8">
              <h3 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl lg:text-4xl">
                Specialised Facility Solutions
              </h3>
              <p className="mt-1.5 text-sm text-ink-500 sm:text-base">
                Structured programmes backed by checklists, safe procedures, and competent technicians.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SPECIALISED_SOLUTIONS.map((sol) => (
                <div
                  key={sol.title}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="h-44 overflow-hidden bg-navy-900">
                    <img
                      src={sol.img}
                      alt={sol.alt}
                      width={1152}
                      height={864}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h4 className="font-display text-lg font-bold text-navy-900">{sol.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-500">{sol.desc}</p>
                    </div>
                    <ActionButton
                      type="button"
                      onClick={() => setModalKey(sol.key)}
                      variant="card"
                      size="sm"
                      className="mt-5"
                    >
                      View Scope
                    </ActionButton>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 rounded-xl border border-brand-blue/25 bg-brand-blue-soft/80 px-5 py-4 text-xs leading-relaxed text-ink-700 sm:text-sm">
              <strong>Technical Competency Notice:</strong> Technical works are performed only by
              suitably competent personnel. High-risk electrical, STP, water-treatment, and other
              regulated activities are subject to relevant qualifications, permits, safety
              procedures, and specialist approvals.
            </p>
          </div>
        </div>
      </section>

      {/* 8. INDUSTRIES WE SERVE — STYLED SEGMENTED BUTTONS + ACTIONABLE CARDS */}
      <section id="industries" className="py-16 lg:py-24">
        <div className="site-container">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                <span className="h-0.5 w-6 rounded-full bg-gold-500" aria-hidden="true" />
                Sectors &amp; Environments
              </span>
              <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl">
                Industries We Serve
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter industries">
              {INDUSTRY_CATS.map(({ key, label, count }) => {
                const active = industryCat === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setIndustryCat(key)}
                    className={`relative inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                      active
                        ? 'border-navy-900 bg-navy-900 text-gold-400 shadow-md'
                        : 'border-navy-900/15 bg-white text-ink-700 hover:border-brand-blue hover:bg-brand-blue-soft/50'
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        active ? 'bg-gold-500/20 text-gold-400' : 'bg-surface-bg text-ink-500'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleIndustries.map((ind) => {
              const Icon = ind.icon;
              return (
                <article
                  key={ind.title}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-44 overflow-hidden bg-navy-900">
                    <img
                      src={ind.img}
                      alt={ind.title}
                      width={1152}
                      height={864}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-[#071D39]/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-400 backdrop-blur-sm">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {ind.cat}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-lg font-bold leading-snug text-navy-900">
                        {ind.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-500">{ind.desc}</p>
                    </div>
                    <div className="mt-5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setProperty(ind.title.split('&')[0].trim());
                          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-3 text-xs font-bold text-white transition-colors hover:bg-brand-blue"
                      >
                        <span>Request Quote</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. HOW WE START — INTERACTIVE 5-STEP MOBILISATION STEPPER + COMPLIANCE */}
      <section id="compliance" className="border-y border-navy-900/8 bg-white py-16 lg:py-24">
        <div className="site-container space-y-14">
          <div>
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                <span className="h-0.5 w-6 rounded-full bg-gold-500" aria-hidden="true" />
                How We Start
              </span>
              <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl">
                Our Five-Step Mobilisation Process
              </h2>
            </div>

            {/* Interactive Step Progress Bar */}
            <div className="mb-5 hidden h-1.5 w-full overflow-hidden rounded-full bg-slate-200 lg:block">
              <motion.div
                animate={{ width: `${((processStep + 1) / WORKING_PROCESS.length) * 100}%` }}
                transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                className="h-full rounded-full bg-navy-900"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {WORKING_PROCESS.map((item, idx) => {
                const active = idx === processStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setProcessStep(idx)}
                    className={`rounded-2xl border p-5 text-left transition-all ${
                      active
                        ? 'border-navy-900 bg-navy-900 text-white shadow-xl'
                        : 'border-navy-900/10 bg-surface-bg text-navy-900 hover:border-brand-blue/50'
                    }`}
                  >
                    <span
                      className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl font-display text-sm font-bold ${
                        active ? 'bg-gold-500 text-navy-950' : 'bg-navy-900 text-gold-400'
                      }`}
                    >
                      {item.step}
                    </span>
                    <h3 className="font-display text-base font-bold uppercase">{item.title}</h3>
                    <p className={`mt-1.5 text-sm leading-relaxed ${active ? 'text-slate-200' : 'text-ink-500'}`}>
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-brand-blue/25 bg-brand-blue-soft/75 px-5 py-4 sm:flex-row sm:items-center">
              <div className="text-sm text-navy-900">
                <strong className="uppercase tracking-wide text-brand-blue">
                  Step {WORKING_PROCESS[processStep].step} Deliverable:
                </strong>{' '}
                {PROCESS_DELIVERABLES[processStep]}
              </div>
              <ActionButton href="#contact" variant="accent" size="sm">
                Start Now
              </ActionButton>
            </div>
          </div>

          <div>
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                  <span className="h-0.5 w-6 rounded-full bg-gold-500" aria-hidden="true" />
                  Responsible Operations
                </span>
                <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                  People, Quality &amp; Statutory Compliance
                </h2>
              </div>
              <span className="rounded-xl border border-brand-blue/20 bg-brand-blue-soft px-4 py-2 text-xs font-bold text-navy-900 sm:text-sm">
                Quality Cycle: PLAN &rarr; DEPLOY &rarr; SUPERVISE &rarr; REVIEW &rarr; IMPROVE
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="space-y-3 rounded-2xl border border-navy-900/10 bg-surface-bg p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900">Workforce &amp; Supervision</h3>
                <ul className="space-y-2 text-sm text-ink-500">
                  <li>&bull; Role-based personnel selection &amp; verification as required</li>
                  <li>&bull; Site orientation, written post orders &amp; SOPs</li>
                  <li>&bull; Daily attendance checks &amp; planned supervisory visits</li>
                  <li>&bull; Periodic training refreshers on safety &amp; courtesy</li>
                </ul>
              </div>

              <div className="space-y-3 rounded-2xl border border-navy-900/10 bg-surface-bg p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <Scale className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900">Compliance Commitment</h3>
                <ul className="space-y-2 text-sm text-ink-500">
                  <li>&bull; Applicable PSARA requirements for private security</li>
                  <li>&bull; Labour-law, minimum wage &amp; working-hour obligations</li>
                  <li>&bull; Applicable EPF, ESI, GST &amp; statutory documentation</li>
                  <li>&bull; Workplace health, safety, PPE &amp; incident logging</li>
                </ul>
              </div>

              <div className="space-y-3 rounded-2xl border border-navy-900/10 bg-surface-bg p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900">Service Reach from Bengaluru</h3>
                <p className="text-sm leading-relaxed text-ink-500">{COMPANY.serviceReachCopy}</p>
              </div>
            </div>

            <p className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-ink-500 sm:text-sm">
              <strong>Transparent Representation:</strong> {COMPANY.transparencyDisclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS — WITH RIGHT-SIDE PHOTO & SUPPORT CARD */}
      <section id="faq" className="py-16 lg:py-24">
        <div className="site-container">
          <div className="mb-10 max-w-2xl">
            <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
              <span className="h-0.5 w-6 rounded-full bg-gold-500" aria-hidden="true" />
              Common Questions
            </span>
            <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span className="flex items-center gap-3">
                        <span className="shrink-0 rounded-lg bg-brand-blue-soft px-2.5 py-1 font-display text-xs font-bold text-brand-blue">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-sm font-bold text-navy-900 sm:text-base">
                          {item.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-brand-blue transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="px-5 pb-5 text-sm leading-relaxed text-ink-500 sm:px-6 sm:pl-[4.5rem]">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right-side FAQ Visual + Direct Help Card */}
            <aside className="space-y-5 lg:sticky lg:top-28 lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-lg">
                <img
                  src="/assets/services/core-qrt.webp"
                  alt="Two uniformed GSS QRT officers coordinating site enquiries and monitoring"
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
                <div className="space-y-4 p-6">
                  <h3 className="font-display text-xl font-bold text-navy-900">
                    Need help planning your site?
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-500">
                    Speak directly with our Bengaluru team to discuss staffing, shifts, post
                    orders, or integrated facility care for your property.
                  </p>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={COMPANY.phoneHref}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-bold text-white hover:bg-brand-blue"
                    >
                      <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                      <span>Call GSS</span>
                    </a>
                    <a
                      href={COMPANY.emailHref}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-navy-900/15 px-4 text-sm font-bold text-navy-900 hover:bg-brand-blue-soft"
                    >
                      <Mail className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                      <span>Email Us</span>
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 11. DARK NAVY BOTTOM CTA BANNER */}
      <section className="pb-14">
        <div className="site-container">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#041226] text-white shadow-2xl">
            <img
              src="/assets/backgrounds/cta-campus.webp"
              alt=""
              width={1344}
              height={756}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-[#041226]/88" />

            <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
              <div className="space-y-4 p-7 sm:p-10 lg:col-span-7 lg:p-12">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                  {COMPANY.primaryTagline}
                </span>
                <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  Let&rsquo;s Build a Safer, Better-Run Workplace Together.
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  Tell us about your apartment community, office campus, factory, or commercial
                  property. Our Bengaluru team can schedule a site assessment and prepare a
                  customised service proposal.
                </p>
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                  <a
                    href="#contact"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#1E75C0] sm:text-base"
                  >
                    <span>Talk to Our Team</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400 sm:text-base"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call {COMPANY.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="relative h-64 sm:h-72 lg:col-span-5 lg:h-full lg:min-h-[300px]">
                <img
                  src="/assets/hero/hero-security.webp"
                  alt="GSS uniformed security officer ready to safeguard your premises"
                  width={1344}
                  height={756}
                  loading="lazy"
                  className="h-full w-full object-cover object-[72%_20%]"
                />
                <div className="absolute inset-0 bg-[#071D39]/40" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. CONTACT & VALIDATED FORM — BALANCED WITH OFFICE IMAGE CARD (NO EMPTY SPACE) */}
      <section id="contact" className="border-t border-navy-900/8 bg-surface-bg py-16 lg:py-24">
        <div className="site-container grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="space-y-6 rounded-3xl bg-[#071D39] p-6 text-white shadow-xl sm:p-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                  Contact GSS
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-bold sm:text-3xl">
                  Bengaluru Head Office
                </h2>
              </div>

              <div className="space-y-5 text-sm sm:text-base">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-400">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Address</div>
                    <p className="mt-1 leading-relaxed text-slate-100">{COMPANY.fullAddress}</p>
                    <ActionButton
                      href={COMPANY.mapsUrl}
                      external
                      variant="gold"
                      size="sm"
                      className="mt-3"
                      icon={<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
                    >
                      Google Maps Directions
                    </ActionButton>
                  </div>
                </div>

                <a href={COMPANY.phoneHref} className="flex items-center gap-3 hover:text-gold-400">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-400">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Phone</div>
                    <div className="font-bold">{COMPANY.phoneDisplay}</div>
                  </div>
                </a>

                <a href={COMPANY.emailHref} className="flex items-center gap-3 hover:text-gold-400">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-400">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 break-all">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</div>
                    <div className="font-semibold">{COMPANY.email}</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Fills space under contact card cleanly with campus image + consultation notes */}
            <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-sm">
              <img
                src="/assets/services/core-security.webp"
                alt="Uniformed GSS security guard at a modern Bengaluru corporate lobby"
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-blue">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>Site Assessment</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy-900">
                    Customised On-Site Walkthrough
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                    Share your address and service priorities. Our team visits your site to prepare
                    a tailored staffing plan, scope of work, and transparent proposal.
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-navy-900">
                  {COMPANY.secondaryTagline}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="h-full rounded-3xl border border-navy-900/10 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Request a Site Assessment
              </h3>
              <p className="mt-1.5 mb-6 text-sm text-ink-500 sm:text-base">
                Fill in your site requirements below to prepare a verified enquiry directly for the GSS team.
              </p>

              <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cf-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900">
                      Full Name *
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-slate-300 bg-surface-bg px-4 py-3 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 sm:text-base"
                    />
                    {errors.name && <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="cf-company" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900">
                      Company / Association
                    </label>
                    <input
                      id="cf-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organisation or RWA name"
                      className="w-full rounded-xl border border-slate-300 bg-surface-bg px-4 py-3 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 sm:text-base"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cf-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900">
                      Email Address *
                    </label>
                    <input
                      id="cf-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-slate-300 bg-surface-bg px-4 py-3 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 sm:text-base"
                    />
                    {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="cf-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900">
                      Phone Number *
                    </label>
                    <input
                      id="cf-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-xl border border-slate-300 bg-surface-bg px-4 py-3 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 sm:text-base"
                    />
                    {errors.phone && <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cf-property" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900">
                      Property / Industry Type *
                    </label>
                    <select
                      id="cf-property"
                      value={property}
                      onChange={(e) => setProperty(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-surface-bg px-4 py-3 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 sm:text-base"
                    >
                      <option value="">Select property type...</option>
                      <option value="Apartment / Gated Community">Apartment / Gated Community</option>
                      <option value="Corporate Office / IT Park">Corporate Office / IT Park</option>
                      <option value="Industrial / Factory">Industrial / Factory</option>
                      <option value="Warehouse / Logistics">Warehouse / Logistics</option>
                      <option value="Hospital / Healthcare">Hospital / Healthcare</option>
                      <option value="School / Educational Institution">School / Educational Institution</option>
                      <option value="Retail / Commercial">Retail / Commercial</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.property && <p className="mt-1 text-xs font-medium text-red-600">{errors.property}</p>}
                  </div>
                  <div>
                    <LocationAutocomplete
                      id="cf-location"
                      label="Site Location *"
                      value={location}
                      onChange={setLocation}
                      placeholder="Type area (e.g., KR, Wh...)"
                      variant="form"
                    />
                    {errors.location && <p className="mt-1 text-xs font-medium text-red-600">{errors.location}</p>}
                  </div>
                </div>

                <fieldset>
                  <legend className="mb-2 block text-xs font-bold uppercase tracking-wider text-navy-900">
                    Required Services (Select all that apply) *
                  </legend>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {SERVICE_CHECKBOXES.map((srv) => {
                      const checked = services.includes(srv);
                      return (
                        <label
                          key={srv}
                          className={`flex min-h-[46px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                            checked
                              ? 'border-navy-900 bg-brand-blue-soft font-semibold text-navy-900'
                              : 'border-slate-200 bg-surface-bg hover:border-brand-blue'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(srv)}
                            className="h-4.5 w-4.5 accent-navy-900"
                          />
                          <span>{srv}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.services && <p className="mt-1 text-xs font-medium text-red-600">{errors.services}</p>}
                </fieldset>

                <div>
                  <label htmlFor="cf-message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900">
                    Site Details &amp; Message *
                  </label>
                  <textarea
                    id="cf-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your shift needs, property size, or preferred site visit date..."
                    className="w-full rounded-xl border border-slate-300 bg-surface-bg px-4 py-3 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 sm:text-base"
                  />
                  {errors.message && <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>}
                </div>

                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                />

                <TurnstileWidget
                  onVerify={(token) => {
                    setTurnstileToken(token);
                    setTurnstileError(undefined);
                  }}
                  onExpire={() => setTurnstileToken('')}
                  onError={(code) =>
                    setTurnstileError(code ? formatTurnstileError(code) : undefined)
                  }
                  resetSignal={turnstileReset}
                  errorMessage={turnstileError}
                />

                <div className="flex flex-col justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-navy-900 px-7 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-brand-blue disabled:opacity-65 sm:text-base"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-gold-400" aria-hidden="true" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Site Assessment Request</span>
                        <ArrowRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <span className="text-xs text-ink-500 sm:text-sm">
                    Sent securely to <strong>{COMPANY.email}</strong>
                  </span>
                </div>
              </form>

              {sentSuccess && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 space-y-2 rounded-2xl border border-emerald-600/35 bg-emerald-50 p-5"
                >
                  <h4 className="flex items-center gap-2 font-display text-lg font-bold text-emerald-900">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                    <span>Enquiry Sent Successfully</span>
                  </h4>
                  <p className="text-sm leading-relaxed text-emerald-900/90">
                    Your site assessment request has been emailed directly to{' '}
                    <strong>{COMPANY.email}</strong>. Our Bengaluru team will contact you shortly.
                  </p>
                </div>
              )}

              {!sentSuccess && sendError && dispatchInfo && (
                <div
                  role="alert"
                  className="mt-6 space-y-3 rounded-2xl border border-amber-500/40 bg-amber-50 p-5"
                >
                  <h4 className="font-display text-lg font-bold text-navy-900">
                    Automatic delivery unavailable — fallback ready
                  </h4>
                  <p className="text-sm leading-relaxed text-ink-700">
                    {sendError} Open the pre-filled email below or copy the enquiry text directly to{' '}
                    <strong>{COMPANY.email}</strong>.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={dispatchInfo.mailto}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy-900 px-4 py-2 text-sm font-bold text-white hover:bg-brand-blue"
                    >
                      <Mail className="h-4 w-4 text-gold-400" aria-hidden="true" />
                      <span>Open Pre-Filled Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-navy-900/25 bg-white px-4 py-2 text-sm font-semibold text-navy-900 hover:border-navy-900"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Enquiry Text</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE DETAIL MODAL (Safe React JSX — zero innerHTML) */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-[#041226]/75 backdrop-blur-sm"
            onClick={() => setModalKey(null)}
          />
          <div className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-navy-900/10 bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                  {activeModal.eyebrow}
                </span>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-navy-900 sm:text-3xl"
                >
                  {activeModal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalKey(null)}
                aria-label="Close dialog"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-bg text-navy-900 hover:bg-brand-blue-soft"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-ink-500 sm:text-base">
              {activeModal.description}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-700 sm:text-base">
              {activeModal.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl border border-brand-blue/25 bg-brand-blue-soft p-3.5 text-xs leading-relaxed text-ink-700 sm:text-sm">
              {activeModal.note}
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() => setModalKey(null)}
                className="min-h-[44px] rounded-xl border border-slate-300 px-5 py-2 text-sm font-semibold text-ink-700 hover:bg-slate-50"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setModalKey(null)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy-900 px-5 py-2 text-sm font-bold text-white hover:bg-brand-blue"
              >
                <span>Request Site Assessment</span>
                <ArrowRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

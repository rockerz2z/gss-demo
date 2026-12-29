export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName:
    | 'ShieldCheck'
    | 'Building2'
    | 'Home'
    | 'Wrench'
    | 'Radio'
    | 'Trees'
    | 'Sparkles';
  highlights: string[];
  detailedSections: {
    heading: string;
    items: string[];
  }[];
  note?: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  summary: string;
  supportFocus: string[];
  image: string;
  imageAlt: string;
  iconName:
    | 'Home'
    | 'Building2'
    | 'Factory'
    | 'Warehouse'
    | 'HeartPulse'
    | 'GraduationCap'
    | 'ShoppingBag'
    | 'Hotel';
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const COMPANY = {
  name: 'GSS Security and Facility Management Services',
  shortName: 'GSS',
  primaryTagline: 'YOUR SAFETY, OUR PRIORITY.',
  secondaryTagline: 'SECURE • MANAGE • EXCEL',
  brandStatement: 'ONE PARTNER. MULTIPLE SOLUTIONS.',
  heroSupporting: 'Integrated Protection. Smarter Facilities. Stronger Businesses.',
  heroDescription:
    'Professional security and workplace support services designed around your people, property and operations.',
  addressLine1: 'No 20, Ground Floor, S R Layout,',
  addressLine2: 'Basavanapura Main Road, K R Puram,',
  addressLine3: 'Bengaluru, Karnataka – 560036',
  fullAddress:
    'No 20, Ground Floor, S R Layout, Basavanapura Main Road, K R Puram, Bengaluru, Karnataka – 560036',
  phoneDisplay: '+91 84313 80657',
  phoneHref: 'tel:+918431380657',
  email: 'gss.security18@gmail.com',
  emailHref: 'mailto:gss.security18@gmail.com',
  website: 'https://www.gsssecurityindia.com/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=No+20,+Ground+Floor,+S+R+Layout,+Basavanapura+Main+Road,+K+R+Puram,+Bengaluru,+Karnataka+560036',
  city: 'Bengaluru',
  state: 'Karnataka',
  country: 'India',
  serviceVision: 'Karnataka • South India • Pan-India expansion',
  serviceReachCopy:
    'GSS is based in Bengaluru and is positioned to develop its service presence from Karnataka towards other parts of South India and, subject to applicable approvals and operational readiness, additional locations across India.',
  purpose:
    'To deliver responsive, disciplined and customer-focused services that strengthen safety, support day-to-day operations and contribute to a better workplace experience.',
  vision:
    'To grow as a trusted security and integrated facility management partner, recognised for professionalism, accountability, service quality and long-term client relationships.',
  mission:
    'To deliver reliable security and facility solutions through suitable manpower, structured operating procedures, responsive supervision, ethical business practices and continuous improvement.',
  promise:
    'We work towards dependable service delivery through disciplined personnel, site-specific procedures, active supervision and transparent communication.',
  commitment:
    'To listen carefully, plan responsibly, communicate transparently and work continuously to meet the agreed service standards.',
  transparencyDisclaimer:
    'GSS does not claim any licence, certification, client relationship, insurance cover or statutory approval unless it has been obtained and can be verified. Actual services, manpower, response commitments, technical scope, licences, statutory responsibilities and commercial terms are confirmed in a site-specific proposal and service agreement.',
} as const;

export const CORE_VALUES = [
  {
    title: 'Integrity',
    description: 'Honest, ethical and transparent conduct in all business dealings.',
  },
  {
    title: 'Discipline',
    description: 'Punctuality, professional behaviour and adherence to site procedures.',
  },
  {
    title: 'Responsibility',
    description: 'Ownership of assigned duties, reporting and follow-through.',
  },
  {
    title: 'Customer Focus',
    description: 'Listening to clients and responding to their operational priorities.',
  },
  {
    title: 'Safety',
    description: 'Promoting safe work practices and prevention-first operations.',
  },
  {
    title: 'Improvement',
    description: 'Using inspections, feedback and performance reviews to strengthen service.',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'security',
    number: '01',
    slug: 'security-services',
    path: '/services/security-services',
    title: 'Security Services',
    shortTitle: 'Security Services',
    tagline: 'Visible presence. Vigilant protection.',
    summary:
      'Manned guarding, access control, visitor management, patrolling, event security and CCTV observation support designed around your site risk profile.',
    description:
      'GSS develops security plans reflecting actual site risks, layouts, operating hours and people flow. Post orders, reporting lines and staffing levels are defined before deployment after a thorough site assessment.',
    image: '/assets/services/core-security.webp',
    imageAlt: 'Indian corporate security guard checking a visitor pass beside glass turnstiles',
    iconName: 'ShieldCheck',
    highlights: [
      'Manned guarding for agreed posts and duties',
      'Entry and exit management for employees, visitors & contractors',
      'Vehicle movement, material movement and gate registers',
      'Scheduled patrolling and perimeter observation',
      'Event screening, queue organisation and crowd observation',
      'CCTV observation and control-room coordination support',
    ],
    detailedSections: [
      {
        heading: 'Manned Guarding',
        items: [
          'Unarmed security guarding for agreed posts and duties.',
          'Armed guarding only where legally permitted and supported by required licences, authorisations and trained personnel.',
          'Reception, lobby, gate, perimeter and designated-area guarding.',
          'Day, night and round-the-clock shift deployment, subject to agreed staffing and service terms.',
          'Security supervisors, site in-charges and deployment coordination.',
        ],
      },
      {
        heading: 'Site Security Operations',
        items: [
          'Entry and exit control for employees, visitors, contractors and vendors.',
          'Vehicle movement, material movement and gate-register procedures.',
          'Patrolling, perimeter observation and suspicious-activity reporting.',
          'Key control, access-card protocols and visitor-pass management.',
          'Shift handover, daily occurrence records and escalation reports.',
        ],
      },
      {
        heading: 'Specialised Security Support',
        items: [
          'Electronic security coordination: CCTV observation and alarm escalation where client systems and authorised access are provided.',
          'Event and crowd management: entry screening, queue organisation and emergency-responder coordination.',
          'Industrial, warehouse, corporate, institutional and residential security procedures.',
          'Risk assessment reviews of access points, lighting, perimeter vulnerabilities and SOPs.',
        ],
      },
    ],
    note:
      'Security personnel operate within defined duties and legal authority. They are not a substitute for police, fire, medical or other statutory emergency services.',
  },
  {
    id: 'facility',
    number: '02',
    slug: 'housekeeping-services',
    path: '/services/housekeeping-services',
    title: 'Housekeeping & Facility Support',
    shortTitle: 'Housekeeping Services',
    tagline: 'Cleaner spaces. Better experiences.',
    summary:
      'Structured daily cleaning, washroom hygiene, common-area upkeep, deep cleaning, helpdesk coordination and supervisor inspections.',
    description:
      'GSS’s housekeeping programmes are built on site zoning, cleaning frequency, task allocation, supervision and inspection across apartments, offices, factories, hospitals, campuses, retail spaces and commercial buildings.',
    image: '/assets/services/core-housekeeping.webp',
    imageAlt: 'Two uniformed housekeeping staff maintaining a modern commercial marble lobby',
    iconName: 'Sparkles',
    highlights: [
      'Lobby, corridor, staircase and touchpoint cleaning',
      'Washroom hygiene and replenishment monitoring',
      'Lift-area, basement and parking upkeep',
      'Deep cleaning and periodic floor-care programmes',
      'Waste collection-point cleaning and segregation support',
      'Area-wise checklists and supervisor inspections',
    ],
    detailedSections: [
      {
        heading: 'Service Coverage',
        items: [
          'Daily cleaning of floors, lobbies, corridors, staircases and common touchpoints.',
          'Washroom cleaning, replenishment checks and hygiene monitoring.',
          'Glass, façade-accessible areas and internal partitions within safe access limits.',
          'Deep cleaning and periodic floor-care programmes.',
          'Office desks and work areas as authorised by the client.',
          'Parking areas, basements, lifts, clubhouses and amenity spaces.',
          'Waste collection-point cleaning, segregation support and consumable inventory monitoring.',
        ],
      },
      {
        heading: 'Quality Controls',
        items: [
          'Area-wise task checklists and documented cleaning schedules.',
          'Planned supervisor inspections and structured client feedback.',
          'Colour-coded tools and safe chemical-use procedures where applicable.',
          'PPE, equipment care and task-specific staff induction.',
          'Corrective action and re-inspection for any reported gaps.',
        ],
      },
    ],
  },
  {
    id: 'apartment',
    number: '03',
    slug: 'apartment-facility-management',
    path: '/services/apartment-facility-management',
    title: 'Apartment & Facility Management',
    shortTitle: 'Apartment Management',
    tagline: 'Complete care for better-managed communities.',
    summary:
      'End-to-end estate management for apartment associations and RWAs—combining security, housekeeping, technical maintenance, helpdesk and vendor coordination.',
    description:
      'GSS aims to be a single coordination partner for apartment associations, resident welfare associations, property managers and developers. We unite facility management, security and technical support under one site-specific plan.',
    image: '/assets/services/core-apartment.webp',
    imageAlt: 'Uniformed residential security guard at a gated Bengaluru apartment entrance',
    iconName: 'Home',
    highlights: [
      'Facility manager / estate manager as principal contact',
      'Gate operations, patrols and visitor/delivery protocols',
      'Housekeeping teams for lobbies, corridors and amenities',
      'Plumbing, electrical and STP operations coordination',
      'Helpdesk, complaint logging and status tracking',
      'Vendor coordination and monthly management reporting',
    ],
    detailedSections: [
      {
        heading: 'Single Facility Management Framework',
        items: [
          'Facility manager / estate manager as the principal coordination contact.',
          'Security guards, supervisors and main-gate management operations.',
          'Housekeeping teams for lobbies, corridors, staircases, amenities and common areas.',
          'Plumbing and electrical maintenance support.',
          'STP operations support and monitoring through trained, competent personnel.',
          'Swimming pool maintenance and water-quality coordination.',
          'Pest-control services through appropriately qualified providers.',
          'Gardening, landscaping and outdoor-area upkeep.',
          'Helpdesk, complaint logging, vendor coordination and management reporting.',
        ],
      },
      {
        heading: 'Daily Operations Focus',
        items: [
          'Manpower planning, attendance tracking, vendor follow-up and association communication.',
          'Logging service requests, assigning tasks, tracking closure and maintaining complaint registers.',
          'Monitoring cleanliness and presentation of entrance areas, clubhouses, parking and shared amenities.',
          'Exact staffing pattern, frequencies, consumables and service levels finalised after property assessment.',
        ],
      },
    ],
  },
  {
    id: 'technical',
    number: '04',
    slug: 'technical-engineering-services',
    path: '/services/technical-engineering-services',
    title: 'Technical & Engineering Services',
    shortTitle: 'Technical & Engineering',
    tagline: 'Keeping your facilities running.',
    summary:
      'Preventive care and responsive support for electrical systems, plumbing, STP operations, pumps, motors and general building maintenance.',
    description:
      'Technical maintenance programmes are structured to protect building assets and support day-to-day continuity using asset registers, maintenance calendars, work orders and service histories.',
    image: '/assets/services/core-technical.webp',
    imageAlt: 'Facility maintenance technician inspecting commercial switchgear and pump systems',
    iconName: 'Wrench',
    highlights: [
      'Plumbing inspections, leaks and fixture repairs',
      'Common-area electrical checks and lighting upkeep',
      'STP operation monitoring and testing coordination',
      'Pump, motor, tank and water-system support',
      'Minor civil repairs and building maintenance',
      'Preventive maintenance calendars and work orders',
    ],
    detailedSections: [
      {
        heading: 'Core Technical Capabilities',
        items: [
          'Plumbing services: routine inspections, leak reporting, tap and fixture repairs, drainage and pump-room coordination.',
          'Electrical services: lighting and fixture maintenance, common-area checks, complaint response and electrical-room coordination.',
          'STP services: scheduled operation monitoring, basic log maintenance, plant housekeeping and statutory testing coordination.',
          'Pump, motor and water systems: monitoring tanks, pumps, motors and planned service visits.',
          'Building maintenance: minor civil repairs, doors, locks, fittings, touch-ups and specialist contractor coordination.',
          'Preventive maintenance planning: asset registers (where provided), calendars, work orders and pending-work tracking.',
        ],
      },
    ],
    note:
      'Technical works are performed only by suitably competent personnel. High-risk electrical, STP, water-treatment and other regulated work is subject to relevant qualifications, permits, safety procedures and specialist approvals.',
  },
  {
    id: 'qrt',
    number: '05',
    slug: 'quick-response-team',
    path: '/services/quick-response-team',
    title: 'Quick Response Team (QRT)',
    shortTitle: 'Quick Response Team',
    tagline: 'Responsive support when it matters.',
    summary:
      'A coordinated response layer for eligible sites covering incident acknowledgement, site attendance under agreed terms, escalation and reporting.',
    description:
      'GSS can propose a Quick Response Team arrangement for eligible sites where the client’s risk assessment and operating plan justify a dedicated rapid-response function. Scope, staffing, equipment and escalation protocols are agreed in advance.',
    image: '/assets/services/core-qrt.webp',
    imageAlt: 'Two Quick Response Team officers coordinating via radio and CCTV monitors',
    iconName: 'Radio',
    highlights: [
      'Designated response personnel and deployment model',
      'Incident alert receipt via approved channels',
      'Attendance under agreed service arrangements',
      'Initial observation and safe access-control support',
      'Coordination with police, fire and ambulance services',
      'Structured incident logging and post-incident reporting',
    ],
    detailedSections: [
      {
        heading: 'QRT Service Elements',
        items: [
          'Designated response personnel with an agreed on-site or nearby deployment model.',
          'Incident alert receipt and acknowledgement through approved communication channels.',
          'Attendance to reported site incidents within the agreed service area and operating conditions.',
          'Initial scene observation, safe isolation or access-control assistance where appropriate, and escalation to the client’s response lead.',
          'Coordination with police, fire, ambulance and other statutory emergency services when required.',
          'Incident logging, response records and post-incident reporting.',
        ],
      },
      {
        heading: 'Typical Use Cases',
        items: [
          'Security alarm or intrusion alerts.',
          'Disturbance, unauthorised access or urgent gate support.',
          'Medical or safety incidents requiring immediate escalation and coordination.',
          'Fire alarm support, evacuation assistance and emergency-service access facilitation.',
          'Critical facility incidents requiring prompt site attendance.',
        ],
      },
    ],
    note:
      'QRT is a support and coordination service, not a substitute for statutory emergency responders or specialist medical, firefighting or law-enforcement functions. No guaranteed response time is implied; service levels are documented in the client agreement.',
  },
  {
    id: 'amenities',
    number: '06',
    slug: 'amenities-outdoor-services',
    path: '/services/amenities-outdoor-services',
    title: 'Amenities & Outdoor Services',
    shortTitle: 'Amenities & Outdoor',
    tagline: 'Every detail of your property matters.',
    summary:
      'Swimming pool upkeep, pest-control coordination, gardening, landscaping, waste and sanitation support, and pantry assistance.',
    description:
      'GSS prepares practical frequency charts and checklists for shared amenities and outdoor spaces, aligned to property rules, manufacturer guidance and applicable environmental and safety requirements.',
    image: '/assets/services/core-amenities.webp',
    imageAlt: 'Uniformed landscaping staff caring for greenery beside a residential swimming pool',
    iconName: 'Trees',
    highlights: [
      'Swimming pool cleaning and water-quality coordination',
      'Pest-control scheduling with qualified providers',
      'Lawn care, pruning, watering and landscape presentation',
      'Waste collection-point upkeep and segregation support',
      'Pantry upkeep and meeting/clubhouse readiness',
    ],
    detailedSections: [
      {
        heading: 'Shared Spaces & Support Coverage',
        items: [
          'Swimming pool maintenance: routine cleaning, filtration-system observation, water-quality testing coordination and logs. Chemical handling must be performed by trained personnel using approved procedures.',
          'Pest-control services: preventive plans, inspection scheduling, complaint response and coordination with appropriately licensed or qualified operators.',
          'Gardening and landscaping: lawn care, pruning, watering, plant-health monitoring, seasonal planting and garden waste management.',
          'Waste and sanitation support: collection-point upkeep, segregation support, bin cleaning, odour control and coordination with authorised waste handlers.',
          'Pantry and hospitality support: pantry upkeep, refreshment assistance, meeting or clubhouse readiness and agreed hospitality tasks.',
        ],
      },
    ],
  },
];

export const QRT_STEPS = [
  { step: '01', label: 'ALERT', detail: 'Notification via approved site channel' },
  { step: '02', label: 'ACKNOWLEDGE', detail: 'Immediate logging by response lead' },
  { step: '03', label: 'ATTEND', detail: 'Attendance per agreed arrangement' },
  { step: '04', label: 'ASSESS', detail: 'Initial scene check & safe access support' },
  { step: '05', label: 'ESCALATE', detail: 'Client lead & statutory emergency coordination' },
  { step: '06', label: 'REPORT', detail: 'Documented incident log & review' },
] as const;

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'apartments',
    title: 'Apartments & Gated Communities',
    summary: 'Integrated estate management, security, housekeeping, technical maintenance and amenities.',
    supportFocus: ['Estate manager coordination', 'Main-gate & visitor protocols', 'Common-area & amenity upkeep'],
    image: '/assets/services/core-apartment.webp',
    imageAlt: 'Uniformed residential security guard at a gated Bengaluru apartment community',
    iconName: 'Home',
  },
  {
    id: 'it-parks',
    title: 'IT Parks & Corporate Offices',
    summary: 'Access control, reception security, housekeeping, helpdesk and workplace maintenance.',
    supportFocus: ['Reception & turnstile security', 'Employee & visitor access', 'Workplace hygiene & pantry'],
    image: '/assets/services/core-security.webp',
    imageAlt: 'Corporate security guard checking visitor pass beside glass turnstiles',
    iconName: 'Building2',
  },
  {
    id: 'manufacturing',
    title: 'Factories & Manufacturing',
    summary: 'Industrial guarding, gate operations, housekeeping and maintenance coordination.',
    supportFocus: ['Shift-based gate guarding', 'Material & vehicle logs', 'Perimeter rounds & upkeep'],
    image: '/assets/services/core-technical.webp',
    imageAlt: 'Facility maintenance technician inspecting industrial pump and electrical systems',
    iconName: 'Factory',
  },
  {
    id: 'warehouses',
    title: 'Warehouses & Logistics',
    summary: 'Vehicle and material movement records, patrols, cleaning and facility support.',
    supportFocus: ['Dock & dispatch observation', 'Entry/exit vehicle registers', 'Operational-area cleanliness'],
    image: '/assets/services/core-qrt.webp',
    imageAlt: 'Quick Response Team officers coordinating via radio and CCTV monitors',
    iconName: 'Warehouse',
  },
  {
    id: 'healthcare',
    title: 'Hospitals & Healthcare',
    summary: 'Visitor management, public-area hygiene and support services aligned to client protocols.',
    supportFocus: ['Sensitive access management', 'Orderly visitor guidance', 'Hygiene-focused housekeeping'],
    image: '/assets/services/core-housekeeping.webp',
    imageAlt: 'Two uniformed housekeeping staff maintaining a bright commercial atrium',
    iconName: 'HeartPulse',
  },
  {
    id: 'education',
    title: 'Schools & Educational Campuses',
    summary: 'Gate security, visitor processes, campus housekeeping and facility upkeep.',
    supportFocus: ['Supervised gate & visitor logs', 'Campus-wide cleanliness', 'Scheduled maintenance checks'],
    image: '/assets/hero/hero-security.webp',
    imageAlt: 'Uniformed security officer stationed at an institutional entrance',
    iconName: 'GraduationCap',
  },
  {
    id: 'retail',
    title: 'Retail & Commercial Complexes',
    summary: 'Customer-facing security, crowd observation, housekeeping and common-area maintenance.',
    supportFocus: ['Lobby & crowd observation', 'Parking coordination', 'Public-area presentation'],
    image: '/assets/services/core-security.webp',
    imageAlt: 'Customer-facing uniformed security guard inside a modern commercial atrium',
    iconName: 'ShoppingBag',
  },
  {
    id: 'hospitality',
    title: 'Hotels & Hospitality',
    summary: 'Security, public-area cleaning and agreed back-of-house facility support.',
    supportFocus: ['Courteous guest-facing security', 'Public-area upkeep', 'Back-of-house facility support'],
    image: '/assets/services/core-amenities.webp',
    imageAlt: 'Uniformed facility staff tending landscaped poolside hospitality grounds',
    iconName: 'Hotel',
  },
];

export const WHY_CHOOSE_GSS = [
  {
    number: '01',
    title: 'Integrated Coordination',
    description: 'Security and facility services managed together under one coordinated operating structure, simplifying vendor oversight.',
  },
  {
    number: '02',
    title: 'Site-Specific Planning',
    description: 'Staffing, post orders, cleaning frequencies and maintenance schedules designed around your actual site scope.',
  },
  {
    number: '03',
    title: 'Clear Communication',
    description: 'Defined escalation contacts, structured incident logging and practical reporting formats that keep teams informed.',
  },
  {
    number: '04',
    title: 'Operational Discipline',
    description: 'Area-wise checklists, attendance records, documented shift handovers and planned supervisory visits.',
  },
  {
    number: '05',
    title: 'Scalable Service Model',
    description: 'Service scope can adjust thoughtfully as occupancy, operating hours, risk profile or site requirements evolve.',
  },
  {
    number: '06',
    title: 'Client-Focused Reviews',
    description: 'Regular review meetings help address site observations early and track agreed corrective actions to closure.',
  },
] as const;

export const QUALITY_CYCLE = [
  { stage: 'PLAN', detail: 'Site assessment, post orders & SOPs' },
  { stage: 'DEPLOY', detail: 'Verified, inducted & role-matched staff' },
  { stage: 'SUPERVISE', detail: 'Attendance checks & planned site visits' },
  { stage: 'REVIEW', detail: 'Client feedback & inspection reports' },
  { stage: 'IMPROVE', detail: 'Corrective actions & training refreshers' },
] as const;

export const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Understand',
    description: 'Understand the property, operational priorities, service gaps and client expectations.',
  },
  {
    step: '02',
    title: 'Assess',
    description: 'Conduct a site visit to evaluate manpower needs, building assets, access points and risks.',
  },
  {
    step: '03',
    title: 'Plan',
    description: 'Prepare a tailored scope of work, staffing plan, duty schedules and escalation matrix.',
  },
  {
    step: '04',
    title: 'Propose',
    description: 'Submit a transparent commercial proposal clearly stating agreed assumptions and exclusions.',
  },
  {
    step: '05',
    title: 'Mobilise',
    description: 'Commence deployment after contract finalisation and completion of required approvals.',
  },
] as const;

export const PEOPLE_FRAMEWORK = [
  {
    title: 'Role-Based Selection',
    description: 'Personnel suitability assessed against the specific assignment, client requirements and applicable law.',
  },
  {
    title: 'Identity & Background Checks',
    description: 'Verification steps carried out as required by applicable rules and the agreed client scope.',
  },
  {
    title: 'Site Induction',
    description: 'Site orientation, conduct expectations, reporting channels, emergency procedures and role clarity.',
  },
  {
    title: 'Post Orders & SOPs',
    description: 'Written instructions covering daily duties, escalation paths, visitor handling and shift handover.',
  },
  {
    title: 'Active Supervision',
    description: 'Planned site visits, attendance checks, task inspections, issue escalation and feedback.',
  },
  {
    title: 'Training Refreshers',
    description: 'Periodic briefings on customer service, safety awareness, chemical handling, PPE and communication.',
  },
] as const;

export const COMPLIANCE_AREAS = [
  'Applicable PSARA licensing and state-specific rules for regulated private security services before deployment.',
  'Applicable minimum wages, timely wage payment, working-hour, leave and employment obligations.',
  'EPF, ESI, professional tax, GST and other statutory registrations or contributions where applicable.',
  'Employee records, identity and background verification, attendance registers and wage documentation.',
  'Workplace health and safety practices, PPE, work permits and safe operating procedures.',
  'Applicable requirements for STP operations, water quality, pool hygiene, pest control and waste handling.',
] as const;

export const QUALITY_MANAGEMENT_ITEMS = [
  'Site mobilisation checklist and agreed scope of work.',
  'Written SOPs, duty rosters, asset and service registers as applicable.',
  'Daily and periodic inspections with documented observations.',
  'Complaint and incident registers with a clear escalation matrix.',
  'Monthly performance reports and structured client review meetings.',
  'Corrective and preventive action tracking with assigned owners.',
] as const;

export const FAQS: FAQItem[] = [
  {
    question: 'What security services does GSS provide?',
    answer:
      'GSS can provide unarmed manned guarding, reception and lobby security, gate and access control, visitor and contractor management, vehicle and material movement registers, perimeter patrolling, event and crowd observation, and CCTV observation support where client-owned systems and authorised access are provided. Armed guarding is considered only where legally permitted and supported by required licences, authorisations and trained personnel.',
  },
  {
    question: 'Does GSS provide security and facility management together?',
    answer:
      'Yes. GSS brings security, housekeeping, technical maintenance coordination and specialised facility support together under one coordinated management structure. This helps clients simplify vendor coordination while maintaining consistent reporting and site standards.',
  },
  {
    question: 'Does GSS offer apartment and gated community management?',
    answer:
      'Yes. For apartment associations, RWAs, property managers and developers, GSS offers an integrated framework combining a facility/estate manager, security operations, housekeeping teams, plumbing and electrical support, STP monitoring coordination, swimming pool upkeep, pest-control coordination, landscaping, helpdesk logging and vendor follow-up.',
  },
  {
    question: 'Can GSS provide housekeeping services?',
    answer:
      'Yes. Our housekeeping programmes cover daily cleaning of lobbies, corridors, staircases and touchpoints, washroom hygiene, lift and parking upkeep, waste collection-point cleaning, segregation support and periodic deep cleaning. Every programme uses area-wise checklists and supervisor inspections.',
  },
  {
    question: 'Does GSS provide technical maintenance support?',
    answer:
      'Yes, through suitably competent personnel subject to qualifications, permits and safety procedures. Areas include routine plumbing inspections and repairs, common-area electrical checks, STP operations monitoring support, pump/motor/water-system coordination, minor building maintenance and preventive maintenance calendars.',
  },
  {
    question: 'What is the Quick Response Team service?',
    answer:
      'For eligible sites where the risk assessment and operating plan justify it, GSS can propose a dedicated Quick Response Team (QRT) arrangement covering incident alert acknowledgement, attendance under agreed terms, initial observation, safe access-control support, incident reporting and coordination with police, fire and ambulance services. QRT does not replace statutory emergency services and does not imply a guaranteed response time.',
  },
  {
    question: 'Does GSS support industrial and commercial facilities?',
    answer:
      'Yes. GSS designs flexible service models for IT parks and corporate offices, factories and manufacturing units, warehouses and logistics hubs, hospitals and healthcare facilities, schools and educational campuses, retail complexes, and hospitality properties.',
  },
  {
    question: 'How can we request a site assessment?',
    answer:
      'You can call GSS directly on +91 84313 80657, email gss.security18@gmail.com, or complete the Request a Site Assessment form on the Contact page with your site location, property type and required services.',
  },
  {
    question: 'How is the service scope and staffing decided?',
    answer:
      'Final staffing patterns, shift timings, cleaning frequencies, equipment, consumables and service levels are decided only after understanding your property, conducting a site assessment and agreeing on the site-specific scope of work.',
  },
  {
    question: 'Does GSS provide customised service proposals?',
    answer:
      'Yes. Every commercial proposal is prepared specifically for the site, outlining the agreed scope, staffing plan, escalation matrix, reporting structure, assumptions, exclusions and applicable statutory responsibilities.',
  },
];

export const PROPERTY_TYPES = [
  'Apartment / Gated Community',
  'Corporate Office / IT Park',
  'Industrial / Factory',
  'Warehouse / Logistics',
  'Hospital / Healthcare',
  'School / Educational Institution',
  'Retail / Commercial',
  'Hotel / Hospitality',
  'Other',
] as const;

export const SERVICE_OPTIONS = [
  'Security Services',
  'Quick Response Team (QRT)',
  'Apartment & Facility Management',
  'Housekeeping Services',
  'Technical & Engineering Services',
  'Amenities & Outdoor Services',
] as const;

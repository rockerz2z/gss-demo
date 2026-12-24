import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle, realistic animated perimeter security monitoring backdrop:
 * - Architectural night gate & building perimeter
 * - Rotating CCTV camera with soft recording pulse
 * - Sweeping warm torchlight beam detecting a night-time perimeter trespasser
 * - Gentle alarm ring + officer radio dispatch pulse
 * Pure SVG + Framer Motion, zero clutter, full prefers-reduced-motion support.
 */
export function HeroSecurityScene() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Ambient architectural building backdrop */}
      <img
        src="/assets/backgrounds/cta-campus.webp"
        alt=""
        width={1344}
        height={756}
        loading="eager"
        className="h-full w-full object-cover opacity-22"
      />
      <div className="absolute inset-0 bg-[#041226]/82" />

      {/* Realistic Animated Security Detection Layer (right-mid background behind officer cutout) */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full opacity-80"
      >
        <defs>
          <linearGradient id="torchBeam" x1="0%" y1="0%" x2="100%" y2="40%">
            <stop offset="0%" stopColor="#FFE599" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#F2B82D" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#F2B82D" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cctvCone" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="alarmGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EF4444" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Distant commercial perimeter wall & fence lines */}
        <line x1="620" y1="610" x2="1440" y2="610" stroke="rgba(242,184,45,0.22)" strokeWidth="1.5" strokeDasharray="8 6" />
        <line x1="660" y1="530" x2="660" y2="610" stroke="rgba(96,165,250,0.18)" strokeWidth="1.2" />
        <line x1="810" y1="530" x2="810" y2="610" stroke="rgba(96,165,250,0.18)" strokeWidth="1.2" />
        <line x1="960" y1="530" x2="960" y2="610" stroke="rgba(96,165,250,0.18)" strokeWidth="1.2" />

        {/* Wall-mounted CCTV Camera at upper right */}
        <g transform="translate(1335, 130)">
          <rect x="0" y="0" width="22" height="58" rx="4" fill="#1E293B" stroke="rgba(255,255,255,0.25)" />
          <motion.g
            style={{ transformOrigin: '4px 32px' }}
            animate={prefersReduced ? undefined : { rotate: [-14, 10, -14] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* CCTV camera housing */}
            <path d="M4 22 L-46 34 L-40 50 L6 38 Z" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
            <circle cx="-43" cy="42" r="4" fill="#60A5FA" />
            {/* Sweeping camera FOV cone */}
            <polygon points="-45,42 -580,460 -320,560" fill="url(#cctvCone)" />
          </motion.g>
          {/* Live REC status LED */}
          <motion.circle
            cx="-10"
            cy="28"
            r="3.2"
            fill="#EF4444"
            animate={prefersReduced ? undefined : { opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
        </g>

        {/* Intruder / trespasser silhouette crossing perimeter (detected by camera + torch!) */}
        <motion.g
          initial={{ x: 640, y: 500, opacity: 0.45 }}
          animate={
            prefersReduced
              ? { x: 825, y: 500, opacity: 0.7 }
              : {
                  x: [650, 820, 820, 770, 650],
                  opacity: [0.3, 0.88, 0.92, 0.5, 0.3],
                }
          }
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Simple dignified silhouette (head, shoulders, torso, legs) */}
          <circle cx="0" cy="14" r="11" fill="#0F172A" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <path
            d="M-16 36 C-16 28, 16 28, 16 36 L20 72 L10 72 L7 50 L6 108 L-2 108 L-3 70 L-7 108 L-15 108 L-12 50 L-20 72 Z"
            fill="#0F172A"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />

          {/* Detection lock-on reticle pulsing when caught in beam */}
          <motion.g
            animate={
              prefersReduced
                ? { opacity: 0.7 }
                : { opacity: [0, 0, 1, 1, 0], scale: [0.85, 0.9, 1.04, 1, 0.9] }
            }
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '0px 52px' }}
          >
            <circle cx="0" cy="52" r="46" fill="url(#alarmGlow)" />
            <path d="M-28 8 L-38 8 L-38 18" stroke="#F2B82D" strokeWidth="2.2" />
            <path d="M28 8 L38 8 L38 18" stroke="#F2B82D" strokeWidth="2.2" />
            <path d="M-28 112 L-38 112 L-38 102" stroke="#F2B82D" strokeWidth="2.2" />
            <path d="M28 112 L38 112 L38 102" stroke="#F2B82D" strokeWidth="2.2" />
            <rect x="-42" y="-14" width="84" height="16" rx="4" fill="#DC2626" opacity="0.92" />
            <text
              x="0"
              y="-3"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
              letterSpacing="1"
            >
              DETECTED
            </text>
          </motion.g>
        </motion.g>

        {/* Sweeping warm-amber security torchlight beam toward perimeter */}
        <motion.g
          style={{ transformOrigin: '1040px 440px' }}
          animate={
            prefersReduced
              ? { rotate: 0, opacity: 0.6 }
              : {
                  rotate: [10, -3, -3, 6, 10],
                  opacity: [0.35, 0.9, 0.95, 0.45, 0.35],
                }
          }
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        >
          <polygon points="1040,440 660,460 720,660" fill="url(#torchBeam)" />
        </motion.g>

        {/* Subtle beacon alarm dome pulse on far gate pillar */}
        <g transform="translate(660, 520)">
          <rect x="-6" y="0" width="12" height="10" rx="2" fill="#334155" />
          <motion.circle
            cx="0"
            cy="-2"
            r="5"
            fill="#EF4444"
            animate={prefersReduced ? undefined : { opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.circle
            cx="0"
            cy="-2"
            r="16"
            stroke="#EF4444"
            strokeWidth="1.2"
            fill="none"
            animate={prefersReduced ? undefined : { r: [6, 26], opacity: [0.7, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          />
        </g>

        {/* Subtle radio dispatch arcs beside officer's walkie-talkie */}
        <g transform="translate(990, 315)">
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={`M ${-10 - i * 11} ${-14 - i * 8} A ${18 + i * 12} ${18 + i * 12} 0 0 0 ${-10 - i * 11} ${14 + i * 8}`}
              stroke="#F2B82D"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
              animate={prefersReduced ? { opacity: 0.35 } : { opacity: [0, 0.85, 0] }}
              transition={{ duration: 2.2, delay: i * 0.35, repeat: Infinity }}
            />
          ))}
        </g>
      </svg>

      {/* Subtle status pill at top-right of scene (discreet, realistic) */}
      <div className="absolute right-4 top-24 z-10 hidden items-center gap-2 rounded-full border border-white/15 bg-[#041226]/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-200 backdrop-blur-md lg:right-8 lg:flex">
        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
        <span>Perimeter Watch</span>
        <span className="text-gold-400">&bull; CCTV + Patrol</span>
      </div>
    </div>
  );
}

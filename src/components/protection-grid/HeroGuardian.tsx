import { Suspense, lazy, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { MapPin, Shield } from 'lucide-react';
import { COMPANY } from '../../data/gssData';
import { PrimaryButton, SecondaryButton } from '../ui/Buttons';
import { RevealText, ARCHITECTURAL_EASE } from '../ui/MotionPrimitives';
import { WebGLBoundary, canUseWebGL } from '../three/WebGLBoundary';

const HeroProtectionGridScene = lazy(
  () => import('../three/HeroProtectionGridScene'),
);

function StaticGridFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="bg-navy-grid absolute inset-0 opacity-65" />
      <div className="animate-gss-spin-slow absolute right-[4%] top-[16%] h-[520px] w-[520px] rounded-full border border-gold-500/20" />
      <div className="absolute right-[10%] top-[24%] h-[380px] w-[380px] rounded-full border border-brand-blue/25" />
    </div>
  );
}

export function HeroGuardian() {
  const prefersReduced = useReducedMotion();
  const [enable3D, setEnable3D] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  const cutoutY = useTransform(scrollY, [0, 700], [0, prefersReduced ? 0 : 48]);

  useEffect(() => {
    if (prefersReduced) return;
    if (window.innerWidth >= 768 && canUseWebGL()) {
      setEnable3D(true);
    }
  }, [prefersReduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || window.innerWidth < 1024) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    setMouse({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-navy-950 pt-24 text-white lg:items-center"
    >
      {/* Sombra-inspired atmospheric lighting backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 60% at 72% 48%, rgba(24,103,168,0.28) 0%, rgba(2,22,54,0) 68%), radial-gradient(45% 45% at 18% 22%, rgba(240,179,42,0.09) 0%, rgba(2,22,54,0) 60%)',
        }}
      />

      {/* Interactive 3D Protection Grid Layer (lazy-loaded with fallback) */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-90">
        {enable3D ? (
          <WebGLBoundary fallback={<StaticGridFallback />}>
            <Suspense fallback={<StaticGridFallback />}>
              <HeroProtectionGridScene />
            </Suspense>
          </WebGLBoundary>
        ) : (
          <StaticGridFallback />
        )}
      </div>

      {/* Concentric Gold Protection Ring behind the Guardian cutout */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-8%] right-[-8%] z-[2] h-[380px] w-[380px] rounded-full border border-gold-500/25 sm:h-[520px] sm:w-[520px] lg:bottom-[-12%] lg:right-[2%] lg:h-[650px] lg:w-[650px]"
      >
        <div className="animate-gss-spin-slow absolute inset-6 rounded-full border border-dashed border-gold-400/25" />
        <div className="absolute inset-16 rounded-full border border-brand-blue/30" />
      </div>

      {/* Subtle gold horizontal scan accent */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="animate-gss-scan pointer-events-none absolute inset-x-0 top-0 z-[3] h-[1px] bg-gradient-to-r from-transparent via-gold-400/60 to-transparent"
        />
      )}

      {/* Left readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] bg-gradient-to-r from-navy-950/92 via-navy-950/60 to-transparent"
      />

      <div className="site-container relative z-10 grid w-full items-end gap-8 pt-6 lg:grid-cols-12 lg:items-center lg:pt-8 lg:pb-12">
        {/* LEFT: Kinetic Hero Typography */}
        <div className="pb-6 sm:pb-10 lg:col-span-7 lg:pb-0">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold-500/30 bg-navy-900/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-400 backdrop-blur-sm"
          >
            <Shield className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
            <span>GSS Security &amp; Facility Management</span>
          </motion.div>

          <h1 className="mt-6 font-display text-[2.65rem] font-bold leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.75rem] xl:text-[5.25rem]">
            <RevealText immediate delay={0.08}>
              PROTECTION
            </RevealText>
            <RevealText immediate delay={0.18}>
              IS A <span className="text-gold-400">SYSTEM.</span>
            </RevealText>
            <RevealText immediate delay={0.28} className="text-white/88">
              NOT JUST A SERVICE.
            </RevealText>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: ARCHITECTURAL_EASE }}
            className="mt-6 font-display text-lg font-medium text-gold-400 sm:text-xl"
          >
            Your people. Your property. Your operations.
          </motion.p>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: ARCHITECTURAL_EASE }}
            className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base"
          >
            Integrated security and facility management solutions designed around your
            environment—bringing people, protocols and site systems together.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.54, ease: ARCHITECTURAL_EASE }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <PrimaryButton to="/services" className="btn-shimmer">
              Explore Our Capabilities
            </PrimaryButton>
            <SecondaryButton to="/contact" variant="dark">
              Talk to Our Team
            </SecondaryButton>
          </motion.div>

          {/* Compact factual trust bar */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs font-medium text-white/70"
          >
            <span className="inline-flex items-center gap-2 text-white/85">
              <MapPin className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              Bengaluru, Karnataka
            </span>
            <span className="hidden h-3 w-px bg-white/25 sm:inline-block" aria-hidden="true" />
            <span>{COMPANY.secondaryTagline}</span>
            <span className="hidden h-3 w-px bg-white/25 sm:inline-block" aria-hidden="true" />
            <span className="text-gold-400/90">The Protection Grid</span>
          </motion.div>
        </div>

        {/* RIGHT: Foreground Transparent Alpha-Channel Guardian Cutout */}
        <motion.div
          style={{
            y: cutoutY,
            x: prefersReduced ? 0 : -mouse.x * 0.65,
          }}
          initial={prefersReduced ? false : { opacity: 0, y: 38, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: ARCHITECTURAL_EASE }}
          className="relative flex items-end justify-center lg:col-span-5 lg:justify-end"
        >
          {/* Floating subtle architectural HUD coordinate tags (non-military, facility-grade) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.85, ease: ARCHITECTURAL_EASE }}
            className="absolute left-0 top-[22%] z-20 hidden rounded-xl border border-white/15 bg-navy-950/75 px-3.5 py-2 backdrop-blur-md xl:block"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-400">
              Active Layer
            </p>
            <p className="mt-0.5 text-xs font-semibold text-white">Manned Guarding &amp; Access</p>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.95, ease: ARCHITECTURAL_EASE }}
            className="absolute bottom-[18%] left-[-12%] z-20 hidden rounded-xl border border-gold-500/30 bg-navy-950/80 px-3.5 py-2 backdrop-blur-md xl:block"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-400">
              Integrated Care
            </p>
            <p className="mt-0.5 text-xs font-semibold text-white">Security + Facility Ops</p>
          </motion.div>

          <img
            src="/assets/cutouts/guardian-hero.webp"
            alt="Professional Indian corporate security supervisor representing GSS Security and Facility Management Services"
            width={528}
            height={1082}
            loading="eager"
            decoding="async"
            className="relative z-10 h-[360px] w-auto select-none object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.6)] sm:h-[460px] lg:h-[620px] xl:h-[680px]"
            style={{
              maskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
            }}
          />
        </motion.div>
      </div>

      {/* Animated vertical gold scroll indicator */}
      <a
        href="#about-gss"
        aria-label="Scroll to About GSS"
        className="absolute bottom-6 left-6 z-20 hidden flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white/60 transition-colors hover:text-gold-400 lg:left-10 lg:flex"
      >
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-12 w-[1.5px] overflow-hidden bg-white/15">
          <span className="animate-gss-scroll-line absolute inset-0 bg-gold-400" />
        </span>
      </a>
    </section>
  );
}

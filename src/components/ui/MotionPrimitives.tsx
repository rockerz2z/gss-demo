import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/*
 * Curated motion & interactive primitives inspired by React Bits and 21st.dev.
 * Uses Framer Motion exclusively with consistent architectural easing and full
 * prefers-reduced-motion compliance.
 */

export const ARCHITECTURAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Split-line architectural reveal for headings (React Bits SplitText style, restrained) */
export function RevealText({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <span className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0 }}
        {...(immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : {
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, amount: 0.2 },
            })}
        transition={{
          duration: 0.72,
          delay,
          ease: ARCHITECTURAL_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Calm scroll-triggered reveal for editorial blocks & cards */
export function SectionReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 22,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, delay, ease: ARCHITECTURAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Mask-based image reveal on scroll with subtle hover zoom */
export function ImageMaskReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
  width = 1152,
  height = 864,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={`group relative w-full overflow-hidden rounded-2xl bg-navy-900/5 ${aspectClassName} ${className}`}
      initial={prefersReduced ? false : { opacity: 0.85, clipPath: 'inset(6% 0% 0% 0% round 16px)' }}
      whileInView={prefersReduced ? undefined : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] ${imgClassName}`}
      />
    </motion.div>
  );
}

/** Spotlight interactive card (React Bits SpotlightCard pattern) */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(240, 179, 42, 0.14)',
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const prefersReduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 68%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/** Magnetic CTA button wrapper (React Bits Magnet pattern, restrained) */
export function MagneticWrap({
  children,
  strength = 0.18,
  className = '',
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className ? className : 'inline-block'}
    >
      {children}
    </motion.div>
  );
}

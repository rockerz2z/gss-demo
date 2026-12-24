import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  BellRing,
  Radio,
  Navigation,
  ScanEye,
  PhoneCall,
  FileCheck2,
} from 'lucide-react';
import { QRT_STEPS } from '../../data/gssData';
import { ARCHITECTURAL_EASE } from '../ui/MotionPrimitives';

const STAGE_ICONS = [
  BellRing,
  Radio,
  Navigation,
  ScanEye,
  PhoneCall,
  FileCheck2,
];

/**
 * Interactive & auto-animated circular QRT Protocol emblem using clean solid colors (no gradients).
 * Features 6 orbiting stage icons, rotating radar ring, and live center icon/status swap.
 */
export function QRTProtocolOrb({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (idx: number) => void;
}) {
  const prefersReduced = useReducedMotion();
  const ActiveIcon = STAGE_ICONS[activeIndex] ?? BellRing;
  const activeStep = QRT_STEPS[activeIndex] ?? QRT_STEPS[0];

  // Angle for orbital indicator (starts at top = -90deg)
  const stepAngleDeg = activeIndex * 60 - 90;

  return (
    <div className="relative mx-auto flex h-[280px] w-[280px] items-center justify-center sm:h-[310px] sm:w-[310px]">
      {/* Outer slowly rotating dashed perimeter ring */}
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-dashed border-gold-500/35"
      />

      {/* Radar ping ripple expanding from center */}
      {!prefersReduced && (
        <motion.div
          key={`ping-${activeIndex}`}
          aria-hidden="true"
          initial={{ scale: 0.65, opacity: 0.55 }}
          animate={{ scale: 1.05, opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="absolute inset-6 rounded-full border-2 border-gold-500/60"
        />
      )}

      {/* Main orbital track circle */}
      <div
        aria-hidden="true"
        className="absolute inset-7 rounded-full border border-white/15 bg-[#061B38]"
      />

      {/* Sweeping rotating tick arm pointing toward active stage */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: stepAngleDeg + 90 }}
        transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
        className="pointer-events-none absolute inset-7"
      >
        <div className="mx-auto h-1/2 w-[2px] bg-gold-500/45" />
      </motion.div>

      {/* 6 Clickable Orbiting Stage Icon Nodes */}
      {QRT_STEPS.map((step, idx) => {
        const Icon = STAGE_ICONS[idx];
        const angleRad = ((idx * 60 - 90) * Math.PI) / 180;
        const radiusPct = 41; // relative to wrapper size
        const left = `${50 + Math.cos(angleRad) * radiusPct}%`;
        const top = `${50 + Math.sin(angleRad) * radiusPct}%`;
        const isActive = idx === activeIndex;

        return (
          <button
            key={step.step}
            type="button"
            onClick={() => onSelect(idx)}
            aria-label={`Stage ${step.step}: ${step.label}`}
            title={`${step.step} • ${step.label}`}
            style={{ left, top }}
            className={`absolute z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-all duration-300 sm:h-11 sm:w-11 ${
              isActive
                ? 'scale-110 border-white bg-gold-500 text-navy-950 shadow-lg'
                : 'border-gold-500/50 bg-[#0A254A] text-gold-400 hover:border-gold-400 hover:bg-brand-blue hover:text-white'
            }`}
          >
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        );
      })}

      {/* Center Solid Navy Core Circle with Animated Stage Icon & Pill */}
      <div className="relative z-10 flex h-40 w-40 flex-col items-center justify-center rounded-full border-2 border-gold-500 bg-[#071D39] px-3 text-center shadow-2xl sm:h-44 sm:w-44">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.step}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.78, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.82, y: -6 }}
            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
            className="flex flex-col items-center"
          >
            <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-500 text-navy-950">
              <ActiveIcon className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              QRT Protocol
            </span>
            <span className="mt-1.5 rounded-full bg-[#242C33] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-400">
              {activeStep.step} &bull; {activeStep.label}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

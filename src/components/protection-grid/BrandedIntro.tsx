import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ARCHITECTURAL_EASE } from '../ui/MotionPrimitives';

const SESSION_KEY = 'gss_intro_seen_v1';

/**
 * Short, skippable branded gold-arc reveal introducing THE PROTECTION GRID.
 * Plays once per session and immediately respects prefers-reduced-motion.
 */
export function BrandedIntro() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') return;
      setVisible(true);
      const timer = window.setTimeout(() => {
        setVisible(false);
        sessionStorage.setItem(SESSION_KEY, '1');
      }, 1500);
      return () => window.clearTimeout(timer);
    } catch {
      return;
    }
  }, [prefersReduced]);

  const skip = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="GSS brand introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: ARCHITECTURAL_EASE } }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-navy-950 text-white"
        >
          <div className="relative flex flex-col items-center">
            <svg
              className="h-44 w-44 sm:h-52 sm:w-52"
              viewBox="0 0 200 200"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="100"
                cy="100"
                r="88"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1.5"
              />
              <motion.circle
                cx="100"
                cy="100"
                r="88"
                stroke="#F0B32A"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, rotate: -90 }}
                animate={{ pathLength: 1, rotate: -90 }}
                transition={{ duration: 0.95, ease: ARCHITECTURAL_EASE }}
                style={{ transformOrigin: '100px 100px' }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15, ease: ARCHITECTURAL_EASE }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="rounded-xl bg-white px-3.5 py-2 shadow-xl">
                <img
                  src="/assets/brand/gss-logo-header.webp"
                  alt="GSS"
                  width={380}
                  height={151}
                  className="h-10 w-auto object-contain sm:h-12"
                />
              </div>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.45, ease: ARCHITECTURAL_EASE }}
            className="mt-6 text-xs font-bold uppercase tracking-[0.28em] text-gold-400"
          >
            SECURE &bull; MANAGE &bull; EXCEL
          </motion.p>

          <button
            type="button"
            onClick={skip}
            className="mt-8 rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70 transition-colors hover:border-gold-400 hover:text-gold-400"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { ARCHITECTURAL_EASE } from '../ui/MotionPrimitives';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-surface-bg text-ink-700">
      <Header />
      <motion.main
        id="main-content"
        key={pathname}
        initial={prefersReduced ? false : { opacity: 0.92 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}

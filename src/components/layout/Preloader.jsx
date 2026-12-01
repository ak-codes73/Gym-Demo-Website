import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../../config/siteConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Preloader({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      onComplete?.();
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 280);
      } else {
        setProgress(current);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0B] px-6"
          aria-label="Loading IRONFORGE FITNESS"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C6FF00] font-display text-2xl font-bold text-[#0A0A0B] shadow-[0_0_25px_rgba(198,255,0,0.4)]">
                {siteConfig.brandMark}
              </span>
              <span className="font-display text-4xl sm:text-5xl tracking-wider text-[#F5F5F5]">
                {siteConfig.brandName}
              </span>
            </motion.div>

            <div className="w-64 sm:w-80">
              <div className="flex justify-between text-xs uppercase tracking-[0.2em] text-[#9A9AA3] mb-2">
                <span>Initializing Floor</span>
                <span className="text-[#C6FF00] font-mono">{progress}%</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#C6FF00] to-[#FF5A1F]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

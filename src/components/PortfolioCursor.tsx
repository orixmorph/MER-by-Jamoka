import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface PortfolioCursorProps {
  label: string | null;
}

export function PortfolioCursor({ label }: PortfolioCursorProps) {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [enabled]);

  if (!enabled || prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      animate={{
        x: pos.x + 16,
        y: pos.y + 16,
        opacity: label ? 1 : 0,
        scale: label ? 1 : 0.85,
      }}
      transition={{
        x: { type: 'spring', stiffness: 450, damping: 35, mass: 0.4 },
        y: { type: 'spring', stiffness: 450, damping: 35, mass: 0.4 },
        opacity: { duration: 0.16 },
        scale: { duration: 0.16 },
      }}
      className="pointer-events-none fixed left-0 top-0 z-50 bg-[#742A3A] px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-white shadow-lg"
    >
      {label}
    </motion.div>
  );
}

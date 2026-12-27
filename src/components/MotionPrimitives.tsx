import { animate, motion, useInView } from 'framer-motion';
import type Lenis from 'lenis';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  activeLenis = instance;
}

export function smoothScrollTo(target: number | HTMLElement, options?: { offset?: number; immediate?: boolean }) {
  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset: options?.offset ?? 0,
      immediate: options?.immediate ?? false,
      duration: options?.immediate ? 0 : 1.05,
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: options?.immediate ? 'instant' as ScrollBehavior : 'smooth' });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0);
    window.scrollTo({ top, behavior: options?.immediate ? 'instant' as ScrollBehavior : 'smooth' });
  }
}

interface AnimatedCounterProps {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

/* Плавный подсчёт показателей при попадании в область видимости */
export function AnimatedCounter({
  to,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.2,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState<string>(() => formatNumber(to, decimals));

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE_PREMIUM,
      onUpdate: (latest) => setDisplay(formatNumber(latest, decimals)),
    });
    return () => controls.stop();
  }, [isInView, to, decimals, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

function formatNumber(value: number, decimals: number): string {
  if (decimals > 0) {
    return value.toFixed(decimals).replace('.', ',');
  }
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggerGroup({ children, className = '', stagger = 0.065 }: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: EASE_PREMIUM } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

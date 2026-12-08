import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { easeOutCubic, formatPtBrDecimal } from '../utils/clubData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export type RevealDirection = 'left' | 'right' | 'up' | 'none';

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
}

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.72,
  distance = 44,
  className = '',
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialX = direction === 'left' ? -distance : direction === 'right' ? distance : 0;
  const initialY = direction === 'up' ? Math.min(distance, 32) : 0;
  const initialScale = direction === 'left' || direction === 'right' ? 0.98 : 1;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY, scale: initialScale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration,
        delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxMediaProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  offset?: number;
  priority?: boolean;
  fallbackLabel?: string;
  children?: ReactNode;
}

export function ParallaxMedia({
  src,
  alt,
  className = '',
  imgClassName = '',
  offset = 28,
  priority = false,
  fallbackLabel = 'Volx Padel',
  children,
}: ParallaxMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-offset, offset],
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [1.09, 1.04, 1.09],
  );

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-[#111315] ${className}`}>
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#1e2412_0%,#111315_55%,#08090A_100%)] p-8 text-center"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 64 40"
            className="mb-3 h-10 w-16 text-[#C6FF00]/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="2" y="2" width="60" height="36" />
            <line x1="32" y1="2" x2="32" y2="38" />
            <line x1="12" y1="2" x2="12" y2="38" />
            <line x1="52" y1="2" x2="52" y2="38" />
            <line x1="12" y1="20" x2="52" y2="20" />
          </svg>
          <span className="font-display text-xl font-bold tracking-wide text-[#F7F8F9]">
            {fallbackLabel}
          </span>
        </div>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          style={{ y, scale }}
          className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
        />
      )}
      {children}
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  durationMs?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  durationMs = 1100,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? target : 0,
  );

  useEffect(() => {
    if (!isInView) {
      return;
    }
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const next = target * easeOutCubic(progress);
      setDisplayValue(next);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, target, durationMs]);

  const finalFormatted = formatPtBrDecimal(target, decimals);

  return (
    <span ref={ref} aria-label={finalFormatted} className={`tabular-nums ${className}`}>
      <span aria-hidden="true">{formatPtBrDecimal(displayValue, decimals)}</span>
    </span>
  );
}

export function VolxWordmark({ className = 'text-2xl' }: { className?: string }) {
  return (
    <span
      className={`font-display inline-flex items-center gap-1.5 font-extrabold tracking-[0.06em] text-[#F7F8F9] whitespace-nowrap shrink-0 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[0.82em] w-[0.82em] text-[#C6FF00]"
        fill="none"
      >
        <path d="M2.5 4H7.6L12 16.4L16.4 4H21.5L14.4 21H9.6L2.5 4Z" fill="currentColor" />
      </svg>
      <span>VOLX</span>
    </span>
  );
}

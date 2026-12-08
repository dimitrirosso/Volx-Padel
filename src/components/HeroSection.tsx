import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { CLUB_INFO, MEDIA_ASSETS } from '../utils/clubData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const HEADLINE_LINES = ['SEU JOGO.', 'SUA ARENA.', 'SEU VOLX.'] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 110]);
  const bgScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1.02, 1.12],
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.72],
    prefersReducedMotion ? [1, 1] : [1, 0.25],
  );

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Início — Volx Padel"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#08090A]"
    >
      {/* Full-bleed background photograph with subtle zoom + scroll parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        {imgError ? (
          <div className="h-full w-full bg-[radial-gradient(circle_at_68%_32%,#202814_0%,#111315_45%,#08090A_100%)]" />
        ) : (
          <motion.img
            src={MEDIA_ASSETS.hero}
            alt="Imagem de referência de jogadores em movimento em quadra coberta de padel"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            onError={() => setImgError(true)}
            initial={prefersReducedMotion ? false : { scale: 1.09, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.25, ease: EASE_OUT_EXPO }}
            className="h-full w-full object-cover object-center"
          />
        )}
      </motion.div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090A] via-[#08090A]/38 to-[#08090A]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090A]/85 via-[#08090A]/30 to-transparent"
      />

      {/* Minimal architectural vertical hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-12 top-24 hidden w-px bg-gradient-to-b from-transparent via-white/10 to-white/5 xl:block"
      />

      {/* Foreground Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#D2D7DC]"
          >
            <span className="font-semibold text-[#C6FF00]">{CLUB_INFO.name}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>Clube de padel</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>
              {CLUB_INFO.neighborhood}, {CLUB_INFO.city} - {CLUB_INFO.state}
            </span>
          </motion.p>

          <h1 className="font-display text-[clamp(3.35rem,9vw,7.4rem)] font-extrabold leading-[0.92] tracking-[-0.015em] text-[#F7F8F9] text-balance">
            {HEADLINE_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.78,
                    delay: 0.16 + index * 0.1,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`block ${index === 2 ? 'text-[#C6FF00]' : ''}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48, ease: EASE_OUT_EXPO }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#D2D7DC] sm:text-lg"
          >
            Mais do que jogar padel. Uma experiência para quem vive o esporte.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.58, ease: EASE_OUT_EXPO }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#experiencia"
              className="group inline-flex h-12 items-center justify-center gap-2.5 bg-[#C6FF00] px-7 text-sm font-semibold text-[#08090A] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D4FF3D]"
            >
              <span>Conheça o clube</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#localizacao"
              className="group inline-flex h-12 items-center justify-center gap-2 border border-white/25 bg-[#08090A]/45 px-7 text-sm font-medium text-[#F7F8F9] whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-200 hover:border-[#C6FF00] hover:text-[#C6FF00]"
            >
              <MapPin aria-hidden="true" className="h-4 w-4" />
              <span>Como chegar</span>
            </a>
          </motion.div>
        </div>

        {/* Bottom row: quiet Google proof metadata + scroll indicator */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-14 flex items-end justify-between border-t border-white/10 pt-5 sm:mt-16"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A1A8B0] sm:text-sm">
            <span className="font-semibold text-[#F7F8F9] tabular-nums">5,0 / 5,0</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="tabular-nums">11 avaliações no Google</span>
          </div>

          <a
            href="#experiencia"
            aria-label="Rolar para a seção A Experiência Volx"
            className="group inline-flex items-center gap-2 text-xs font-medium text-[#A1A8B0] whitespace-nowrap shrink-0 transition-colors hover:text-[#C6FF00]"
          >
            <span className="hidden sm:inline">Role para explorar</span>
            <motion.span
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex h-8 w-8 items-center justify-center border border-white/15 group-hover:border-[#C6FF00]/60"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

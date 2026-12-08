import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CLUB_INFO, NAV_ITEMS, buildWhatsAppUrl } from '../utils/clubData';
import { VolxWordmark } from './MotionPrimitives';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const whatsappUrl = buildWhatsAppUrl('Olá! Gostaria de conhecer o Volx Padel.');

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-white/10 bg-[#08090A]/88 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Brand wordmark (single clean element) */}
          <a
            href="#inicio"
            aria-label="Volx Padel — Ir para o início"
            className="inline-flex items-center whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-90"
            onClick={() => setMobileOpen(false)}
          >
            <VolxWordmark className="text-[26px]" />
          </a>

          {/* Zone 2: 5 clean single-line text nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="group relative py-1 text-sm font-medium text-[#D2D7DC] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F7F8F9]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#C6FF00] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (desktop) / hamburger button (mobile) */}
          <div className="flex items-center shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden h-10 items-center gap-1.5 bg-[#C6FF00] px-5 text-sm font-semibold text-[#08090A] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D4FF3D] md:inline-flex"
            >
              <span>Contato</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#08090A]/60 text-[#F7F8F9] transition-colors duration-200 hover:border-[#C6FF00]/60 hover:text-[#C6FF00] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Subtle architectural scroll progress line */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="h-[2px] w-full origin-left bg-[#C6FF00]"
          />
        )}
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#08090A] px-6 pb-10 pt-24 md:hidden"
          >
            <nav aria-label="Navegação mobile" className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex min-h-[56px] items-baseline justify-between py-4 font-display text-4xl font-bold tracking-tight text-[#F7F8F9] transition-colors hover:text-[#C6FF00]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs font-medium text-[#6E7680] tabular-nums">
                    0{idx + 2}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-5 border-t border-white/10 pt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex h-12 w-full items-center justify-center gap-2 bg-[#C6FF00] px-6 text-sm font-semibold text-[#08090A] transition-colors hover:bg-[#D4FF3D]"
              >
                <span>Falar no WhatsApp</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <p className="text-xs leading-relaxed text-[#A1A8B0]">
                {CLUB_INFO.street} · {CLUB_INFO.neighborhood}, {CLUB_INFO.city} - {CLUB_INFO.state}
                <br />
                {CLUB_INFO.phoneDisplay}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

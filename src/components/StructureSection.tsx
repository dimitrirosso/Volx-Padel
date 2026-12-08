import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  CLUB_INFO,
  STRUCTURE_GALLERY,
  wrapIndex,
} from '../utils/clubData';
import { ParallaxMedia, Reveal } from './MotionPrimitives';

export function StructureSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : wrapIndex(prev, 1, STRUCTURE_GALLERY.length),
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : wrapIndex(prev, -1, STRUCTURE_GALLERY.length),
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? STRUCTURE_GALLERY[activeIndex] : null;

  return (
    <section
      id="estrutura"
      aria-labelledby="structure-heading"
      className="relative overflow-x-clip border-t border-white/8 bg-[#111315] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Heading row alternating direction */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal direction="right" className="max-w-2xl">
            <p className="mb-3 text-sm font-medium text-[#C6FF00] tabular-nums">
              03. Estrutura e Quadras
            </p>
            <h2
              id="structure-heading"
              className="font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-extrabold leading-[0.96] tracking-[-0.01em] text-[#F7F8F9] text-balance"
            >
              PREPARE-SE PARA ENTRAR EM QUADRA.
            </h2>
          </Reveal>

          <Reveal direction="left" delay={0.1} className="max-w-sm">
            <p className="text-sm leading-relaxed text-[#A1A8B0] sm:text-base">
              Um espaço pensado para quem valoriza boas quadras, ambiente bem cuidado e o ritmo
              intenso do padel.
            </p>
          </Reveal>
        </div>

        {/* Dynamic editorial photography composition */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          {/* Tall vertical photo — left */}
          <Reveal direction="left" className="lg:col-span-5 lg:row-span-2">
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              aria-label={`Ampliar foto: ${STRUCTURE_GALLERY[0].caption}`}
              className="group relative block h-full w-full overflow-hidden border border-white/10 text-left"
            >
              <ParallaxMedia
                src={STRUCTURE_GALLERY[0].src}
                alt={STRUCTURE_GALLERY[0].alt}
                fallbackLabel={STRUCTURE_GALLERY[0].caption}
                offset={24}
                className="aspect-[3/4] w-full lg:h-full"
                imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090A]/80 via-transparent to-transparent"
                />
              </ParallaxMedia>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                <div>
                  <span className="block text-xs text-[#C6FF00] tabular-nums">01</span>
                  <span className="mt-0.5 block font-display text-2xl font-bold tracking-tight text-[#F7F8F9]">
                    {STRUCTURE_GALLERY[0].caption}
                  </span>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-[#08090A]/70 text-[#F7F8F9] transition-colors duration-200 group-hover:border-[#C6FF00] group-hover:text-[#C6FF00]">
                  <Expand aria-hidden="true" className="h-4 w-4" />
                </span>
              </div>
            </button>
          </Reveal>

          {/* Wide landscape net detail — top right */}
          <Reveal direction="right" delay={0.08} className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setActiveIndex(1)}
              aria-label={`Ampliar foto: ${STRUCTURE_GALLERY[1].caption}`}
              className="group relative block w-full overflow-hidden border border-white/10 text-left"
            >
              <ParallaxMedia
                src={STRUCTURE_GALLERY[1].src}
                alt={STRUCTURE_GALLERY[1].alt}
                fallbackLabel={STRUCTURE_GALLERY[1].caption}
                offset={20}
                className="aspect-[16/9] w-full"
                imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090A]/80 via-transparent to-transparent"
                />
              </ParallaxMedia>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                <div>
                  <span className="block text-xs text-[#C6FF00] tabular-nums">02</span>
                  <span className="mt-0.5 block font-display text-2xl font-bold tracking-tight text-[#F7F8F9]">
                    {STRUCTURE_GALLERY[1].caption}
                  </span>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-[#08090A]/70 text-[#F7F8F9] transition-colors duration-200 group-hover:border-[#C6FF00] group-hover:text-[#C6FF00]">
                  <Expand aria-hidden="true" className="h-4 w-4" />
                </span>
              </div>
            </button>
          </Reveal>

          {/* Bottom right 4:3 glass corner + compact editorial anchor */}
          <Reveal direction="up" delay={0.14} className="lg:col-span-4">
            <button
              type="button"
              onClick={() => setActiveIndex(2)}
              aria-label={`Ampliar foto: ${STRUCTURE_GALLERY[2].caption}`}
              className="group relative block h-full w-full overflow-hidden border border-white/10 text-left"
            >
              <ParallaxMedia
                src={STRUCTURE_GALLERY[2].src}
                alt={STRUCTURE_GALLERY[2].alt}
                fallbackLabel={STRUCTURE_GALLERY[2].caption}
                offset={18}
                className="aspect-[4/3] w-full lg:h-full"
                imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090A]/82 via-transparent to-transparent"
                />
              </ParallaxMedia>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <span className="block text-xs text-[#C6FF00] tabular-nums">03</span>
                  <span className="mt-0.5 block font-display text-xl font-bold tracking-tight text-[#F7F8F9]">
                    {STRUCTURE_GALLERY[2].caption}
                  </span>
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#08090A]/70 text-[#F7F8F9] transition-colors duration-200 group-hover:border-[#C6FF00] group-hover:text-[#C6FF00]">
                  <Expand aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          </Reveal>

          <Reveal direction="right" delay={0.2} className="lg:col-span-3">
            <div className="flex h-full flex-col justify-between border border-white/10 bg-[#08090A] p-6">
              <svg
                aria-hidden="true"
                viewBox="0 0 48 32"
                className="h-7 w-11 text-[#C6FF00]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="1.5" y="1.5" width="45" height="29" />
                <line x1="24" y1="1.5" x2="24" y2="30.5" />
                <line x1="10" y1="1.5" x2="10" y2="30.5" />
                <line x1="38" y1="1.5" x2="38" y2="30.5" />
                <line x1="10" y1="16" x2="38" y2="16" />
              </svg>

              <div className="mt-8">
                <p className="font-display text-3xl font-extrabold leading-[1.02] text-[#F7F8F9]">
                  RITMO, VIDRO E ENERGIA.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#A1A8B0]">
                  Ambiente organizado e voltado à prática do padel no coração do bairro Floresta.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-4 text-xs text-[#6E7680]">{CLUB_INFO.referencePhotoNotice}</p>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090A]/94 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="text-sm font-medium text-[#F7F8F9]">
                  <span className="mr-2 text-[#C6FF00] tabular-nums">
                    0{activeIndex + 1} / 0{STRUCTURE_GALLERY.length}
                  </span>
                  {activePhoto.caption}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Fechar visualização ampliada"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#F7F8F9] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-hidden border border-white/10 bg-[#111315]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[74vh] w-full object-contain"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-4">
                <span className="text-xs text-[#6E7680]">
                  Imagem de referência ilustrativa
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : wrapIndex(prev, -1, STRUCTURE_GALLERY.length),
                      )
                    }
                    aria-label="Foto anterior"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#F7F8F9] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : wrapIndex(prev, 1, STRUCTURE_GALLERY.length),
                      )
                    }
                    aria-label="Próxima foto"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#F7F8F9] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

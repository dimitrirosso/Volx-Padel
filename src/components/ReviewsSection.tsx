import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import {
  CLUB_INFO,
  REAL_TESTIMONIALS,
  buildGoogleMapsSearchUrl,
  wrapIndex,
} from '../utils/clubData';
import { AnimatedCounter, Reveal } from './MotionPrimitives';

export function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeReview = REAL_TESTIMONIALS[activeIndex];
  const googleMapsUrl = buildGoogleMapsSearchUrl();

  const goPrev = () =>
    setActiveIndex((prev) => wrapIndex(prev, -1, REAL_TESTIMONIALS.length));
  const goNext = () =>
    setActiveIndex((prev) => wrapIndex(prev, 1, REAL_TESTIMONIALS.length));

  return (
    <section
      id="avaliacoes"
      aria-labelledby="reviews-heading"
      className="relative overflow-x-clip border-t border-white/8 bg-[#111315] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Top reputation lockup */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end lg:pb-14">
          <Reveal direction="left" className="lg:col-span-6">
            <p className="mb-3 text-sm font-medium text-[#C6FF00] tabular-nums">
              05. Avaliações
            </p>
            <h2
              id="reviews-heading"
              className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold leading-[0.96] tracking-[-0.01em] text-[#F7F8F9] text-balance"
            >
              QUEM JOGA NO VOLX RECOMENDA.
            </h2>
          </Reveal>

          <Reveal
            direction="right"
            delay={0.1}
            className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between lg:col-span-6 lg:justify-end lg:gap-12"
          >
            <div>
              <div className="flex items-baseline gap-2">
                <AnimatedCounter
                  target={CLUB_INFO.ratingValue}
                  decimals={1}
                  className="font-display text-6xl font-extrabold leading-none text-[#F7F8F9] sm:text-7xl"
                />
                <span className="font-display text-2xl font-bold text-[#6E7680] tabular-nums sm:text-3xl">
                  / 5,0
                </span>
              </div>
              <div
                className="mt-2.5 flex items-center gap-1 text-[#C6FF00]"
                aria-label="Nota 5 de 5 estrelas no Google"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} aria-hidden="true" className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>

            <div className="sm:text-right">
              <p className="text-base font-semibold text-[#F7F8F9]">
                <AnimatedCounter target={CLUB_INFO.reviewCount} decimals={0} /> avaliações no
                Google
              </p>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#A1A8B0] transition-colors hover:text-[#C6FF00]"
              >
                <span>Ver perfil no Google Maps</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Featured spotlight quote + carousel controls */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="min-h-[140px] lg:col-span-9 sm:min-h-[160px]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={activeReview.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                >
                  <blockquote className="font-display text-[clamp(1.85rem,3.6vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.01em] text-[#F7F8F9] text-balance">
                    “{activeReview.quote}”
                  </blockquote>
                  <figcaption className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A1A8B0] sm:text-sm">
                    <span className="font-medium text-[#C6FF00]">5,0 estrelas</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span>{activeReview.source}</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span>{activeReview.highlight}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
              <span className="text-xs font-medium text-[#6E7680] tabular-nums">
                0{activeIndex + 1} / 0{REAL_TESTIMONIALS.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Depoimento anterior"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#08090A] text-[#F7F8F9] transition-colors duration-200 hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Próximo depoimento"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#08090A] text-[#F7F8F9] transition-colors duration-200 hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* All 4 real testimonials selector strip */}
        <div
          className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label="Depoimentos reais do Google"
        >
          {REAL_TESTIMONIALS.map((review, index) => {
            const isSelected = index === activeIndex;
            return (
              <Reveal
                key={review.id}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={index * 0.05}
                distance={20}
                className="h-full"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className={`flex h-full w-full flex-col justify-between p-6 text-left transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#171A1D] text-[#F7F8F9]'
                      : 'bg-[#08090A] text-[#A1A8B0] hover:bg-[#14171A] hover:text-[#F7F8F9]'
                  }`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          isSelected ? 'text-[#C6FF00]' : 'text-[#6E7680]'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className="flex items-center gap-0.5 text-[#C6FF00]"
                        aria-hidden="true"
                      >
                        {Array.from({ length: review.rating }).map((_, s) => (
                          <Star key={s} className="h-3 w-3 fill-current" />
                        ))}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#F7F8F9]">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-3 text-xs text-[#6E7680]">
                    <span>{review.highlight}</span>
                    <span>Google</span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { MEDIA_ASSETS, buildWhatsAppUrl } from '../utils/clubData';
import { ParallaxMedia, Reveal } from './MotionPrimitives';

export function FinalCtaSection() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="contato"
      aria-labelledby="cta-heading"
      className="relative overflow-hidden border-t border-white/10 bg-[#08090A] py-28 sm:py-36 lg:py-44"
    >
      {/* Subtle dark-scrimmed padel net backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <ParallaxMedia
          src={MEDIA_ASSETS.structureWide}
          alt=""
          offset={32}
          className="h-full w-full"
          imgClassName="opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090A] via-[#08090A]/72 to-[#08090A]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 text-center sm:px-8 lg:px-12">
        <Reveal direction="up" distance={28} className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-medium text-[#C6FF00] tabular-nums">
            07. Entre em quadra
          </p>
          <h2
            id="cta-heading"
            className="font-display text-[clamp(3.6rem,11vw,8.5rem)] font-extrabold leading-[0.88] tracking-[-0.02em] text-[#F7F8F9] text-balance"
          >
            VAMOS JOGAR?
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-[#D2D7DC] sm:text-lg">
            Conheça o Volx Padel e venha viver essa experiência.
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center justify-center gap-2.5 bg-[#C6FF00] px-10 text-base font-bold text-[#08090A] whitespace-nowrap transition-colors duration-200 hover:bg-[#D4FF3D]"
            >
              <span>Entre em contato</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

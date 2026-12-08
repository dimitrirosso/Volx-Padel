import { EXPERIENCE_PILLARS, MEDIA_ASSETS } from '../utils/clubData';
import { ParallaxMedia, Reveal } from './MotionPrimitives';

export function ExperienceSection() {
  return (
    <section
      id="experiencia"
      aria-labelledby="experience-heading"
      className="relative overflow-x-clip border-t border-white/8 bg-[#08090A] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Top asymmetric header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal direction="left" className="lg:col-span-7">
            <p className="mb-3 text-sm font-medium text-[#C6FF00] tabular-nums">
              02. A Experiência Volx
            </p>
            <h2
              id="experience-heading"
              className="font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-extrabold leading-[0.96] tracking-[-0.01em] text-[#F7F8F9] text-balance"
            >
              ONDE O JOGO ENCONTRA A EXPERIÊNCIA.
            </h2>
          </Reveal>

          <Reveal direction="right" delay={0.1} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-base leading-relaxed text-[#A1A8B0]">
              Cada detalhe do Volx Padel é percebido por quem entra em quadra: organização,
              segurança no acesso e uma recepção próxima que faz você se sentir em casa desde a
              primeira partida.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric editorial split: numbered pillars (left) + large architectural photograph (right) */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-5">
            <ol className="divide-y divide-white/10 border-y border-white/10">
              {EXPERIENCE_PILLARS.map((pillar, index) => (
                <li key={pillar.number}>
                  <Reveal
                    direction="left"
                    delay={index * 0.06}
                    distance={32}
                    className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-4 py-5 transition-colors duration-200 hover:bg-white/[0.02]"
                  >
                    <span className="font-display text-xl font-bold text-[#C6FF00] tabular-nums">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#F7F8F9] transition-colors duration-200 group-hover:text-[#C6FF00]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#A1A8B0]">
                        {pillar.detail}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <Reveal
            direction="right"
            delay={0.12}
            className="order-1 flex flex-col lg:order-2 lg:col-span-7"
          >
            <div className="relative flex-1">
              {/* Subtle court-line corner accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -top-2.5 hidden h-16 w-16 border-r border-t border-[#C6FF00]/60 sm:block"
              />
              <ParallaxMedia
                src={MEDIA_ASSETS.experience}
                alt="Imagem de referência de quadra de padel moderna com paredes de vidro panorâmicas e corredores organizados"
                fallbackLabel="Experiência Volx"
                offset={26}
                className="aspect-[4/3] w-full border border-white/10 lg:h-full lg:min-h-[520px]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08090A]/80 to-transparent"
                />
              </ParallaxMedia>
            </div>
            <p className="mt-3 text-right text-xs text-[#6E7680]">
              Imagem de referência ilustrativa · Floresta, Porto Alegre - RS
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

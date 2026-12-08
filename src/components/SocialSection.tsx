import { MEDIA_ASSETS, SOCIAL_HIGHLIGHTS } from '../utils/clubData';
import { ParallaxMedia, Reveal } from './MotionPrimitives';

export function SocialSection() {
  return (
    <section
      id="convivencia"
      aria-labelledby="social-heading"
      className="relative overflow-x-clip border-t border-white/8 bg-[#08090A] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: lifestyle lounge photograph entering from left */}
          <Reveal direction="left" className="flex flex-col lg:col-span-7">
            <div className="relative flex-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -left-2.5 hidden h-16 w-16 border-b border-l border-[#C6FF00]/60 sm:block"
              />
              <ParallaxMedia
                src={MEDIA_ASSETS.socialLounge}
                alt="Imagem de referência de amigos confraternizando com cerveja gelada ao lado da quadra de padel após a partida"
                fallbackLabel="Convivência Volx"
                offset={24}
                className="aspect-[16/10] w-full border border-white/10 lg:h-full lg:min-h-[480px]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090A]/60 via-transparent to-transparent"
                />
              </ParallaxMedia>
            </div>
            <p className="mt-3 text-xs text-[#6E7680]">
              Imagem de referência ilustrativa do pós-jogo
            </p>
          </Reveal>

          {/* Right: copy + editorial highlights entering from right */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <Reveal direction="right">
              <p className="mb-3 text-sm font-medium text-[#C6FF00] tabular-nums">
                04. Muito Além do Jogo
              </p>
              <h2
                id="social-heading"
                className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold leading-[0.96] tracking-[-0.01em] text-[#F7F8F9] text-balance"
              >
                O JOGO NÃO TERMINA NA QUADRA.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A1A8B0]">
                No Volx, a partida continua depois do último ponto. Cerveja gelada, recepção
                acolhedora e um clima familiar fazem do clube um lugar para estar — não apenas
                para jogar.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              {SOCIAL_HIGHLIGHTS.map((item, idx) => (
                <Reveal
                  key={item.title}
                  direction="right"
                  delay={0.08 + idx * 0.06}
                  distance={28}
                >
                  <h3 className="text-sm font-semibold text-[#F7F8F9]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A8B0]">{item.detail}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

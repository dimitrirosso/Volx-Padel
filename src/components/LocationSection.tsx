import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  CLUB_INFO,
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsSearchUrl,
  buildWhatsAppUrl,
} from '../utils/clubData';
import { Reveal } from './MotionPrimitives';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const embedUrl = buildGoogleMapsEmbedUrl(mapsApiKey);
  const externalMapsUrl = buildGoogleMapsSearchUrl();
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de mais informações sobre o Volx Padel.',
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLUB_INFO.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="localizacao"
      aria-labelledby="location-heading"
      className="relative overflow-x-clip border-t border-white/8 bg-[#08090A] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <Reveal direction="left" className="max-w-2xl">
          <p className="mb-3 text-sm font-medium text-[#C6FF00] tabular-nums">
            06. Localização
          </p>
          <h2
            id="location-heading"
            className="font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-extrabold leading-[0.96] tracking-[-0.01em] text-[#F7F8F9] text-balance"
          >
            SEU PRÓXIMO JOGO COMEÇA AQUI.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Left: Structured address, phone, and actions */}
          <Reveal
            direction="left"
            delay={0.08}
            className="flex flex-col justify-between border border-white/10 bg-[#111315] p-7 sm:p-9 lg:col-span-5"
          >
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-3xl font-extrabold tracking-wide text-[#F7F8F9]">
                  {CLUB_INFO.name}
                </h3>
                <address className="mt-4 space-y-1 text-base not-italic leading-relaxed text-[#D2D7DC]">
                  <p>{CLUB_INFO.street}</p>
                  <p>
                    {CLUB_INFO.neighborhood}, {CLUB_INFO.city} - {CLUB_INFO.state}
                  </p>
                  <p className="text-sm text-[#A1A8B0] tabular-nums">
                    CEP {CLUB_INFO.zip}
                  </p>
                </address>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="mt-4 inline-flex h-10 items-center gap-2 border border-white/15 px-3.5 text-xs font-medium text-[#D2D7DC] transition-colors duration-200 hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  {copied ? (
                    <>
                      <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#C6FF00]" />
                      <span className="text-[#C6FF00]">Endereço copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Copiar endereço</span>
                    </>
                  )}
                </button>
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="text-xs font-medium text-[#A1A8B0]">Telefone e WhatsApp</p>
                <a
                  href={CLUB_INFO.phoneHref}
                  className="mt-1.5 inline-flex items-center gap-2 font-display text-3xl font-bold tracking-tight text-[#F7F8F9] tabular-nums transition-colors duration-200 hover:text-[#C6FF00]"
                >
                  <Phone aria-hidden="true" className="h-5 w-5 text-[#C6FF00]" />
                  <span>{CLUB_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-7">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 bg-[#C6FF00] px-6 text-sm font-semibold text-[#08090A] whitespace-nowrap transition-colors duration-200 hover:bg-[#D4FF3D]"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                <span>Falar pelo WhatsApp</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={externalMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 border border-white/20 bg-transparent px-6 text-sm font-medium text-[#F7F8F9] whitespace-nowrap transition-colors duration-200 hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <MapPin aria-hidden="true" className="h-4 w-4" />
                <span>Abrir no Google Maps</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </Reveal>

          {/* Right: Embedded Google Maps iframe (Maps Embed API - place mode) */}
          <Reveal direction="right" delay={0.14} className="lg:col-span-7">
            <div className="relative h-[380px] w-full overflow-hidden border border-white/10 bg-[#111315] sm:h-[440px] lg:h-full lg:min-h-[470px]">
              {embedUrl ? (
                <iframe
                  title="Mapa de localização do Volx Padel em Porto Alegre, RS"
                  src={embedUrl}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale-[20%] contrast-[1.04]"
                />
              ) : (
                <div className="volx-grid-pattern flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center border border-[#C6FF00]/40 bg-[#C6FF00]/10 text-[#C6FF00]">
                    <MapPin aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F7F8F9]">
                    {CLUB_INFO.name}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-[#A1A8B0]">
                    {CLUB_INFO.street} · {CLUB_INFO.neighborhood}, {CLUB_INFO.city} -{' '}
                    {CLUB_INFO.state}
                  </p>
                  <a
                    href={externalMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex h-11 items-center gap-2 bg-[#C6FF00] px-6 text-sm font-semibold text-[#08090A] transition-colors hover:bg-[#D4FF3D]"
                  >
                    <span>Ver rota no Google Maps</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

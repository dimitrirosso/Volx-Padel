import { ArrowUpRight } from 'lucide-react';
import {
  CLUB_INFO,
  NAV_ITEMS,
  buildGoogleMapsSearchUrl,
  buildWhatsAppUrl,
} from '../utils/clubData';
import { VolxWordmark } from './MotionPrimitives';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl();
  const mapsUrl = buildGoogleMapsSearchUrl();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#08090A] text-[#A1A8B0]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand & address */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              aria-label="Volx Padel — Voltar ao topo"
              className="inline-flex items-center gap-2"
            >
              <VolxWordmark className="text-3xl" />
              <span className="font-display text-3xl font-bold tracking-[0.06em] text-[#A1A8B0]">
                PADEL
              </span>
            </a>

            <address className="mt-5 space-y-1 text-sm not-italic leading-relaxed text-[#A1A8B0]">
              <p>{CLUB_INFO.street}</p>
              <p>
                {CLUB_INFO.neighborhood}, {CLUB_INFO.city} - {CLUB_INFO.state}
              </p>
              <p className="tabular-nums">CEP {CLUB_INFO.zip}</p>
            </address>

            <p className="mt-4 text-sm">
              <a
                href={CLUB_INFO.phoneHref}
                className="font-medium text-[#F7F8F9] tabular-nums transition-colors hover:text-[#C6FF00]"
              >
                {CLUB_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Navigation mirror */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold text-[#F7F8F9]">Navegação</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="transition-colors duration-200 hover:text-[#C6FF00]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact links (no unconfirmed social handles) */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold text-[#F7F8F9]">Contato e acesso</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#F7F8F9] transition-colors hover:text-[#C6FF00]"
                >
                  <span>WhatsApp — {CLUB_INFO.phoneDisplay}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
              <li>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#F7F8F9] transition-colors hover:text-[#C6FF00]"
                >
                  <span>Localização no Google Maps</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-[#6E7680]">
              Nota 5,0 / 5,0 baseada em 11 avaliações no Google.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/8 pt-6 text-xs text-[#6E7680] sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Volx Padel · Porto Alegre, RS.</p>
          <p>{CLUB_INFO.referencePhotoNotice}</p>
        </div>
      </div>
    </footer>
  );
}

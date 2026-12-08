export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ExperiencePillar {
  number: string;
  title: string;
  detail: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspectClass: string;
  spanClass: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  rating: number;
  source: string;
  highlight: string;
}

export const CLUB_INFO = {
  name: 'Volx Padel',
  shortName: 'VOLX',
  street: 'Rua Comendador Azevedo, 185',
  neighborhood: 'Floresta',
  city: 'Porto Alegre',
  state: 'RS',
  zip: '90220-150',
  fullAddress: 'Rua Comendador Azevedo, 185 — Floresta, Porto Alegre - RS, CEP 90220-150',
  mapQuery: 'Volx Padel, Rua Comendador Azevedo, 185, Floresta, Porto Alegre - RS, 90220-150',
  phoneDisplay: '(51) 99553-3716',
  phoneHref: 'tel:+5551995533716',
  whatsappNumber: '555199553716',
  whatsappBaseUrl: 'https://wa.me/555199553716',
  ratingValue: 5.0,
  ratingMax: 5.0,
  reviewCount: 11,
  referencePhotoNotice:
    'Imagens de referência ilustrativas do esporte utilizadas para ambientação visual.',
} as const;

export const MEDIA_ASSETS = {
  hero: '/src/assets/images/hero_padel_court_1796417004802.jpg',
  experience: '/src/assets/images/experience_club_court_1796417006286.jpg',
  structureVertical: '/src/assets/images/structure_smash_action_1796417008545.jpg',
  structureWide: '/src/assets/images/structure_net_detail_1796417008996.jpg',
  structureCorner: '/src/assets/images/structure_glass_perspective_1796417009436.jpg',
  socialLounge: '/src/assets/images/social_lounge_beer_1796417010638.jpg',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'experiencia', label: 'Experiência', href: '#experiencia' },
  { id: 'estrutura', label: 'Estrutura', href: '#estrutura' },
  { id: 'convivencia', label: 'Convivência', href: '#convivencia' },
  { id: 'avaliacoes', label: 'Avaliações', href: '#avaliacoes' },
  { id: 'localizacao', label: 'Localização', href: '#localizacao' },
] as const;

export const EXPERIENCE_PILLARS: readonly ExperiencePillar[] = [
  {
    number: '01',
    title: 'Ambiente organizado',
    detail: 'Cuidado visível em cada espaço para que o foco fique inteiramente no seu jogo.',
  },
  {
    number: '02',
    title: 'Excelente recepção',
    detail: 'Atendimento acolhedor desde a chegada até o fim da partida.',
  },
  {
    number: '03',
    title: 'Equipe atenciosa',
    detail: 'Time presente e prestativo, reconhecido diretamente por quem frequenta o clube.',
  },
  {
    number: '04',
    title: 'Ambiente familiar',
    detail: 'Clima leve e respeitoso para jogar com amigos e receber a família.',
  },
  {
    number: '05',
    title: 'Segurança no acesso',
    detail: 'Controle de entrada e tranquilidade para aproveitar cada visita.',
  },
  {
    number: '06',
    title: 'Foco no padel',
    detail: 'Estrutura dedicada à prática do esporte no bairro Floresta, em Porto Alegre.',
  },
] as const;

export const STRUCTURE_GALLERY: readonly GalleryPhoto[] = [
  {
    id: 'intensity',
    src: MEDIA_ASSETS.structureVertical,
    alt: 'Imagem de referência de jogadora de padel em movimento durante partida em quadra coberta',
    caption: 'Intensidade em cada ponto',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'lg:col-span-5 lg:row-span-2',
  },
  {
    id: 'net-perspective',
    src: MEDIA_ASSETS.structureWide,
    alt: 'Imagem de referência da rede, raquetes e bola de padel em quadra com iluminação cênica',
    caption: 'Pronta para o próximo set',
    aspectClass: 'aspect-[16/9]',
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'glass-geometry',
    src: MEDIA_ASSETS.structureCorner,
    alt: 'Imagem de referência de quadra de padel moderna com paredes de vidro e estrutura metálica',
    caption: 'Geometria, vidro e precisão',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'lg:col-span-4',
  },
] as const;

export const SOCIAL_HIGHLIGHTS: readonly { title: string; detail: string }[] = [
  {
    title: 'Ambiente familiar',
    detail: 'Um ponto de encontro confortável para compartilhar o ritmo do clube com quem você gosta.',
  },
  {
    title: 'Equipe sensacional',
    detail: 'Recepção próxima e energia positiva que transformam uma partida em rotina.',
  },
  {
    title: 'Cerveja gelada',
    detail: 'A pausa certa depois do último ponto para rever as jogadas e estender a conversa.',
  },
  {
    title: 'Organização e segurança',
    detail: 'Acesso seguro e espaço bem cuidado do primeiro ao último minuto no clube.',
  },
] as const;

export const REAL_TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 'review-1',
    quote: 'Ótima recepção e boas quadras de padel. Recomendo.',
    rating: 5,
    source: 'Avaliação no Google',
    highlight: 'Recepção e quadras',
  },
  {
    id: 'review-2',
    quote: 'Equipe sensacional, ambiente familiar, segurança total de acesso.',
    rating: 5,
    source: 'Avaliação no Google',
    highlight: 'Ambiente e segurança',
  },
  {
    id: 'review-3',
    quote: 'Ótimo local para a prática de PADEL, muito organizado, recomendo.',
    rating: 5,
    source: 'Avaliação no Google',
    highlight: 'Organização',
  },
  {
    id: 'review-4',
    quote: 'Quadra top e cerveja trincando! Vale a pena ir!',
    rating: 5,
    source: 'Avaliação no Google',
    highlight: 'Pós-jogo',
  },
] as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = CLUB_INFO.whatsappBaseUrl;
  const trimmed = message?.trim();
  if (!trimmed) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(trimmed)}`;
}

export function buildGoogleMapsSearchUrl(query: string = CLUB_INFO.mapQuery): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsEmbedUrl(
  apiKey: string | undefined,
  query: string = CLUB_INFO.mapQuery,
): string | null {
  const cleanedKey = apiKey?.trim();
  if (!cleanedKey) {
    return null;
  }
  const params = new URLSearchParams({
    key: cleanedKey,
    q: query,
    language: 'pt-BR',
    region: 'BR',
    zoom: '16',
  });
  return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
}

export function formatPtBrDecimal(value: number, decimals: number = 1): string {
  const factor = Math.pow(10, decimals);
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return rounded.toFixed(decimals).replace('.', ',');
}

export function wrapIndex(current: number, delta: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  return ((current + delta) % length + length) % length;
}

export function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

export type PostType = 'artigo' | 'clipping';

export type PostCategory =
  | 'Pix'
  | 'Cartões'
  | 'Regulamentação'
  | 'Open Finance'
  | 'Cripto'
  | 'Negócios'
  | 'Tecnologia'
  | 'Meios de Pagamento';

export interface Post {
  id: string;
  slug: string;
  title: string;
  date: string; // ISO YYYY-MM-DD
  type: PostType;
  category: PostCategory;
  excerpt: string;
  content: string[];
  coverImage?: string;
  author: string;
  authorRole?: string;
  readingTimeMin: number;
  featured?: boolean;
  sourceNote?: string;
}

export interface Columnist {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  initials: string;
  bio: string;
  isBrand?: boolean;
}

export interface Partner {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  initials: string;
  bio: string;
  todoImagePath?: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  tagline: string;
  url?: string;
}

export interface VideoPanelGuest {
  name: string;
  role: string;
}

export interface VideoPanel {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  youtubeUrl?: string;
  youtubeEmbedId?: string;
  duration: string;
  guests: VideoPanelGuest[];
  topics: string[];
}

export interface AgendaEvent {
  id: string;
  title: string;
  dateLabel: string;
  isoDate?: string;
  format: string;
  location: string;
  category: string;
  registrationUrl?: string;
}

export interface CurrencyQuote {
  code: 'USD' | 'EUR' | 'GBP';
  name: string;
  bid: number | null;
  pctChange: number | null;
  source: 'live' | 'fallback';
  updatedAt?: string;
}

export interface MarketIndex {
  id: 'IPCA' | 'INPC' | 'IGP-M' | 'SELIC' | 'POUPANCA' | 'CDI' | 'IBOV';
  label: string;
  value: number | null;
  unit: '%' | 'pts';
  period: string;
  source: 'live' | 'fallback';
  updatedAt?: string;
}

export type RouteName =
  | 'home'
  | 'artigos'
  | 'artigo'
  | 'sobre'
  | 'contato'
  | 'privacidade';

export interface RouteMatch {
  name: RouteName;
  slug?: string;
  params: Record<string, string>;
}

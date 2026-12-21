import { Post, PostCategory, PostType } from '../types/editorial';

export interface PostFilters {
  type?: 'todos' | PostType;
  category?: 'todas' | PostCategory;
  author?: string;
  query?: string;
}

export interface PaginationResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
}

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function sortPostsByDateDesc(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function filterPosts(posts: Post[], filters: PostFilters): Post[] {
  const normalizedQuery = filters.query ? normalizeText(filters.query) : '';
  const normalizedAuthor = filters.author ? normalizeText(filters.author) : '';

  const filtered = posts.filter((post) => {
    if (filters.type && filters.type !== 'todos' && post.type !== filters.type) {
      return false;
    }
    if (filters.category && filters.category !== 'todas' && post.category !== filters.category) {
      return false;
    }
    if (normalizedAuthor && normalizeText(post.author) !== normalizedAuthor) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = normalizeText(
        `${post.title} ${post.excerpt} ${post.category} ${post.author} ${post.content.join(' ')}`
      );
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  return sortPostsByDateDesc(filtered);
}

export function paginateItems<T>(
  items: T[],
  requestedPage: number,
  pageSize = 12
): PaginationResult<T> {
  const safeSize = Math.max(1, Math.floor(pageSize));
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safeSize));
  const page = Math.min(Math.max(1, Math.floor(requestedPage || 1)), totalPages);
  const startIndex = (page - 1) * safeSize;
  const endIndex = Math.min(startIndex + safeSize, totalItems);
  return {
    items: items.slice(startIndex, endIndex),
    page,
    pageSize: safeSize,
    totalItems,
    totalPages,
    startIndex,
    endIndex,
  };
}

export function getRelatedPosts(allPosts: Post[], current: Post, limit = 3): Post[] {
  const candidates = sortPostsByDateDesc(allPosts.filter((p) => p.id !== current.id));
  const sameCategory = candidates.filter((p) => p.category === current.category);
  const sameType = candidates.filter(
    (p) => p.category !== current.category && p.type === current.type
  );
  const rest = candidates.filter(
    (p) => p.category !== current.category && p.type !== current.type
  );
  return [...sameCategory, ...sameType, ...rest].slice(0, limit);
}

const MONTHS_SHORT = [
  'jan', 'fev', 'mar', 'abr', 'mai', 'jun',
  'jul', 'ago', 'set', 'out', 'nov', 'dez',
];

const MONTHS_LONG = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

export function formatDateShort(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const [year, month, day] = parts;
  const monthLabel = MONTHS_SHORT[month - 1];
  if (!monthLabel) return isoDate;
  return `${String(day).padStart(2, '0')} ${monthLabel} ${year}`;
}

export function formatDateLong(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const [year, month, day] = parts;
  const monthLabel = MONTHS_LONG[month - 1];
  if (!monthLabel) return isoDate;
  return `${day} de ${monthLabel} de ${year}`;
}

export function getPostTypeLabel(type: PostType): string {
  return type === 'artigo' ? 'Artigo' : 'Clipping';
}

export function formatBRL(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatIndexValue(value: number | null, unit: '%' | 'pts'): string {
  if (value === null || !Number.isFinite(value)) return '—';
  if (unit === 'pts') {
    return Math.round(value).toLocaleString('pt-BR');
  }
  return `${value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`;
}

export function formatVariation(pct: number | null): string | null {
  if (pct === null || !Number.isFinite(pct)) return null;
  const sign = pct > 0 ? '+' : '';
  return `${sign}${pct.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`;
}

export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo.';
  }
  const emailTrim = values.email.trim();
  if (!emailTrim) {
    errors.email = 'Informe seu e-mail.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Selecione ou informe um assunto.';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Escreva uma mensagem com pelo menos 15 caracteres.';
  }
  return errors;
}

export function calculateReadingProgress(
  scrollY: number,
  articleTop: number,
  articleHeight: number,
  viewportHeight: number
): number {
  const scrollable = articleHeight - viewportHeight * 0.6;
  if (scrollable <= 0) return scrollY > articleTop ? 100 : 0;
  const raw = ((scrollY - articleTop) / scrollable) * 100;
  return Math.min(100, Math.max(0, Math.round(raw)));
}

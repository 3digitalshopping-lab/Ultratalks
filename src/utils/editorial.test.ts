import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterPosts,
  paginateItems,
  formatDateShort,
  formatDateLong,
  formatBRL,
  formatIndexValue,
  validateContactForm,
  getRelatedPosts,
  calculateReadingProgress,
} from './editorial';
import { parseRoute, buildArticlesHref } from './router';
import { ULTRATALKS_POSTS } from '../data/ultratalksPosts';
import { getImageUrl } from '../config/media';
import { COLUMNISTS, PARTNERS, SPONSORS } from '../data/people';
import { ULTRATALKS_VIDEOS } from '../data/videos';

test('media helper and mappings match exact filenames and brand avatar flags', () => {
  assert.equal(getImageUrl('logo.svg'), '/images/logo.svg');
  assert.equal(getImageUrl('logo-white.svg'), '/images/logo-white.svg');

  const luizPartner = PARTNERS.find((p) => p.id === 'luiz-carlos-pereira');
  const luizCol = COLUMNISTS.find((c) => c.id === 'luiz-carlos-pereira');
  assert.equal(luizPartner?.avatar, '/images/luiz-carlos-pereira_avatar.png');
  assert.equal(luizCol?.avatar, '/images/luiz-carlos-pereira_avatar.png');

  const daniel = PARTNERS.find((p) => p.id === 'daniel-nery');
  const felipe = PARTNERS.find((p) => p.id === 'felipe-diniz-maciel');
  assert.equal(daniel?.avatar, undefined);
  assert.equal(daniel?.initials, 'DN');
  assert.equal(felipe?.avatar, undefined);
  assert.equal(felipe?.initials, 'FM');

  const fialdini = COLUMNISTS.find((c) => c.id === 'fialdini-advogados');
  const pagosCol = COLUMNISTS.find((c) => c.id === 'pagos');
  assert.equal(fialdini?.isBrand, true);
  assert.equal(pagosCol?.isBrand, true);

  assert.deepEqual(
    SPONSORS.map((s) => s.logo),
    [
      '/images/pagos-logo-bar.png',
      '/images/speedpay-logo-bar.png',
      '/images/up_logo.png',
    ]
  );

  assert.deepEqual(
    ULTRATALKS_VIDEOS.map((v) => v.coverImage),
    [
      '/images/Painel-UltraTalks-009-v1.png',
      '/images/Painel-UltraTalks-010-v2.png',
    ]
  );
});

test('dataset includes all 16 real UltraTalks publications (7 artigos + 9 clippings)', () => {
  assert.equal(ULTRATALKS_POSTS.length, 16);
  const artigos = ULTRATALKS_POSTS.filter((p) => p.type === 'artigo');
  const clippings = ULTRATALKS_POSTS.filter((p) => p.type === 'clipping');
  assert.equal(artigos.length, 7);
  assert.equal(clippings.length, 9);
});

test('all 16 posts map to the exact real coverImage filenames in /images/', () => {
  const expectedByDate: Record<string, string> = {
    '2025-11-06': 'foto-cli.webp',
    '2025-10-01': 'Foto-clipping-01.10.webp',
    '2025-09-24': 'foto-clipping-24.09.webp',
    '2025-09-17': 'Clipping-17.09.webp',
    '2025-09-10': 'Foto-site-tiiside.webp',
    '2025-08-27': 'capa-2025-08-27.webp',
    '2025-08-13': 'PrincipaisBandeiras.webp',
    '2025-07-23': 'Clipping-23.07.2025.webp',
    '2025-07-16': 'Open-finance.webp',
    '2025-07-08': 'CaP-Fialdini-003-base.jpg',
    '2025-06-24': 'feche-as-maos-segurando-um-dispositivo-com-o-aplicativo-de-compras-scaled.webp',
    '2025-06-17': 'Sem-titulo-2.webp',
    '2025-06-06': 'capa-2025-06-06.webp',
    '2025-06-03': 'plano-de-fundo-de-programacao-com-pessoa-trabalhando-com-codigos-no-computador.webp',
    '2025-05-27': '7180160.jpg',
    '2025-05-26': 'pessoa-que-paga-com-seu-aplicativo-de-carteira-para-smartphone-scaled.jpg',
  };

  for (const [date, filename] of Object.entries(expectedByDate)) {
    const post = ULTRATALKS_POSTS.find((p) => p.date === date);
    assert.ok(post, `Missing post for date ${date}`);
    assert.equal(post.coverImage, `/images/${filename}`);
  }
});

test('filterPosts filters by type, category, author and accent-insensitive query', () => {
  const pixClippings = filterPosts(ULTRATALKS_POSTS, {
    type: 'clipping',
    category: 'Pix',
  });
  assert.equal(pixClippings.length, 2);
  assert.ok(pixClippings[0].date >= pixClippings[1].date);

  const accentSearch = filterPosts(ULTRATALKS_POSTS, {
    query: 'regulamentacao',
  });
  assert.ok(accentSearch.length >= 3);

  const authorSearch = filterPosts(ULTRATALKS_POSTS, {
    author: 'Fialdini Advogados',
  });
  assert.equal(authorSearch.length, 1);
  assert.match(authorSearch[0].title, /CSLL/);
});

test('paginateItems slices 12 items per page and clamps bounds', () => {
  const page1 = paginateItems(ULTRATALKS_POSTS, 1, 12);
  assert.equal(page1.items.length, 12);
  assert.equal(page1.totalPages, 2);
  assert.equal(page1.page, 1);

  const page2 = paginateItems(ULTRATALKS_POSTS, 2, 12);
  assert.equal(page2.items.length, 4);
  assert.equal(page2.page, 2);

  const clamped = paginateItems(ULTRATALKS_POSTS, 99, 12);
  assert.equal(clamped.page, 2);
});

test('getRelatedPosts prioritizes same category and excludes current article', () => {
  const current = ULTRATALKS_POSTS.find((p) => p.category === 'Cartões')!;
  const related = getRelatedPosts(ULTRATALKS_POSTS, current, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((p) => p.id !== current.id));
  assert.equal(related[0].category, 'Cartões');
});

test('date and market number formatting produce clean pt-BR output', () => {
  assert.equal(formatDateShort('2025-08-13'), '13 ago 2025');
  assert.equal(formatDateLong('2025-11-06'), '6 de novembro de 2025');
  assert.match(formatBRL(5.42), /R\$\s*5,42/);
  assert.equal(formatBRL(null), '—');
  assert.equal(formatIndexValue(10.75, '%'), '10,75%');
  assert.equal(formatIndexValue(131250.4, 'pts'), '131.250');
});

test('validateContactForm enforces required fields and email format', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const badEmail = validateContactForm({
    name: 'Ana Silva',
    email: 'invalido',
    company: 'Fintech BR',
    subject: 'Parceria',
    message: 'Gostaria de conversar sobre painéis e conteúdo.',
  });
  assert.ok(badEmail.email);
  assert.equal(badEmail.name, undefined);

  const valid = validateContactForm({
    name: 'Ana Silva',
    email: 'ana@empresa.com.br',
    company: 'Fintech BR',
    subject: 'Parceria',
    message: 'Gostaria de conversar sobre painéis e conteúdo editorial.',
  });
  assert.deepEqual(valid, {});
});

test('router parses core routes, article slugs, and query strings', () => {
  assert.equal(parseRoute('/').name, 'home');
  assert.equal(parseRoute('/sobre').name, 'sobre');
  assert.equal(parseRoute('/contato').name, 'contato');
  assert.equal(parseRoute('/privacidade').name, 'privacidade');
  const art = parseRoute('/artigos/tap-on-phone-futuro-dos-pagamentos-palma-da-mao');
  assert.equal(art.name, 'artigo');
  assert.equal(art.slug, 'tap-on-phone-futuro-dos-pagamentos-palma-da-mao');
  const filtered = parseRoute('/artigos', '?tipo=clipping&categoria=Pix&pagina=2');
  assert.equal(filtered.name, 'artigos');
  assert.equal(filtered.params.tipo, 'clipping');
  assert.equal(filtered.params.categoria, 'Pix');
  assert.equal(
    buildArticlesHref({ tipo: 'artigo', categoria: 'Cartões', pagina: 2 }),
    '/artigos?tipo=artigo&categoria=Cart%C3%B5es&pagina=2'
  );
});

test('calculateReadingProgress clamps between 0 and 100', () => {
  assert.equal(calculateReadingProgress(0, 100, 1200, 800), 0);
  assert.equal(calculateReadingProgress(3000, 100, 1200, 800), 100);
  const mid = calculateReadingProgress(460, 100, 1200, 800);
  assert.ok(mid > 0 && mid < 100);
});

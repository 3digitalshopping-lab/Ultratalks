import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, Play, Search } from 'lucide-react';
import { AGENDA_EVENTS } from '../data/agenda';
import { COLUMNISTS, SOCIAL_LINKS, SPONSORS } from '../data/people';
import { POST_CATEGORIES, ULTRATALKS_POSTS } from '../data/ultratalksPosts';
import { ULTRATALKS_VIDEOS } from '../data/videos';
import { PostCategory, PostType, VideoPanel } from '../types/editorial';
import {
  filterPosts,
  formatDateShort,
  getPostTypeLabel,
  sortPostsByDateDesc,
} from '../utils/editorial';
import { buildArticlesHref } from '../utils/router';
import { ArticleCard } from '../components/ArticleCard';
import { MarketIndicatorsBar } from '../components/MarketIndicatorsBar';
import { Avatar, EditorialImage, SponsorLogo } from '../components/Media';
import { VideoModal } from '../components/VideoModal';

interface HomePageProps {
  onNavigate: (href: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedType, setSelectedType] = useState<'todos' | PostType>('todos');
  const [selectedCategory, setSelectedCategory] = useState<'todas' | PostCategory>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState<VideoPanel | null>(null);

  const orderedPosts = useMemo(() => sortPostsByDateDesc(ULTRATALKS_POSTS), []);

  // Destaque principal editorial: prioriza o artigo analítico mais recente sobre bandeiras de cartões
  const leadPost =
    orderedPosts.find((p) => p.type === 'artigo' && p.featured) ?? orderedPosts[0];
  const secondaryPosts = orderedPosts
    .filter((p) => p.id !== leadPost.id)
    .slice(0, 4);

  const filteredFeed = useMemo(() => {
    return filterPosts(ULTRATALKS_POSTS, {
      type: selectedType,
      category: selectedCategory,
      query: searchQuery,
    }).slice(0, 6);
  }, [selectedType, selectedCategory, searchQuery]);

  const totalMatches = useMemo(() => {
    return filterPosts(ULTRATALKS_POSTS, {
      type: selectedType,
      category: selectedCategory,
      query: searchQuery,
    }).length;
  }, [selectedType, selectedCategory, searchQuery]);

  const handleLink = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="bg-white">
      {/* 1. HERO / DESTAQUES EDITORIAIS */}
      <section aria-label="Destaques editoriais" className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-10 lg:pb-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 mb-7 border-b border-[#E2E8F0]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#158E91]">
              Editorial UltraTalks
            </p>
            <h1
              className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#083D47] mt-1 leading-tight"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Inteligência em meios de pagamento e mercado financeiro
            </h1>
          </div>
          <a
            href="/artigos"
            onClick={(e) => handleLink('/artigos', e)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#083D47] hover:text-[#158E91] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explorar acervo</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Matéria Principal */}
          <article className="lg:col-span-7 group flex flex-col">
            <a
              href={`/artigos/${leadPost.slug}`}
              onClick={(e) => handleLink(`/artigos/${leadPost.slug}`, e)}
              className="flex flex-col h-full rounded-lg overflow-hidden border border-[#E2E8F0] hover:border-[#1EB5B8] transition-colors bg-white"
            >
              <EditorialImage
                src={leadPost.coverImage}
                alt={leadPost.title}
                kicker={`Destaque · ${getPostTypeLabel(leadPost.type)} · ${leadPost.category}`}
                title="Arranjos, bandeiras, emissores e regras que sustentam o mercado de cartões no Brasil"
                subtitle={`${leadPost.author} · ${formatDateShort(leadPost.date)}`}
                aspectClassName="aspect-[3/2]"
                tone="petrol"
              />
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <div className="text-xs text-[#475569] flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-2.5">
                  <span className="font-semibold text-[#158E91]">{getPostTypeLabel(leadPost.type)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{formatDateShort(leadPost.date)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{leadPost.readingTimeMin} min de leitura</span>
                </div>
                <h2
                  className="text-2xl sm:text-[28px] font-semibold text-[#083D47] group-hover:text-[#062B33] leading-[1.22] transition-colors"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {leadPost.title}
                </h2>
                <p className="text-[15px] text-[#475569] leading-relaxed mt-3 flex-1">
                  {leadPost.excerpt}
                </p>
                <div className="pt-5 mt-5 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0F172A]">Por {leadPost.author}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#083D47] group-hover:text-[#158E91]">
                    Ler análise
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </a>
          </article>

          {/* Destaques Secundários */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#F4F8F9] border border-[#E2E8F0] rounded-lg p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#083D47] pb-3 border-b border-[#E2E8F0]">
              Destaques Recentes
            </div>
            <div className="divide-y divide-[#E2E8F0] flex-1 flex flex-col justify-between my-1">
              {secondaryPosts.map((post) => (
                <ArticleCard
                  key={post.id}
                  post={post}
                  onNavigate={onNavigate}
                  variant="compact"
                />
              ))}
            </div>
            <div className="pt-4 border-t border-[#E2E8F0]">
              <a
                href="/artigos"
                onClick={(e) => handleLink('/artigos', e)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#083D47] hover:text-[#158E91] transition-colors"
              >
                <span>Ver todas as publicações</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PAINEL DE MOEDAS E ÍNDICES DE MERCADO */}
      <MarketIndicatorsBar />

      {/* 3. ÚLTIMAS PUBLICAÇÕES + AGENDA DE EVENTOS */}
      <section aria-label="Últimas publicações e agenda" className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Feed + Filtros */}
          <div className="lg:col-span-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
              <div>
                <h2
                  className="text-2xl sm:text-3xl font-semibold text-[#083D47]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  Últimas Publicações
                </h2>
                <p className="text-sm text-[#475569] mt-1">
                  Artigos autorais e curadoria semanal dos principais movimentos do setor.
                </p>
              </div>
              {/* Segmented Type Filter */}
              <div
                role="tablist"
                aria-label="Filtrar por tipo de publicação"
                className="inline-flex items-center p-1 bg-[#F4F8F9] border border-[#E2E8F0] rounded-lg self-start sm:self-auto shrink-0"
              >
                {(
                  [
                    { id: 'todos', label: 'Todos' },
                    { id: 'artigo', label: 'Artigos' },
                    { id: 'clipping', label: 'Clipping' },
                  ] as const
                ).map((tab) => {
                  const active = selectedType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedType(tab.id)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-[#083D47] shadow-xs'
                          : 'text-[#475569] hover:text-[#083D47]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Busca + Filtro por Tema */}
            <div className="mt-5 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <label htmlFor="home-feed-search" className="sr-only">
                  Buscar publicações por título ou palavra-chave
                </label>
                <input
                  id="home-feed-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por título ou palavra-chave..."
                  className="w-full h-11 pl-10 pr-4 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1EB5B8] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pb-1">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('todas')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selectedCategory === 'todas'
                      ? 'bg-[#083D47] text-white'
                      : 'bg-[#F4F8F9] text-[#475569] hover:text-[#083D47]'
                  }`}
                >
                  Todos os temas
                </button>
                {POST_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selectedCategory === category
                        ? 'bg-[#083D47] text-white'
                        : 'bg-[#F4F8F9] text-[#475569] hover:text-[#083D47]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid Editorial */}
            {filteredFeed.length === 0 ? (
              <div className="mt-6 bg-[#F4F8F9] border border-[#E2E8F0] rounded-lg px-6 py-12 text-center">
                <p className="text-sm text-[#475569]">
                  Nenhuma publicação encontrada com os filtros selecionados.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedType('todos');
                    setSelectedCategory('todas');
                    setSearchQuery('');
                  }}
                  className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-[#083D47] rounded-md hover:bg-[#062B33] cursor-pointer"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {filteredFeed.map((post) => (
                  <ArticleCard key={post.id} post={post} onNavigate={onNavigate} />
                ))}
              </div>
            )}

            <div className="mt-8 flex items-center justify-between gap-4 pt-5 border-t border-[#E2E8F0]">
              <span className="text-xs text-[#475569] tabular-nums">
                Exibindo {filteredFeed.length} de {totalMatches} publicações
              </span>
              <a
                href={buildArticlesHref({
                  tipo: selectedType,
                  categoria: selectedCategory,
                  q: searchQuery,
                })}
                onClick={(e) =>
                  handleLink(
                    buildArticlesHref({
                      tipo: selectedType,
                      categoria: selectedCategory,
                      q: searchQuery,
                    }),
                    e
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#083D47] text-[#083D47] hover:bg-[#083D47] hover:text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <span>Ver catálogo completo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Sidebar: Agenda de Eventos */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-[#F4F8F9] border border-[#E2E8F0] rounded-lg p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
                <div>
                  <h2
                    className="text-xl font-semibold text-[#083D47]"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    Agenda de Eventos
                  </h2>
                  <p className="text-xs text-[#475569] mt-0.5">
                    Próximos painéis e encontros do setor
                  </p>
                </div>
                <Calendar className="w-5 h-5 text-[#158E91] shrink-0" />
              </div>

              <ul className="divide-y divide-[#E2E8F0] mt-2">
                {AGENDA_EVENTS.map((event) => (
                  <li key={event.id} className="py-4 first:pt-3 last:pb-1">
                    <div className="text-[11px] font-semibold text-[#158E91]">
                      {event.category}
                    </div>
                    <div className="text-sm font-semibold text-[#0F172A] leading-snug mt-0.5">
                      {event.title}
                    </div>
                    <div className="text-xs text-[#475569] mt-1 flex flex-wrap items-center gap-x-1.5">
                      <span className="tabular-nums font-medium">{event.dateLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{event.location}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-4 mt-4 border-t border-[#E2E8F0]">
                <a
                  href="/contato"
                  onClick={(e) => handleLink('/contato', e)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#083D47] hover:text-[#158E91] transition-colors"
                >
                  <span>Sugerir pauta ou evento</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Chamada lateral ClippInsiders */}
            <div className="bg-[#083D47] text-white rounded-lg p-6 hex-pattern-dark">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1EB5B8]">
                Newsletter Oficial
              </div>
              <h3
                className="text-xl font-semibold text-white mt-1.5 leading-snug"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                ClippInsiders
              </h3>
              <p className="text-sm text-white/80 leading-relaxed mt-2">
                Receba semanalmente no LinkedIn a seleção executiva dos principais fatos de
                pagamentos, regulação e inovação financeira.
              </p>
              <a
                href={SOCIAL_LINKS.newsletter}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#1EB5B8] hover:bg-[#2BB5B8] text-[#062B33] text-xs font-semibold transition-colors"
              >
                <span>Assinar no LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* 4. VÍDEOS / PAINÉIS ULTRATALKS */}
      <section
        aria-label="Painéis UltraTalks em vídeo"
        className="bg-[#083D47] text-white hex-pattern-dark py-16 lg:py-20"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-white/15">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1EB5B8]">
                Videocast &amp; Estúdio
              </p>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mt-1.5"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Painéis UltraTalks
              </h2>
              <p className="text-sm sm:text-[15px] text-white/75 mt-2 max-w-2xl">
                Conversas presenciais e lives executivas com lideranças do ecossistema de meios
                de pagamento, crédito, tecnologia e regulação no Brasil.
              </p>
            </div>
            <a
              href="/sobre"
              onClick={(e) => handleLink('/sobre', e)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1EB5B8] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Conheça nossa trajetória</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {ULTRATALKS_VIDEOS.map((video) => (
              <article
                key={video.id}
                className="group bg-[#062B33]/85 border border-white/15 rounded-xl overflow-hidden flex flex-col hover:border-[#1EB5B8]/60 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Abrir ${video.number}: ${video.title}`}
                  className="relative w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1EB5B8]"
                >
                  <EditorialImage
                    src={video.coverImage}
                    alt={`${video.number} — ${video.title}`}
                    kicker={video.number}
                    title={video.title}
                    aspectClassName="aspect-video"
                    tone="deep"
                    darkOverlay
                    contentClassName="pr-20"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 bottom-4 w-12 h-12 rounded-full bg-[#1EB5B8] text-[#062B33] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105"
                  >
                    <Play className="w-5 h-5 ml-0.5 fill-current" />
                  </span>
                </button>

                <div className="p-6 flex flex-col flex-1">
                  <div className="text-xs text-[#1EB5B8] font-semibold tracking-wide">
                    {video.number} · {video.duration}
                  </div>
                  <h3
                    className="text-xl sm:text-2xl font-semibold text-white mt-2 leading-snug"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {video.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed mt-2.5 flex-1">
                    {video.subtitle}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
                      Convidados
                    </div>
                    <ul className="space-y-1.5">
                      {video.guests.map((guest) => (
                        <li key={guest.name} className="text-xs text-white/85">
                          <span className="font-semibold text-white">{guest.name}</span>
                          <span className="text-white/60"> — {guest.role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#1EB5B8] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Ver detalhes do episódio</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COLUNISTAS */}
      <section aria-label="Colunistas UltraTalks" className="bg-[#F4F8F9] border-b border-[#E2E8F0] py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#158E91]">
                Especialistas
              </p>
              <h2
                className="text-2xl sm:text-3xl font-semibold text-[#083D47] mt-1"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Colunistas
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md">
              Selecione um colunista para filtrar suas análises e contribuições no acervo.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5">
            {COLUMNISTS.map((col) => (
              <a
                key={col.id}
                href={buildArticlesHref({ autor: col.name })}
                onClick={(e) => handleLink(buildArticlesHref({ autor: col.name }), e)}
                className="group bg-white border border-[#E2E8F0] hover:border-[#1EB5B8] rounded-lg p-5 flex flex-col items-center text-center transition-colors"
              >
                <Avatar
                  src={col.avatar}
                  name={col.name}
                  initials={col.initials}
                  isBrand={col.isBrand}
                  sizeClassName="w-16 h-16 sm:w-[72px] sm:h-[72px]"
                  textClassName="text-base"
                />
                <span className="text-sm font-semibold text-[#083D47] group-hover:text-[#158E91] mt-3 leading-snug transition-colors">
                  {col.name}
                </span>
                <span className="text-xs text-[#475569] mt-1 leading-snug line-clamp-2">
                  {col.role}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. APOIO */}
      <section aria-label="Apoiadores" className="bg-white py-12 lg:py-14 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#475569] text-center mb-8">
            Apoio
          </p>
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-8 sm:gap-12 md:gap-16 max-w-4xl mx-auto">
            {SPONSORS.map((sponsor) => (
              <SponsorLogo
                key={sponsor.id}
                src={sponsor.logo}
                name={sponsor.name}
                tagline={sponsor.tagline}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. BLOCO INSTITUCIONAL + CTA NEWSLETTER */}
      <section aria-label="Sobre a UltraTalks e newsletter" className="bg-white py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F4F8F9] hex-pattern-subtle border border-[#E2E8F0] rounded-xl p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#158E91]">
                Nossa Missão
              </p>
              <h2
                className="text-2xl sm:text-3xl font-semibold text-[#083D47] leading-snug"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Conectando profissionais influentes e conhecimento estratégico
              </h2>
              <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-3xl">
                A UltraTalks facilita o acesso a profissionais influentes no mercado de pagamentos
                e a conhecimento especializado: processos, riscos, tecnologia, legislação, negócios
                e tendências. Visa assim favorecer a evolução do ecossistema de meios de pagamento
                no Brasil.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
              <a
                href={SOCIAL_LINKS.newsletter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-[#083D47] hover:bg-[#062B33] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Assinar ClippInsiders</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="/sobre"
                onClick={(e) => handleLink('/sobre', e)}
                className="inline-flex items-center justify-center gap-1.5 h-11 px-6 rounded-md border border-[#CBD5E1] bg-white hover:border-[#083D47] text-[#083D47] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Conhecer a história</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { POST_CATEGORIES, ULTRATALKS_POSTS } from '../data/ultratalksPosts';
import { PostCategory, PostType } from '../types/editorial';
import { filterPosts, paginateItems } from '../utils/editorial';
import { buildArticlesHref } from '../utils/router';
import { ArticleCard } from '../components/ArticleCard';

interface ArticlesPageProps {
  params: Record<string, string>;
  onNavigate: (href: string, options?: { replace?: boolean }) => void;
}

const ITEMS_PER_PAGE = 12;

export function ArticlesPage({ params, onNavigate }: ArticlesPageProps) {
  const initialType =
    params.tipo === 'artigo' || params.tipo === 'clipping' ? params.tipo : 'todos';
  const initialCategory = POST_CATEGORIES.includes(params.categoria as PostCategory)
    ? (params.categoria as PostCategory)
    : 'todas';
  const initialAuthor = params.autor ?? '';
  const initialQuery = params.q ?? '';
  const initialPage = Number.parseInt(params.pagina ?? '1', 10) || 1;

  const [type, setType] = useState<'todos' | PostType>(initialType);
  const [category, setCategory] = useState<'todas' | PostCategory>(initialCategory);
  const [author, setAuthor] = useState(initialAuthor);
  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(initialPage);

  // Sync when URL params change (e.g., clicking a columnist or quick search)
  useEffect(() => {
    setType(params.tipo === 'artigo' || params.tipo === 'clipping' ? params.tipo : 'todos');
    setCategory(
      POST_CATEGORIES.includes(params.categoria as PostCategory)
        ? (params.categoria as PostCategory)
        : 'todas'
    );
    setAuthor(params.autor ?? '');
    setQuery(params.q ?? '');
    setPage(Number.parseInt(params.pagina ?? '1', 10) || 1);
  }, [params.tipo, params.categoria, params.autor, params.q, params.pagina]);

  const updateUrl = (next: {
    tipo?: 'todos' | PostType;
    categoria?: 'todas' | PostCategory;
    autor?: string;
    q?: string;
    pagina?: number;
  }) => {
    const merged = {
      tipo: next.tipo ?? type,
      categoria: next.categoria ?? category,
      autor: next.autor !== undefined ? next.autor : author,
      q: next.q !== undefined ? next.q : query,
      pagina: next.pagina ?? 1,
    };
    onNavigate(buildArticlesHref(merged), { replace: true });
  };

  const filteredPosts = useMemo(
    () => filterPosts(ULTRATALKS_POSTS, { type, category, author, query }),
    [type, category, author, query]
  );

  const pagination = useMemo(
    () => paginateItems(filteredPosts, page, ITEMS_PER_PAGE),
    [filteredPosts, page]
  );

  const clearAll = () => {
    setType('todos');
    setCategory('todas');
    setAuthor('');
    setQuery('');
    setPage(1);
    onNavigate('/artigos', { replace: true });
  };

  const hasFilters = type !== 'todos' || category !== 'todas' || Boolean(author) || Boolean(query.trim());

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="bg-[#F4F8F9] border-b border-[#E2E8F0] py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#158E91]">
            Acervo Editorial
          </p>
          <h1
            className="text-3xl sm:text-4xl font-semibold text-[#083D47] mt-1.5"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Artigos &amp; Clippings
          </h1>
          <p className="text-sm sm:text-[15px] text-[#475569] mt-2 max-w-2xl leading-relaxed">
            Análises autorais e curadoria semanal dos principais movimentos em meios de pagamento,
            fintechs, regulação, cartões, Pix e mercado financeiro.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        {/* Controls Bar */}
        <div className="space-y-4 pb-6 border-b border-[#E2E8F0]">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="archive-search" className="sr-only">
                Buscar no acervo por título, palavra-chave ou autor
              </label>
              <input
                id="archive-search"
                type="search"
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  setPage(1);
                  updateUrl({ q: val, pagina: 1 });
                }}
                placeholder="Buscar por título, tema, palavra-chave ou autor..."
                className="w-full h-11 pl-10 pr-4 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1EB5B8] focus:outline-none"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filtrar por tipo"
              className="inline-flex items-center p-1 bg-[#F4F8F9] border border-[#E2E8F0] rounded-lg self-start md:self-auto shrink-0"
            >
              {(
                [
                  { id: 'todos', label: 'Todos' },
                  { id: 'artigo', label: 'Artigos' },
                  { id: 'clipping', label: 'Clipping' },
                ] as const
              ).map((tab) => {
                const active = type === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setType(tab.id);
                      setPage(1);
                      updateUrl({ tipo: tab.id, pagina: 1 });
                    }}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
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

          <div className="flex flex-wrap items-center gap-1.5 pb-1">
            <button
              type="button"
              onClick={() => {
                setCategory('todas');
                setPage(1);
                updateUrl({ categoria: 'todas', pagina: 1 });
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === 'todas'
                  ? 'bg-[#083D47] text-white'
                  : 'bg-[#F4F8F9] text-[#475569] hover:text-[#083D47]'
              }`}
            >
              Todos os temas
            </button>
            {POST_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                  updateUrl({ categoria: cat, pagina: 1 });
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#083D47] text-white'
                    : 'bg-[#F4F8F9] text-[#475569] hover:text-[#083D47]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results summary & active author filter */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#475569]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="tabular-nums">
                {pagination.totalItems}{' '}
                {pagination.totalItems === 1 ? 'publicação encontrada' : 'publicações encontradas'}
                {pagination.totalItems > 0 &&
                  ` · exibindo ${pagination.startIndex + 1}–${pagination.endIndex}`}
              </span>
              {author && (
                <button
                  type="button"
                  onClick={() => {
                    setAuthor('');
                    setPage(1);
                    updateUrl({ autor: '', pagina: 1 });
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E6F7F7] text-[#083D47] font-medium hover:bg-[#D1F0F0] cursor-pointer"
                >
                  <span>Autor: {author}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="font-semibold text-[#083D47] hover:text-[#158E91] cursor-pointer"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {pagination.items.length === 0 ? (
          <div className="my-12 bg-[#F4F8F9] border border-[#E2E8F0] rounded-lg px-6 py-16 text-center">
            <h2
              className="text-xl font-semibold text-[#083D47]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Nenhum conteúdo encontrado
            </h2>
            <p className="text-sm text-[#475569] mt-2">
              {author
                ? `Ainda não há publicações indexadas neste recorte inicial para ${author}.`
                : 'Tente remover algum filtro ou buscar por outro termo.'}
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-5 px-5 py-2.5 rounded-md bg-[#083D47] text-white text-xs font-semibold hover:bg-[#062B33] cursor-pointer"
            >
              Ver todo o acervo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {pagination.items.map((post) => (
              <ArticleCard key={post.id} post={post} onNavigate={onNavigate} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <nav
            aria-label="Paginação de artigos"
            className="mt-12 pt-6 border-t border-[#E2E8F0] flex items-center justify-between gap-4"
          >
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() => {
                const next = pagination.page - 1;
                setPage(next);
                updateUrl({ pagina: next });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#E2E8F0] text-xs font-semibold text-[#083D47] hover:border-[#083D47] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  aria-current={num === pagination.page ? 'page' : undefined}
                  onClick={() => {
                    setPage(num);
                    updateUrl({ pagina: num });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-9 h-9 rounded-md text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    num === pagination.page
                      ? 'bg-[#083D47] text-white'
                      : 'text-[#475569] hover:bg-[#F4F8F9] hover:text-[#083D47]'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => {
                const next = pagination.page + 1;
                setPage(next);
                updateUrl({ pagina: next });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#E2E8F0] text-xs font-semibold text-[#083D47] hover:border-[#083D47] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Próxima</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </nav>
        )}
      </section>
    </div>
  );
}

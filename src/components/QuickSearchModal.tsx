import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ULTRATALKS_POSTS } from '../data/ultratalksPosts';
import { filterPosts, formatDateShort, getPostTypeLabel } from '../utils/editorial';
import { buildArticlesHref } from '../utils/router';

interface QuickSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export function QuickSearchModal({ open, onClose, onNavigate }: QuickSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    return filterPosts(ULTRATALKS_POSTS, { query }).slice(0, 6);
  }, [query]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onClose();
    onNavigate(buildArticlesHref({ q: query }));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Busca rápida no acervo UltraTalks"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
    >
      <div
        className="absolute inset-0 bg-[#062B33]/65 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-xl border border-[#E2E8F0] shadow-xl overflow-hidden">
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-4 sm:px-5 h-16 border-b border-[#E2E8F0]">
          <Search className="w-5 h-5 text-[#1EB5B8] shrink-0" />
          <label htmlFor="quick-search-input" className="sr-only">
            Buscar por título, tema ou autor
          </label>
          <input
            ref={inputRef}
            id="quick-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar artigos, clippings, temas (ex.: Pix, Cartões, CSLL)..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar busca"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#475569] hover:text-[#083D47] hover:bg-[#F4F8F9] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#E2E8F0]">
          {results.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-[#475569]">
              Nenhuma publicação encontrada para <strong className="text-[#0F172A]">“{query}”</strong>.
            </div>
          ) : (
            results.map((post) => (
              <a
                key={post.id}
                href={`/artigos/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  onNavigate(`/artigos/${post.slug}`);
                }}
                className="block px-5 py-3.5 hover:bg-[#F4F8F9] transition-colors"
              >
                <div className="text-[11px] font-medium text-[#475569] flex items-center gap-1.5">
                  <span className="text-[#158E91]">{getPostTypeLabel(post.type)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{formatDateShort(post.date)}</span>
                </div>
                <div
                  className="text-sm sm:text-[15px] font-semibold text-[#083D47] mt-0.5 leading-snug"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {post.title}
                </div>
              </a>
            ))
          )}
        </div>

        <div className="px-5 py-3 bg-[#F4F8F9] border-t border-[#E2E8F0] flex items-center justify-between gap-3">
          <span className="text-xs text-[#475569]">
            {query.trim()
              ? `Exibindo até 6 resultados para “${query.trim()}”`
              : 'Publicações recentes do acervo'}
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate(buildArticlesHref({ q: query }));
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#083D47] hover:text-[#158E91] cursor-pointer whitespace-nowrap"
          >
            <span>Ver todos os resultados</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

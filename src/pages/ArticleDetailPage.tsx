import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check, Share2 } from 'lucide-react';
import { COLUMNISTS } from '../data/people';
import { ULTRATALKS_POSTS } from '../data/ultratalksPosts';
import {
  calculateReadingProgress,
  formatDateLong,
  getPostTypeLabel,
  getRelatedPosts,
} from '../utils/editorial';
import { buildArticlesHref } from '../utils/router';
import { ArticleCard } from '../components/ArticleCard';
import { Avatar, EditorialImage } from '../components/Media';

interface ArticleDetailPageProps {
  slug?: string;
  onNavigate: (href: string) => void;
}

export function ArticleDetailPage({ slug, onNavigate }: ArticleDetailPageProps) {
  const articleRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const post = useMemo(
    () => ULTRATALKS_POSTS.find((item) => item.slug === slug),
    [slug]
  );

  const authorProfile = useMemo(
    () => COLUMNISTS.find((c) => c.name === post?.author),
    [post?.author]
  );

  const related = useMemo(
    () => (post ? getRelatedPosts(ULTRATALKS_POSTS, post, 3) : []),
    [post]
  );

  useEffect(() => {
    if (post) {
      document.title = `${post.title} — UltraTalks`;
    } else {
      document.title = 'Publicação não encontrada — UltraTalks';
    }
  }, [post]);

  useEffect(() => {
    const onScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const articleTop = rect.top + window.scrollY;
      setProgress(
        calculateReadingProgress(
          window.scrollY,
          articleTop,
          el.offsetHeight,
          window.innerHeight
        )
      );
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share && post) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: shareUrl,
        });
        return;
      } catch {
        // user canceled or unsupported, fall through to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  if (!post) {
    return (
      <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-20 text-center">
        <h1
          className="text-3xl font-semibold text-[#083D47]"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Publicação não encontrada
        </h1>
        <p className="text-sm text-[#475569] mt-3">
          O artigo ou clipping solicitado não está disponível neste endereço.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/artigos')}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#083D47] text-white text-xs font-semibold hover:bg-[#062B33] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para Artigos &amp; Clippings</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Barra de progresso de leitura */}
      <div
        role="progressbar"
        aria-label="Progresso de leitura"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="fixed top-16 left-0 right-0 h-[3px] bg-transparent z-30 pointer-events-none"
      >
        <div
          className="h-full bg-[#1EB5B8] transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article ref={articleRef} className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        {/* Breadcrumb */}
        <nav aria-label="Caminho de navegação" className="text-xs text-[#475569] mb-6 flex flex-wrap items-center gap-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#083D47]"
          >
            Início
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/artigos"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/artigos');
            }}
            className="hover:text-[#083D47]"
          >
            Artigos &amp; Clippings
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={buildArticlesHref({ categoria: post.category })}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(buildArticlesHref({ categoria: post.category }));
            }}
            className="text-[#083D47] font-medium hover:text-[#158E91]"
          >
            {post.category}
          </a>
        </nav>

        {/* Cabeçalho do Artigo */}
        <header className="max-w-[820px] mx-auto">
          <div className="text-xs font-medium text-[#475569] flex flex-wrap items-center gap-x-2 gap-y-1 mb-3">
            <span className="font-semibold text-[#158E91] uppercase tracking-[0.08em]">
              {getPostTypeLabel(post.type)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatDateLong(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{post.readingTimeMin} min de leitura</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#083D47] leading-[1.18]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-[#475569] leading-relaxed mt-4">
            {post.excerpt}
          </p>

          <div className="mt-7 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Avatar
                src={authorProfile?.avatar}
                name={post.author}
                initials={
                  authorProfile?.initials ??
                  post.author
                    .split(' ')
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join('')
                }
                isBrand={authorProfile?.isBrand}
                sizeClassName="w-11 h-11"
                textClassName="text-xs"
              />
              <div>
                <div className="text-sm font-semibold text-[#083D47]">{post.author}</div>
                <div className="text-xs text-[#475569]">
                  {post.authorRole || 'UltraTalks'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleShare()}
              className="inline-flex items-center gap-2 h-9 px-3.5 rounded-md border border-[#E2E8F0] bg-white hover:border-[#1EB5B8] text-xs font-semibold text-[#083D47] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span>Link copiado</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Compartilhar</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Capa editorial */}
        <div className="max-w-[920px] mx-auto mt-8 rounded-xl overflow-hidden border border-[#E2E8F0]">
          <EditorialImage
            src={post.coverImage}
            alt={post.title}
            kicker={`${getPostTypeLabel(post.type)} · ${post.category}`}
            title={post.title}
            aspectClassName="aspect-[21/9]"
            tone={post.type === 'artigo' ? 'petrol' : 'deep'}
          />
        </div>

        {/* Corpo de leitura */}
        <div className="max-w-[68ch] mx-auto mt-10 space-y-6 text-[16px] sm:text-[17px] text-[#0F172A] leading-[1.78]">
          {post.content.map((paragraph, idx) => (
            <p
              key={idx}
              className={
                idx === 0 && post.type === 'artigo'
                  ? 'first-letter:text-5xl first-letter:font-bold first-letter:text-[#083D47] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.9] first-letter:[font-family:var(--font-serif)]'
                  : ''
              }
            >
              {paragraph}
            </p>
          ))}

          {post.sourceNote && (
            <div className="pt-6 mt-8 border-t border-[#E2E8F0] text-xs text-[#475569]">
              Fonte: {post.sourceNote}
            </div>
          )}

          <div className="pt-6 flex items-center justify-between gap-4 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => onNavigate('/artigos')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#083D47] hover:text-[#158E91] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar para o acervo</span>
            </button>
            <button
              type="button"
              onClick={() => void handleShare()}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#083D47] hover:text-[#158E91] cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{copied ? 'Link copiado' : 'Copiar link'}</span>
            </button>
          </div>
        </div>
      </article>

      {/* Veja também */}
      <section aria-label="Veja também" className="bg-[#F4F8F9] border-t border-[#E2E8F0] py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-2xl font-semibold text-[#083D47] mb-7"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Veja também
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <ArticleCard key={item.id} post={item} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { Post } from '../types/editorial';
import { formatDateShort, getPostTypeLabel } from '../utils/editorial';
import { EditorialImage } from './Media';

interface ArticleCardProps {
  post: Post;
  onNavigate: (href: string) => void;
  variant?: 'default' | 'compact';
}

export function ArticleCard({ post, onNavigate, variant = 'default' }: ArticleCardProps) {
  const href = `/artigos/${post.slug}`;
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(href);
  };

  if (variant === 'compact') {
    return (
      <article className="group py-4 first:pt-0 last:pb-0">
        <a href={href} onClick={handleClick} className="block focus-visible:outline-2">
          <div className="text-xs text-[#475569] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <span className="font-semibold text-[#158E91]">{getPostTypeLabel(post.type)}</span>
            <span aria-hidden="true">·</span>
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatDateShort(post.date)}</span>
          </div>
          <h3
            className="text-[17px] font-semibold text-[#0F172A] group-hover:text-[#083D47] leading-snug mt-1.5 transition-colors"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {post.title}
          </h3>
          <p className="text-xs text-[#475569] mt-1.5 line-clamp-2 leading-relaxed">
            {post.excerpt}
          </p>
        </a>
      </article>
    );
  }

  return (
    <article className="group bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col h-full transition-colors hover:border-[#1EB5B8]/70">
      <a href={href} onClick={handleClick} className="flex flex-col h-full">
        <EditorialImage
          src={post.coverImage}
          alt={post.title}
          kicker={`${getPostTypeLabel(post.type)} · ${post.category}`}
          aspectClassName="aspect-[3/2]"
          tone={post.type === 'artigo' ? 'petrol' : 'teal-slate'}
          compact
        />
        <div className="p-5 flex flex-col flex-1">
          <div className="text-xs text-[#475569] flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mb-2">
            <span className="font-semibold text-[#158E91]">{getPostTypeLabel(post.type)}</span>
            <span aria-hidden="true">·</span>
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatDateShort(post.date)}</span>
          </div>
          <h3
            className="text-lg font-semibold text-[#0F172A] group-hover:text-[#083D47] leading-snug transition-colors"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {post.title}
          </h3>
          <p className="text-sm text-[#475569] leading-relaxed mt-2.5 line-clamp-3 flex-1">
            {post.excerpt}
          </p>
          <div className="pt-4 mt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-xs text-[#475569]">
            <span className="font-medium text-[#083D47] truncate">{post.author}</span>
            <span className="tabular-nums shrink-0">{post.readingTimeMin} min</span>
          </div>
        </div>
      </a>
    </article>
  );
}

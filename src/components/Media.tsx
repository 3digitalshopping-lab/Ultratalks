import { useState } from 'react';
import { getImageUrl } from '../config/media';
import { PostCategory } from '../types/editorial';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Logo oficial da UltraTalks.
 * Tenta carregar `/images/logo.svg` (fundos claros) ou `/images/logo-white.svg` (fundos escuros)
 * e utiliza fallback vetorial fiel caso o arquivo local ainda não tenha sido adicionado a `public/images/`.
 */
export function UltraTalksLogo({ variant = 'light', className = '' }: LogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = variant === 'dark' ? getImageUrl('logo-white.svg') : getImageUrl('logo.svg');
  const primaryText = variant === 'dark' ? '#FFFFFF' : '#083D47';

  if (imgFailed) {
    return (
      <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
        <svg
          width="30"
          height="32"
          viewBox="0 0 30 32"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M15 1.5L28 9V23L15 30.5L2 23V9L15 1.5Z"
            stroke="#1EB5B8"
            strokeWidth="2.2"
          />
          <path
            d="M10.5 11.5V17.5C10.5 19.985 12.515 22 15 22C17.485 22 19.5 19.985 19.5 17.5V11.5"
            stroke={primaryText}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
        <span
          className="text-[19px] font-bold tracking-[-0.02em] leading-none"
          style={{ fontFamily: 'var(--font-sans)', color: primaryText }}
        >
          Ultra<span className="text-[#1EB5B8]">Talks</span>
        </span>
      </span>
    );
  }

  return (
    <img
      src={src}
      alt="UltraTalks"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`h-8 md:h-9 w-auto object-contain block shrink-0 ${className}`}
    />
  );
}

interface EditorialImageProps {
  src?: string;
  alt: string;
  kicker?: string;
  title?: string;
  subtitle?: string;
  category?: PostCategory;
  aspectClassName?: string;
  className?: string;
  darkOverlay?: boolean;
  tone?: 'petrol' | 'deep' | 'teal-slate';
  compact?: boolean;
  contentClassName?: string;
  imgClassName?: string;
}

const TONE_MAP = {
  petrol: 'from-[#083D47] via-[#0A4D59] to-[#062B33]',
  deep: 'from-[#062B33] via-[#083D47] to-[#0D4C57]',
  'teal-slate': 'from-[#0B3C45] via-[#0E515C] to-[#062B33]',
};

export function EditorialImage({
  src,
  alt,
  kicker,
  title,
  subtitle,
  category,
  aspectClassName = 'aspect-[16/9]',
  className = '',
  darkOverlay = false,
  tone = 'petrol',
  compact = false,
  contentClassName = '',
  imgClassName = 'object-cover',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(!src);

  if (!failed && src) {
    return (
      <div className={`relative overflow-hidden bg-[#062B33] ${aspectClassName} ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full ${imgClassName} transition-transform duration-300 group-hover:scale-[1.03]`}
        />
        {darkOverlay && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#062B33]/90 via-[#062B33]/45 to-[#062B33]/25" />
        )}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-[#083D47] bg-gradient-to-br ${TONE_MAP[tone]} flex flex-col justify-end ${aspectClassName} ${className}`}
    >
      <div aria-hidden="true" className="absolute inset-0 hex-pattern-dark pointer-events-none" />
      <svg
        className="absolute -right-10 -top-10 w-56 h-56 text-[#1EB5B8]/20 pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M100 12L178 57V147L100 192L22 147V57L100 12Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M100 38L155 70V134L100 166L45 134V70L100 38Z"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.6"
        />
      </svg>

      {!compact && (kicker || category || title) && (
        <div className={`relative z-10 p-5 sm:p-6 ${contentClassName}`}>
          {(kicker || category) && (
            <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#2BB5B8] mb-2">
              {kicker || category}
            </div>
          )}
          {title && (
            <div
              className="text-white font-semibold leading-snug text-base sm:text-lg line-clamp-2 max-w-md"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {title}
            </div>
          )}
          {subtitle && (
            <div className="text-white/75 text-xs mt-1.5 line-clamp-1">{subtitle}</div>
          )}
        </div>
      )}

      {compact && (kicker || category) && (
        <div className={`relative z-10 p-4 ${contentClassName}`}>
          <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#2BB5B8]">
            {kicker || category}
          </div>
        </div>
      )}
    </div>
  );
}

interface AvatarProps {
  src?: string;
  name: string;
  initials: string;
  sizeClassName?: string;
  textClassName?: string;
  className?: string;
  isBrand?: boolean;
}

export function Avatar({
  src,
  name,
  initials,
  sizeClassName = 'w-16 h-16',
  textClassName = 'text-base',
  className = '',
  isBrand = false,
}: AvatarProps) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={name}
        className={`${sizeClassName} ${textClassName} rounded-full bg-[#083D47] text-white font-semibold flex items-center justify-center shrink-0 ring-2 ring-[#1EB5B8]/30 select-none ${className}`}
      >
        <span className="tracking-wide text-[#E6F7F7]">{initials}</span>
      </div>
    );
  }

  return (
    <div
      className={`${sizeClassName} rounded-full overflow-hidden shrink-0 ${
        isBrand ? 'bg-white' : 'bg-[#F4F8F9]'
      } ring-1 ring-[#E2E8F0] ${className}`}
    >
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={
          isBrand
            ? 'w-full h-full object-contain bg-white p-1'
            : 'w-full h-full object-cover object-top'
        }
      />
    </div>
  );
}

interface SponsorLogoProps {
  src: string;
  name: string;
  tagline?: string;
}

export function SponsorLogo({ src, name, tagline }: SponsorLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="h-14 flex flex-col items-center justify-center px-6 select-none">
        <span
          className="text-xl font-bold tracking-[0.06em] text-[#083D47]"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          {name === 'PAGOS' ? (
            <>
              PAG<span className="text-[#1EB5B8]">O</span>S
            </>
          ) : name === 'Speedpay' ? (
            <>
              Speed<span className="text-[#1EB5B8]">pay</span>
            </>
          ) : (
            <>
              Ultra <span className="font-medium text-[#1EB5B8]">Payments</span>
            </>
          )}
        </span>
        {tagline && (
          <span className="text-[11px] text-[#475569] tracking-wide mt-0.5">
            {tagline}
          </span>
        )}
      </div>
    );
  }

  const isUltraPayments = name === 'Ultra Payments' || src.includes('up_logo.png');

  return (
    <img
      src={src}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={
        isUltraPayments
          ? 'h-14 md:h-16 w-auto max-w-[240px] object-contain scale-125 opacity-90 hover:opacity-100 transition-opacity'
          : 'h-10 md:h-12 w-auto max-w-[200px] object-contain opacity-90 hover:opacity-100 transition-opacity'
      }
    />
  );
}

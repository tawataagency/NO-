import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Preserved NOÉ STYLE Logo (exact form, 1:1 aspect ratio, and original colors) */}
      <span
        className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 border ${
          compact ? 'w-9 h-9' : 'w-10 h-10 sm:w-11 sm:h-11'
        } ${isLightText ? 'border-white/15' : 'border-[var(--brand-border)]'}`}
      >
        <img
          src={BRAND.logoUrl}
          alt={`${BRAND.persianName} (${BRAND.latinName})`}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`font-latin-editorial text-[11px] font-semibold tracking-[0.2em] mt-1 ${
              isLightText ? 'text-[#DFCBB5]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}

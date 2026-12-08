import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 border border-white/15 bg-[#00577d] ${
          compact ? 'w-9 h-9' : 'w-10 h-10'
        }`}
      >
        <img
          src={BRAND.logoUrl}
          alt={`${BRAND.persianName} - ${BRAND.collectionName}`}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            className={`text-[10px] font-semibold mt-1 whitespace-nowrap ${
              isLightText ? 'text-[var(--brand-cream)]/90' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.collectionName} · <bdi dir="ltr">{BRAND.latinName}</bdi>
          </span>
        )}
      </span>
    </span>
  );
}

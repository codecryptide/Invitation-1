interface SaberTickerRibbonProps {
  items?: string[];
  variant?: 'gold' | 'saber';
}

const DEFAULT_ITEMS = [
  'BARA × SETIANI',
  'KABAR DARI LAUT • 2.5D MORPH',
  'TRUST VALUE ∞',
  'SABTU 17 JULI 2027 • PANTAI TARAKAN',
  'RANKING No. 01 FOREVER',
  'BLACK × GOLD × RED SABER',
];

/**
 * Signature TBHX kinetic graphic tape ribbon gliding across section borders.
 */
export function SaberTickerRibbon({
  items = DEFAULT_ITEMS,
  variant = 'gold',
}: SaberTickerRibbonProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`relative z-20 w-full overflow-hidden border-y select-none ${
        variant === 'saber'
          ? 'bg-[#1a0306] border-[#ff1a24]/60'
          : 'bg-[#09090d] border-[#d4af37]/35'
      }`}
    >
      <div className="saber-beam opacity-85" />
      <div className="tbhx-ribbon-track py-2.5 items-center">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-6 px-6 u-font-oswald text-xs sm:text-sm tracking-[0.28em] font-semibold whitespace-nowrap"
          >
            <span className={idx % 2 === 0 ? 'text-gold-metallic' : 'text-[#f6f1e6]/85'}>
              {label}
            </span>
            <span
              className="inline-block w-4 h-[2px] bg-[#ff1a24]"
              style={{
                transform: 'rotate(-45deg)',
                boxShadow: '0 0 8px rgba(255, 26, 36, 0.9)',
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}

import { ArrowUpRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  color?: 'gold' | 'saber' | 'ivory';
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
}

export function SectionHeader({
  title,
  subtitle,
  color = 'gold',
  actionLabel,
  onAction,
  actionHref,
}: SectionHeaderProps) {
  const titleClass =
    color === 'saber'
      ? 'text-[#ff1a24] drop-shadow-[0_0_24px_rgba(255,26,36,0.55)]'
      : color === 'ivory'
        ? 'text-[#f6f1e6]'
        : 'text-gold-metallic drop-shadow-[0_6px_22px_rgba(0,0,0,0.65)]';

  const btnClass =
    'saber-hover-btn group inline-flex items-center gap-2 border border-[#d4af37]/60 bg-[#0b0b0f]/90 hover:border-[#ff1a24] hover:bg-[#ff1a24] text-[#faebb2] hover:text-white px-5 py-2.5 u-font-oswald text-xs sm:text-sm tracking-[0.22em] font-semibold cursor-pointer';

  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-10 sm:mb-14">
      <div>
        {subtitle && (
          <div className="flex items-center gap-2.5 mb-2">
            <span className="inline-block w-6 h-[2px] bg-[#ff1a24] shadow-[0_0_10px_#ff1a24]" />
            <p className="u-font-oswald text-xs tracking-[0.3em] text-[#d4af37] font-semibold">
              {subtitle}
            </p>
          </div>
        )}
        <h2
          className={`u-font-oswald font-bold uppercase tracking-[0.05em] leading-[0.88] text-5xl sm:text-7xl md:text-[82px] ${titleClass}`}
        >
          {title}
        </h2>
        <div className="mt-3 w-28 sm:w-40 saber-beam-solid" />
      </div>

      {actionLabel &&
        (actionHref ? (
          <a href={actionHref} target="_blank" rel="noreferrer" className={btnClass}>
            <span>{actionLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ) : (
          <button type="button" onClick={onAction} className={btnClass}>
            <span>{actionLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        ))}
    </div>
  );
}

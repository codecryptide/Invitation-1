import { ArrowUpRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  color?: 'red' | 'black' | 'white';
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
}

export function SectionHeader({
  title,
  subtitle,
  color = 'red',
  actionLabel,
  onAction,
  actionHref,
}: SectionHeaderProps) {
  const titleColor =
    color === 'red'
      ? 'text-[#ff211e]'
      : color === 'white'
        ? 'text-white'
        : 'text-black';

  const borderStyle =
    color === 'white'
      ? 'border-white/40 text-white hover:bg-white hover:text-black'
      : 'border-black text-black hover:bg-[#ff211e] hover:border-[#ff211e] hover:text-white';

  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-10 sm:mb-14">
      <div>
        {subtitle && (
          <p className="u-font-oswald text-xs tracking-[0.3em] text-black/60 mb-1.5 font-semibold">
            {subtitle}
          </p>
        )}
        <h2
          className={`u-font-oswald font-bold uppercase tracking-[0.04em] leading-[0.88] text-5xl sm:text-7xl md:text-[82px] ${titleColor}`}
        >
          {title}
        </h2>
      </div>

      {actionLabel && (
        actionHref ? (
          <a
            href={actionHref}
            className={`group inline-flex items-center gap-2 border-2 px-5 py-2.5 u-font-oswald text-xs sm:text-sm tracking-[0.22em] font-semibold transition-all ${borderStyle}`}
          >
            <span>{actionLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ) : (
          <button
            type="button"
            onClick={onAction}
            className={`group inline-flex items-center gap-2 border-2 px-5 py-2.5 u-font-oswald text-xs sm:text-sm tracking-[0.22em] font-semibold transition-all cursor-pointer ${borderStyle}`}
          >
            <span>{actionLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        )
      )}
    </div>
  );
}

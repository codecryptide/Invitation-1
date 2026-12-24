import { ArrowUpRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  scriptEyebrow?: string;
  subtitle?: string;
  theme?: 'light' | 'night';
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
}

export function SectionHeader({
  title,
  scriptEyebrow,
  subtitle,
  theme = 'light',
  actionLabel,
  onAction,
  actionHref,
}: SectionHeaderProps) {
  const isNight = theme === 'night';

  const btnClass = isNight
    ? 'maritime-btn inline-flex items-center gap-2 rounded-full border border-[#f2d48f]/70 bg-[#faf5eb]/12 hover:bg-[#faf5eb] text-[#faf5eb] hover:text-[#231c47] px-5 py-2.5 u-font-body text-xs tracking-[0.14em] uppercase font-bold cursor-pointer'
    : 'maritime-btn inline-flex items-center gap-2 rounded-full border border-[#7b1831]/40 bg-[#faf5eb] hover:bg-[#7b1831] text-[#7b1831] hover:text-[#faf5eb] px-5 py-2.5 u-font-body text-xs tracking-[0.14em] uppercase font-bold cursor-pointer shadow-sm';

  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-10 sm:mb-14">
      <div>
        {scriptEyebrow && (
          <p
            className={`u-font-script text-3xl sm:text-4xl leading-none mb-1 ${
              isNight ? 'text-[#f2d48f]' : 'text-[#42b9b2]'
            }`}
          >
            {scriptEyebrow}
          </p>
        )}
        <h2
          className={`u-font-serif font-bold tracking-[0.04em] leading-[1.05] text-4xl sm:text-6xl ${
            isNight ? 'text-[#faf5eb]' : 'text-[#7b1831]'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-2 text-sm max-w-xl ${isNight ? 'text-[#faf5eb]/75' : 'text-[#5c4e52]'}`}>
            {subtitle}
          </p>
        )}
        <div
          className="mt-3 w-24 h-[2px]"
          style={{
            background: isNight
              ? 'linear-gradient(90deg, #f2d48f, transparent)'
              : 'linear-gradient(90deg, #7b1831, #42b9b2, transparent)',
          }}
        />
      </div>

      {actionLabel &&
        (actionHref ? (
          <a href={actionHref} target="_blank" rel="noreferrer" className={btnClass}>
            <span>{actionLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        ) : (
          <button type="button" onClick={onAction} className={btnClass}>
            <span>{actionLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        ))}
    </div>
  );
}

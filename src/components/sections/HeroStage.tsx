import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarPlus, Share2 } from 'lucide-react';
import { HeroTheme, HeroThemeId, Locale, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';

interface HeroStageProps {
  locale: Locale;
  activeThemeId: HeroThemeId;
  onSelectTheme: (id: HeroThemeId) => void;
  guestName: string | null;
  onShare: () => void;
}

/**
 * 2.5D Prewedding PNG Portrait Studio styled in the 4 Worlds of the Reference Video:
 * 01 Senja Pinisi | 02 Layar Putih | 03 Peta Bahari | 04 Dermaga Bintang
 * Supports dropping transparent prewedding .png cutouts seamlessly!
 */
export function HeroStage({
  locale,
  activeThemeId,
  onSelectTheme,
  guestName,
  onShare,
}: HeroStageProps) {
  const stage25dRef = useRef<HTMLDivElement>(null);
  const couplePlaneRef = useRef<HTMLDivElement>(null);

  const theme: HeroTheme =
    WEDDING_DATA.heroThemes.find((t) => t.id === activeThemeId) || WEDDING_DATA.heroThemes[0];
  const isNight = theme.surfaceMode === 'starlit';

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!mq.matches || reduced) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      if (stage25dRef.current) {
        stage25dRef.current.style.transform = `rotateY(${(cur.x * 3.2).toFixed(2)}deg) rotateX(${(-cur.y * 2.4).toFixed(2)}deg)`;
      }
      if (couplePlaneRef.current) {
        couplePlaneRef.current.style.transform = `translate3d(${(cur.x * 16).toFixed(1)}px, ${(cur.y * 8).toFixed(1)}px, 36px)`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    'Pernikahan Bara & Setiani'
  )}&dates=20270717T000000Z/20270717T070000Z&location=${encodeURIComponent(
    'Pantai Tarakan, Kalimantan Utara'
  )}`;

  const bgGradient =
    theme.surfaceMode === 'sunset'
      ? 'linear-gradient(180deg, #d8c4dc 0%, #f1cec5 42%, #fae6d4 75%, #8de0cc 100%)'
      : theme.surfaceMode === 'sail'
        ? 'linear-gradient(155deg, #fbf6ea 0%, #f2e6cf 65%, #86d6cd 100%)'
        : theme.surfaceMode === 'parchment'
          ? 'radial-gradient(circle at 50% 45%, #faf2e2 0%, #efe1c6 65%, #dec8a3 100%)'
          : 'linear-gradient(180deg, #211a44 0%, #3a2d6e 50%, #1d4a58 100%)';

  return (
    <section
      id="fv"
      style={{ background: bgGradient, color: theme.textColor }}
      className="stage-25d relative w-full min-h-[96svh] overflow-hidden transition-all duration-500 flex flex-col justify-between"
    >
      <div className="tenun-border-strip relative z-30 w-full" />

      {/* 2.5D Layered Watercolor Backdrop + Transparent Couple PNG */}
      <div ref={stage25dRef} className="plane-25d pointer-events-none absolute inset-0 overflow-hidden">
        {/* Decorative Maritime Watermark Frame */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-45"
        >
          {theme.surfaceMode === 'sunset' && (
            <>
              <ellipse cx="280" cy="180" rx="120" ry="34" fill="#ffffff" opacity="0.65" />
              <ellipse cx="1120" cy="210" rx="135" ry="36" fill="#ffffff" opacity="0.55" />
              <path
                d="M0 720 Q180 650 380 715 T780 690 T1180 725 T1440 690 L1440 900 L0 900 Z"
                fill="#5cc6bc"
                opacity="0.7"
              />
              <path
                d="M0 780 Q220 715 440 775 T900 755 T1440 775 L1440 900 L0 900 Z"
                fill="#c7bce8"
                opacity="0.65"
              />
            </>
          )}
          {theme.surfaceMode === 'sail' && (
            <>
              <path d="M180 0 Q600 420 1280 0" fill="none" stroke="#c99c4d" strokeWidth="2.5" opacity="0.5" />
              <path d="M120 320 Q720 680 1440 360" fill="none" stroke="#c99c4d" strokeWidth="2" opacity="0.45" />
            </>
          )}
          {theme.surfaceMode === 'parchment' && (
            <g transform="translate(1150, 680)" opacity="0.45">
              <circle cx="0" cy="0" r="140" fill="none" stroke="#8f7356" strokeWidth="2" />
              <polygon points="0,-130 22,-22 130,0 22,22 0,130 -22,22 -130,0 -22,-22" fill="#c99c4d" />
            </g>
          )}
          {theme.surfaceMode === 'starlit' && (
            <g fill="#fffaf0">
              <circle cx="180" cy="140" r="3" />
              <circle cx="420" cy="95" r="2.2" />
              <circle cx="880" cy="130" r="2.8" />
              <circle cx="1220" cy="160" r="3" />
              <circle cx="1060" cy="240" r="2" />
              <circle cx="310" cy="260" r="2" />
            </g>
          )}
        </svg>

        {/* Centerpiece Transparent PNG Prewedding Cutout (unobstructed below header card on mobile!) */}
        <div
          ref={couplePlaneRef}
          className="absolute inset-x-0 bottom-36 sm:bottom-16 top-48 sm:top-20 flex items-end justify-center z-10"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={theme.couplePng}
              src={assetUrl(theme.couplePng)}
              alt={`Potret Prewedding Bara & Setiani — ${theme.label[locale]}`}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 1.02 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-[44svh] sm:h-[68svh] md:h-[74svh] w-auto max-w-[90vw] object-contain object-bottom drop-shadow-[0_20px_32px_rgba(44,36,40,0.3)] select-none"
              draggable={false}
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Top Editorial Header */}
      <div className="relative z-20 pt-16 sm:pt-14 px-5 sm:px-12 max-w-6xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div
          className={`rounded-2xl px-5 py-3.5 backdrop-blur-md border shadow-sm ${
            isNight
              ? 'bg-[#211a44]/68 border-[#f2d48f]/40 text-[#faf5eb]'
              : 'bg-[#faf5eb]/82 border-[#c99c4d]/50 text-[#2c2428]'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="rounded-full bg-[#7b1831] text-[#faf5eb] px-3 py-0.5 u-font-body text-[10px] tracking-[0.16em] uppercase font-bold">
              {theme.code} • {theme.label[locale]}
            </span>
            {guestName && (
              <span className="rounded-full bg-[#42b9b2]/20 text-[#2a7f7c] px-3 py-0.5 text-[11px] font-semibold">
                {guestName}
              </span>
            )}
          </div>
          <h2
            className={`u-font-script text-4xl sm:text-6xl leading-none ${
              isNight ? 'text-[#f2d48f]' : 'text-[#7b1831]'
            }`}
          >
            Bara &amp; Setiani
          </h2>
          <p className={`mt-1 u-font-serif italic text-sm sm:text-base ${isNight ? 'text-[#faf5eb]/85' : 'text-[#5c4e52]'}`}>
            {theme.subtitle[locale]}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={calendarUrl}
            target="_blank"
            rel="noreferrer"
            className="maritime-btn inline-flex items-center gap-2 rounded-full bg-[#7b1831] text-[#faf5eb] px-4 py-2.5 text-xs font-bold shadow-md"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>Save the Date</span>
          </a>
          <button
            type="button"
            onClick={onShare}
            aria-label="Bagikan Undangan"
            className="w-10 h-10 rounded-full bg-[#faf5eb]/90 border border-[#c99c4d] text-[#7b1831] hover:bg-[#42b9b2] hover:text-white hover:border-[#42b9b2] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom 4-Suasana PNG Visual Selector Bar */}
      <div className="relative z-20 px-4 sm:px-8 pb-6 pt-3 flex flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-2.5 bg-[#faf5eb]/92 backdrop-blur-md border border-[#c99c4d]/60 rounded-2xl p-2 shadow-lg">
          {WEDDING_DATA.heroThemes.map((item, idx) => {
            const selected = item.id === activeThemeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTheme(item.id)}
                aria-pressed={selected}
                className={`group flex items-center gap-2.5 rounded-xl pr-3 pl-1.5 py-1.5 border transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#7b1831] border-[#7b1831] text-[#faf5eb] shadow-md'
                    : 'bg-white/80 border-[#e2d3b8] text-[#5c4e52] hover:border-[#42b9b2]'
                }`}
              >
                <span
                  className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-[#c99c4d]/40"
                  style={{ backgroundColor: item.bgColor }}
                >
                  <img
                    src={assetUrl(item.couplePng)}
                    alt={item.label[locale]}
                    className="w-full h-full object-cover object-top"
                  />
                </span>
                <span className="text-left">
                  <span className={`block text-[10px] font-bold tracking-wider uppercase ${selected ? 'text-[#f2d48f]' : 'text-[#42b9b2]'}`}>
                    0{idx + 1}
                  </span>
                  <span className="block u-font-serif font-bold text-sm leading-tight">
                    {item.label[locale]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <p className={`u-font-serif italic text-sm ${isNight ? 'text-[#faf5eb]/85' : 'text-[#5c4e52]'}`}>
          {WEDDING_DATA.couple.displayDayCity[locale]}
        </p>
      </div>
    </section>
  );
}

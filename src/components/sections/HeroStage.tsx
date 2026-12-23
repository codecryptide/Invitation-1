import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarPlus, Share2, ChevronDown } from 'lucide-react';
import { HeroTheme, HeroThemeId, Locale, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

interface HeroStageProps {
  locale: Locale;
  activeThemeId: HeroThemeId;
  onSelectTheme: (id: HeroThemeId) => void;
  guestName: string | null;
  onShare: () => void;
}

export function HeroStage({
  locale,
  activeThemeId,
  onSelectTheme,
  guestName,
  onShare,
}: HeroStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const coupleLayerRef = useRef<HTMLDivElement>(null);
  const wordLayerRef = useRef<HTMLDivElement>(null);
  const shardsLayerRef = useRef<HTMLDivElement>(null);
  const [glitching, setGlitching] = useState(false);

  const theme: HeroTheme =
    WEDDING_DATA.heroThemes.find((t) => t.id === activeThemeId) || WEDDING_DATA.heroThemes[0];

  // Periodic logo glitch loop matching tbhx.net's top.js glitch()
  useEffect(() => {
    const interval = window.setInterval(() => {
      setGlitching(true);
      window.setTimeout(() => setGlitching(false), 360);
    }, 4600);
    return () => window.clearInterval(interval);
  }, []);

  // Multi-speed scroll parallax matching tbhx.net Rellax speeds (-1 to +1)
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (coupleLayerRef.current) {
        gsap.to(coupleLayerRef.current, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (wordLayerRef.current) {
        gsap.to(wordLayerRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (shardsLayerRef.current) {
        gsap.to(shardsLayerRef.current, {
          yPercent: -15,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [activeThemeId]);

  const isLightTheme = theme.surfaceMode === 'white' || theme.surfaceMode === 'pop';

  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    'The Wedding of Bara & Setiani'
  )}&dates=20271018T010000Z/20271018T080000Z&location=${encodeURIComponent(
    'The Glass Pavilion, Senopati, Jakarta Selatan'
  )}&details=${encodeURIComponent('Wedding Celebration of Bara Pratama & Setiani Kusuma')}`;

  return (
    <section
      id="fv"
      ref={sectionRef}
      style={{ backgroundColor: theme.bgColor, color: theme.textColor }}
      className="relative w-full min-h-[100svh] overflow-hidden transition-colors duration-500 flex flex-col justify-between"
    >
      {/* ============================================================
          LAYER 1: THEME-SPECIFIC ARCHITECTURAL GRAPHIC BACKDROP
         ============================================================ */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {theme.surfaceMode === 'red' && (
          <>
            {/* Diagonal bold black speed slashes (vis1 vibe) */}
            <div
              className="absolute -left-24 top-0 bottom-0 w-[34vw] bg-black/90"
              style={{ transform: 'skewX(-18deg)' }}
            />
            <div
              className="absolute right-[14%] top-[-10%] h-[120%] w-[7vw] bg-black/25"
              style={{ transform: 'skewX(-18deg)' }}
            />
            <div className="absolute inset-0 tbhx-halftone opacity-45" />
          </>
        )}

        {theme.surfaceMode === 'white' && (
          <>
            {/* Monumental diagonal X positioned cleanly behind couple center (never obscuring top-left headline) */}
            <svg
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
            >
              <polygon points="440,0 620,0 1320,900 1140,900" fill="#111114" opacity="0.92" />
              <polygon points="1040,0 1200,0 440,900 280,900" fill="#ff211e" opacity="0.92" />
            </svg>
            <div className="absolute inset-0 tbhx-halftone-dark opacity-50" />
          </>
        )}

        {theme.surfaceMode === 'crimson' && (
          <>
            {/* Deep aristocratic crimson vignette + gold framing hairlines (vis3 vibe) */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 42%, rgba(255,33,30,0.28) 0%, rgba(156,37,17,0.75) 52%, rgba(10,4,4,0.94) 100%)',
              }}
            />
            <div className="absolute inset-6 sm:inset-10 border border-[#fdd35c]/30" />
            <div className="absolute inset-0 tbhx-halftone opacity-25" />
          </>
        )}

        {theme.surfaceMode === 'pop' && (
          <>
            {/* Pop-art colorful diagonal editorial shards (vis4 vibe) */}
            <svg
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
            >
              <polygon points="0,0 380,0 180,390 0,260" fill="#ff211e" />
              <polygon points="1440,0 1080,0 1280,360 1440,220" fill="#fcc800" />
              <polygon points="0,900 320,900 160,600 0,680" fill="#008db7" />
              <polygon points="1440,900 1040,900 1240,560 1440,660" fill="#000000" />
              <polygon points="560,110 890,60 790,340 500,260" fill="#eb6ea0" opacity="0.72" />
              <polygon points="880,460 1120,380 1010,690 810,610" fill="#00fa9a" opacity="0.62" />
            </svg>
            <div className="absolute inset-0 tbhx-halftone-dark opacity-50" />
          </>
        )}
      </div>

      {/* ============================================================
          LAYER 2: MONUMENTAL DEPTH WORD BEHIND THE TRANSPARENT PNG COUPLE
         ============================================================ */}
      <div
        ref={wordLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={theme.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.45 }}
            className="u-font-oswald font-bold tracking-[0.06em] whitespace-nowrap leading-none"
            style={{
              fontSize: 'clamp(7.5rem, 23vw, 24rem)',
              color:
                theme.surfaceMode === 'white'
                  ? 'rgba(255,255,255,0.22)'
                  : theme.surfaceMode === 'pop'
                    ? 'rgba(0,0,0,0.08)'
                    : 'rgba(255,255,255,0.12)',
              WebkitTextStroke:
                theme.surfaceMode === 'red' || theme.surfaceMode === 'crimson'
                  ? '2px rgba(255,255,255,0.26)'
                  : '2px rgba(0,0,0,0.16)',
            }}
          >
            {theme.bigWordBehind}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* ============================================================
          LAYER 3: TRANSPARENT PREWEDDING PNG CUTOUT (CENTERPIECE PARALLAX)
         ============================================================ */}
      <div
        ref={coupleLayerRef}
        className="pointer-events-none absolute inset-x-0 bottom-28 md:bottom-0 top-28 sm:top-12 flex items-end justify-center z-10"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={theme.couplePng}
            src={assetUrl(theme.couplePng)}
            alt={`Bara & Setiani Prewedding Editorial — ${theme.label[locale]}`}
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 1.02 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-[52svh] sm:h-[78svh] md:h-[86svh] w-auto max-w-[92vw] object-contain object-bottom drop-shadow-[0_24px_36px_rgba(0,0,0,0.38)] select-none"
            draggable={false}
          />
        </AnimatePresence>
      </div>

      {/* ============================================================
          LAYER 4: FOREGROUND GRAPHIC SHARDS (DEPTH IN FRONT OF PNG)
         ============================================================ */}
      <div
        ref={shardsLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        <div
          className="hidden md:block absolute left-[11%] bottom-[22%] w-24 h-2.5 bg-[#ff211e] border border-black/30"
          style={{ transform: 'skewX(-35deg)' }}
        />
        <div
          className="hidden md:block absolute right-[15%] top-[24%] w-16 h-16 border-4 border-white/50"
          style={{ transform: 'rotate(45deg)' }}
        />
      </div>

      {/* ============================================================
          TOP HERO MASTHEAD (GLITCH MONOGRAM + GUEST PILL)
         ============================================================ */}
      <div className="relative z-30 pt-20 sm:pt-7 px-5 sm:pl-28 sm:pr-48 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div
          className={`inline-block ${
            theme.surfaceMode === 'white'
              ? 'bg-[#f4f4f4]/90 backdrop-blur-[2px] px-4 py-2.5 border-l-4 border-[#ff211e]'
              : ''
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="u-bg-skew bg-black text-white px-3 py-0.5 u-font-oswald text-[11px] tracking-[0.24em]">
              <span>{theme.code} • {theme.subtitle[locale]}</span>
            </span>
            {guestName && (
              <span className="inline-block bg-white text-black border border-black/15 px-3 py-0.5 u-font-oswald text-[11px] tracking-[0.16em] font-semibold">
                FOR: {guestName}
              </span>
            )}
          </div>

          <h1
            data-text="BARA × SETIANI"
            className={`tbhx-glitch u-font-oswald font-bold text-4xl sm:text-6xl md:text-7xl tracking-[0.09em] leading-[0.95] drop-shadow-[0_4px_14px_rgba(0,0,0,0.28)] ${
              glitching ? 'is-glitching' : ''
            }`}
          >
            BARA{' '}
            <span className={theme.surfaceMode === 'red' ? 'text-[#fdd35c]' : 'text-[#ff211e]'}>
              ×
            </span>{' '}
            SETIANI
          </h1>
          <p
            className={`mt-1.5 u-font-oswald text-xs sm:text-sm tracking-[0.28em] font-medium ${
              isLightTheme ? 'text-black/85' : 'text-white/90'
            }`}
          >
            THE WEDDING INVITATION • {WEDDING_DATA.couple.displayDate}
          </p>
        </div>
      </div>

      {/* ============================================================
          LEFT VERTICAL HUD RAIL (OFFICIAL / SAVE THE DATE / SHARE)
         ============================================================ */}
      <aside className="hidden md:flex fixed-like absolute left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-4">
        <span
          className={`tbhx-vertical-rl u-font-oswald text-[11px] tracking-[0.34em] font-semibold ${
            isLightTheme ? 'text-black/75' : 'text-white/85'
          }`}
        >
          OFFICIAL • {WEDDING_DATA.couple.hashtag}
        </span>
        <span className={`w-[1.5px] h-10 ${isLightTheme ? 'bg-black/40' : 'bg-white/40'}`} />
        <a
          href={calendarUrl}
          target="_blank"
          rel="noreferrer"
          title="Save the Date (Google Calendar)"
          className="w-9 h-9 bg-black text-white hover:bg-[#ff211e] flex items-center justify-center transition-colors border border-white/20"
        >
          <CalendarPlus className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={onShare}
          title="Share Wedding Invitation"
          className="w-9 h-9 bg-black text-white hover:bg-[#ff211e] flex items-center justify-center transition-colors border border-white/20 cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </aside>

      {/* ============================================================
          RIGHT VERTICAL HUD: VISUAL SELECTER (4 PNG PREWEDDING THEMES!)
         ============================================================ */}
      <aside
        aria-label="Visual Selector"
        className="relative md:absolute md:right-5 md:top-1/2 md:-translate-y-1/2 z-30 px-4 md:px-0 mt-auto md:mt-0 mb-3 md:mb-0"
      >
        <div className="flex md:flex-col items-center justify-center gap-2.5">
          <span
            className={`hidden md:block tbhx-vertical-rl u-font-oswald text-[10px] tracking-[0.32em] font-semibold mb-1 ${
              isLightTheme ? 'text-black' : 'text-white'
            }`}
          >
            VISUAL SELECTOR
          </span>

          <div className="flex md:flex-col gap-2 bg-black/75 backdrop-blur-sm p-1.5 border border-white/20">
            {WEDDING_DATA.heroThemes.map((item, idx) => {
              const selected = item.id === activeThemeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTheme(item.id)}
                  aria-pressed={selected}
                  title={`${item.code}: ${item.label[locale]}`}
                  className={`group relative w-14 h-14 md:w-16 md:h-14 overflow-hidden border-2 transition-all cursor-pointer ${
                    selected
                      ? 'border-[#ff211e] scale-105 shadow-[0_0_0_2px_#fff]'
                      : 'border-white/25 opacity-75 hover:opacity-100 hover:border-white'
                  }`}
                  style={{ backgroundColor: item.bgColor }}
                >
                  <img
                    src={assetUrl(item.couplePng)}
                    alt={item.label[locale]}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute bottom-0 right-0 bg-black/85 text-white u-font-oswald text-[9px] px-1 leading-tight">
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* ============================================================
          BOTTOM BROADCAST-STYLE DATE BAR (mirroring onair_txt_en.svg)
         ============================================================ */}
      <div className="relative z-30 px-4 sm:px-8 pb-5 pt-2 flex flex-col items-center">
        <div className="bg-black text-white border-t-4 border-[#ff211e] px-5 sm:px-10 py-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 shadow-[0_14px_35px_rgba(0,0,0,0.45)] max-w-3xl w-full">
          <span className="u-bg-skew bg-[#ff211e] text-white px-2.5 py-0.5 u-font-oswald text-[11px] tracking-[0.2em] font-bold">
            <span>SAVE THE DATE</span>
          </span>
          <span className="u-font-oswald text-sm sm:text-lg tracking-[0.18em] font-semibold text-center">
            {WEDDING_DATA.couple.displayDayCity[locale]}
          </span>
          <a
            href="#prewedding"
            className="inline-flex items-center gap-1 text-[#ff4040] hover:text-white u-font-oswald text-xs tracking-[0.2em] transition-colors"
          >
            <span>SCROLL</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

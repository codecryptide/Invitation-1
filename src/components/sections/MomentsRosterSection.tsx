import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RefreshCw, MapPin, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { Locale, PreweddingMoment, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';
import { SectionHeader } from '../ui/SectionHeader';

interface MomentsRosterSectionProps {
  locale: Locale;
}

/**
 * Mirrors tbhx.net's `#character` 11-card skewed parallelogram grid (`skewX(-36.4deg)`)
 * AND upgrades `/en/character/?chara=...` into a zero-reload instant Framer Motion full-viewport overlay!
 */
export function MomentsRosterSection({ locale }: MomentsRosterSectionProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [useAltPose, setUseAltPose] = useState(false);

  const moments = WEDDING_DATA.moments;
  const activeIndex = moments.findIndex((m) => m.id === selectedId);
  const activeMoment: PreweddingMoment | null = activeIndex >= 0 ? moments[activeIndex] : null;

  useEffect(() => {
    if (!activeMoment) return;
    document.body.classList.add('scroll-locked');

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
      if (e.key === 'ArrowRight') {
        setUseAltPose(false);
        setSelectedId(moments[(activeIndex + 1) % moments.length].id);
      }
      if (e.key === 'ArrowLeft') {
        setUseAltPose(false);
        setSelectedId(moments[(activeIndex - 1 + moments.length) % moments.length].id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeMoment, activeIndex, moments]);

  const selectMoment = (id: string) => {
    setUseAltPose(false);
    setSelectedId(id);
  };

  return (
    <>
      <section id="moments" className="relative z-10 py-20 sm:py-28 px-5 sm:px-10 max-w-6xl mx-auto">
        <SectionHeader
          title="MOMENTS"
          subtitle={
            locale === 'id'
              ? 'KOLEKSI 10 FOTO PREWEDDING PNG — KLIK KARTU UNTUK DETAIL FULL-SCREEN'
              : '10 EDITORIAL PREWEDDING CUTOUTS — CLICK ANY CARD FOR FULL VIEW'
          }
          color="red"
        />

        {/* Single 10-card responsive grid: 2x5 balanced pairs on mobile, 5x2 slanted roster on desktop */}
        <div className="max-w-[1040px] mx-auto px-2 sm:px-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-x-3 lg:gap-y-7">
          {moments.map((moment) => (
            <button
              key={moment.id}
              type="button"
              onClick={() => selectMoment(moment.id)}
              style={{ backgroundColor: moment.accentColor }}
              className="tbhx-roster-card group h-[225px] sm:h-[245px] lg:h-[260px] border-2 border-black text-left cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#ff211e]"
            >
              {/* Inner translucent white border (matching tbhx.net rgba(255,255,255,0.4)) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 border border-white/45 z-20"
              />

              {/* Counter-skewed upright transparent PNG portrait */}
              <div className="tbhx-roster-card-inner absolute inset-0 flex items-end justify-center pt-5">
                <img
                  src={assetUrl(moment.portraitPng)}
                  alt={moment.title[locale]}
                  loading="lazy"
                  className="h-[92%] w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
                />
              </div>

              {/* Strong dark bottom scrim for guaranteed WCAG contrast on every accent color */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/95 via-black/80 to-transparent z-10" />

              {/* Top-left High-Contrast Ranking Pill */}
              <div className="tbhx-roster-label absolute top-2.5 left-3 z-20">
                <span className="inline-block bg-black/90 text-white px-2 py-0.5 leading-none">
                  <span className="block u-font-oswald text-[8px] tracking-[0.2em] text-[#ff4040] font-bold">
                    No.
                  </span>
                  <span className="u-font-oswald text-xl font-bold leading-none text-white">
                    {moment.rankNo}
                  </span>
                </span>
              </div>

              {/* Bottom Card Title */}
              <div className="tbhx-roster-label absolute bottom-2.5 left-3 right-3 z-20">
                <span className="block u-font-oswald text-[10px] tracking-[0.2em] text-[#fdd35c] font-semibold">
                  {moment.codeName}
                </span>
                <span className="block u-font-oswald text-sm sm:text-base font-bold tracking-[0.06em] text-white leading-tight truncate">
                  {moment.title[locale]}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ============================================================
          FULL-VIEWPORT MOMENT DETAIL OVERLAY (Zero-reload upgrade of /en/character/)
         ============================================================ */}
      <AnimatePresence>
        {activeMoment && (
          <motion.div
            key="moment-detail-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={activeMoment.title[locale]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ zIndex: 'var(--z-modal)' as unknown as number }}
            className="fixed inset-0 bg-[#08080a] text-white overflow-y-auto"
          >
            {/* Dynamic Colored Radial Glow + Halftone Dot Pattern (mirroring bg_ptn1.png) */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 transition-colors duration-500"
              style={{
                background: `radial-gradient(circle at 30% 42%, ${activeMoment.accentColor}44 0%, rgba(8,8,10,0.92) 64%, #050507 100%)`,
              }}
            />
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 tbhx-halftone opacity-40" />

            {/* Corner X-Shard Framing (mirroring .p-character__frame) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              className="pointer-events-none fixed top-0 left-0 w-28 sm:w-40 h-28 sm:h-40 opacity-85"
            >
              <polygon points="0,0 180,0 0,180" fill={activeMoment.accentColor} opacity="0.24" />
              <polygon points="0,0 90,0 0,90" fill="#ff211e" />
            </svg>

            {/* Close & Prev/Next Top Bar */}
            <div className="relative z-20 flex items-center justify-between px-5 sm:px-10 pt-5">
              <div className="flex items-center gap-3">
                <span className="u-bg-skew bg-[#ff211e] text-white px-4 py-1 u-font-oswald text-xs tracking-[0.24em] font-bold">
                  <span>MOMENT No. {activeMoment.rankNo} / 10</span>
                </span>
                <span className="hidden sm:inline u-font-oswald text-xs tracking-[0.24em] text-white/65">
                  {activeMoment.themeLabel[locale]}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    selectMoment(moments[(activeIndex - 1 + moments.length) % moments.length].id)
                  }
                  aria-label="Previous moment"
                  className="w-10 h-10 bg-white/10 hover:bg-[#ff211e] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => selectMoment(moments[(activeIndex + 1) % moments.length].id)}
                  aria-label="Next moment"
                  className="w-10 h-10 bg-white/10 hover:bg-[#ff211e] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close moment detail"
                  className="w-10 h-10 bg-[#ff211e] hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Detail Stage */}
            <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[70vh]">
              {/* Left 6 Cols: Large Full-Body Transparent PNG + Alternate Form Toggle (.p-charaChangeBtn) */}
              <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute u-font-oswald font-bold text-[140px] sm:text-[210px] leading-none opacity-10 select-none"
                  style={{ color: activeMoment.accentColor }}
                >
                  {activeMoment.rankNo}
                </span>

                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${activeMoment.id}-${useAltPose ? 'alt' : 'main'}`}
                    src={assetUrl(useAltPose ? activeMoment.altPortraitPng : activeMoment.portraitPng)}
                    alt={activeMoment.title[locale]}
                    initial={{ opacity: 0, x: -24, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 24, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 h-[44vh] sm:h-[58vh] w-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.72)]"
                  />
                </AnimatePresence>

                {/* Alternate Pose Toggle Button (hover rotate -180deg mirroring .p-charaChangeBtn) */}
                <button
                  type="button"
                  onClick={() => setUseAltPose((v) => !v)}
                  className="group mt-4 inline-flex items-center gap-2.5 border border-white/30 hover:border-[#ff211e] bg-black/75 px-4 py-2 u-font-oswald text-xs tracking-[0.22em] text-white transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4 text-[#ff4040] transition-transform duration-500 group-hover:-rotate-180" />
                  <span>
                    {useAltPose
                      ? locale === 'id'
                        ? 'KEMBALI KE POSE UTAMA'
                        : 'PRIMARY POSE'
                      : locale === 'id'
                        ? 'GANTI POSE ALTERNATIF'
                        : 'SWITCH ALTERNATE POSE'}
                  </span>
                </button>
              </div>

              {/* Right 6 Cols: Editorial Story & Metadata */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <p
                    className="u-font-oswald text-xs tracking-[0.3em] font-bold mb-1"
                    style={{ color: activeMoment.accentColor }}
                  >
                    {activeMoment.codeName} • {activeMoment.themeLabel[locale]}
                  </p>
                  <h3 className="u-font-oswald font-bold text-4xl sm:text-6xl tracking-[0.06em] leading-none">
                    {activeMoment.title[locale]}
                  </h3>
                </div>

                <blockquote
                  className="border-l-4 pl-4 py-1 text-lg sm:text-xl font-bold italic text-white/95"
                  style={{ borderColor: activeMoment.accentColor }}
                >
                  “{activeMoment.quote[locale]}”
                </blockquote>

                <p className="text-sm sm:text-base leading-relaxed text-white/80">
                  {activeMoment.description[locale]}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/15">
                  <div className="bg-white/5 border border-white/15 p-3.5">
                    <span className="flex items-center gap-1.5 u-font-oswald text-[10px] tracking-[0.24em] text-[#ff4040]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>LOCATION</span>
                    </span>
                    <p className="mt-1 text-sm font-semibold text-white">{activeMoment.shootLocation}</p>
                  </div>
                  <div className="bg-white/5 border border-white/15 p-3.5">
                    <span className="flex items-center gap-1.5 u-font-oswald text-[10px] tracking-[0.24em] text-[#ff4040]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>WARDROBE</span>
                    </span>
                    <p className="mt-1 text-sm font-semibold text-white">{activeMoment.wardrobe[locale]}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom 10-Card Instant Switcher Bar (mirroring /en/character/ bottom selector) */}
            <div className="relative z-20 border-t border-white/15 bg-black/85 px-5 sm:px-10 py-5">
              <div className="max-w-6xl mx-auto flex items-center gap-2.5 overflow-x-auto pb-1">
                {moments.map((m) => {
                  const isCurrent = m.id === activeMoment.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => selectMoment(m.id)}
                      style={{ backgroundColor: m.accentColor }}
                      className={`relative shrink-0 w-20 h-16 overflow-hidden border-2 transition-all cursor-pointer ${
                        isCurrent
                          ? 'border-white scale-105 shadow-[0_0_0_2px_#ff211e]'
                          : 'border-white/25 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={assetUrl(m.portraitPng)}
                        alt={m.title[locale]}
                        className="w-full h-full object-contain object-bottom"
                      />
                      <span className="absolute bottom-0 left-0 bg-black/85 text-white u-font-oswald text-[10px] px-1.5">
                        {m.rankNo}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

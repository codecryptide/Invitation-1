import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RefreshCw, MapPin, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { Locale, PreweddingMoment, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';
import { SectionHeader } from '../ui/SectionHeader';

interface MomentsRosterSectionProps {
  locale: Locale;
}

/**
 * 2.5D Skewed Parallelogram Prewedding Roster (`skewX(-36.4deg)` on desktop)
 * in Obsidian × Metallic Gold × Red Saber + Instant 2.5D Mouse-Parallax Detail Overlay!
 */
export function MomentsRosterSection({ locale }: MomentsRosterSectionProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [useAltPose, setUseAltPose] = useState(false);
  const modalPortraitRef = useRef<HTMLDivElement>(null);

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

  const handleModalMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!modalPortraitRef.current) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    modalPortraitRef.current.style.transform = `translate3d(${(x * 18).toFixed(1)}px, ${(y * 10).toFixed(1)}px, 35px) rotateY(${(x * 6).toFixed(1)}deg)`;
  };

  return (
    <>
      <section id="moments" className="relative z-10 py-20 sm:py-28 px-5 sm:px-10 max-w-6xl mx-auto">
        <SectionHeader
          title="MOMENTS"
          subtitle={
            locale === 'id'
              ? 'KOLEKSI 10 FOTO PREWEDDING PNG 2.5D — KLIK KARTU UNTUK DETAIL FULL-SCREEN'
              : '10 EDITORIAL 2.5D PREWEDDING CUTOUTS — CLICK ANY CARD FOR FULL VIEW'
          }
          color="gold"
        />

        {/* Single 10-card responsive grid: 2x5 balanced pairs on mobile, 5x2 slanted roster on desktop */}
        <div className="stage-25d max-w-[1040px] mx-auto px-2 sm:px-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-x-3.5 lg:gap-y-8">
          {moments.map((moment) => (
            <button
              key={moment.id}
              type="button"
              onClick={() => selectMoment(moment.id)}
              style={{
                background: `radial-gradient(circle at 50% 25%, ${moment.accentColor} 0%, #0d0c10 85%)`,
              }}
              className="tbhx-roster-card group h-[230px] sm:h-[250px] lg:h-[268px] border border-[#d4af37]/50 text-left cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#ff1a24]"
            >
              {/* Inner metallic gold architectural hairline */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 border border-[#faebb2]/30 group-hover:border-[#ff1a24]/80 z-20 transition-colors"
              />

              {/* Counter-skewed upright transparent PNG portrait popping in 2.5D on hover */}
              <div className="tbhx-roster-card-inner absolute inset-0 flex items-end justify-center pt-5">
                <img
                  src={assetUrl(moment.portraitPng)}
                  alt={moment.title[locale]}
                  loading="lazy"
                  className="h-[92%] w-auto object-contain object-bottom drop-shadow-[0_12px_22px_rgba(0,0,0,0.75)]"
                />
              </div>

              {/* Strong Obsidian Scrim for razor-sharp WCAG contrast */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060608] via-[#060608]/85 to-transparent z-10" />

              {/* Top-left High-Contrast Gold & Red Saber Ranking Pill */}
              <div className="tbhx-roster-label absolute top-2.5 left-3 z-20">
                <span className="inline-block bg-[#060608]/92 border border-[#d4af37]/45 px-2 py-0.5 leading-none">
                  <span className="block u-font-oswald text-[8px] tracking-[0.22em] text-[#ff3340] font-bold">
                    No.
                  </span>
                  <span className="u-font-oswald text-xl font-bold leading-none text-[#faebb2]">
                    {moment.rankNo}
                  </span>
                </span>
              </div>

              {/* Bottom Card Title */}
              <div className="tbhx-roster-label absolute bottom-2.5 left-3 right-3 z-20">
                <span className="block u-font-oswald text-[10px] tracking-[0.22em] text-[#d4af37] font-semibold">
                  {moment.codeName}
                </span>
                <span className="block u-font-oswald text-sm sm:text-base font-bold tracking-[0.06em] text-white group-hover:text-[#faebb2] leading-tight truncate transition-colors">
                  {moment.title[locale]}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ============================================================
          FULL-VIEWPORT 2.5D MOMENT DETAIL OVERLAY (Portaled to body above fixed HUD!)
         ============================================================ */}
      {typeof document !== 'undefined' &&
        createPortal(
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
                onMouseMove={handleModalMouseMove}
                style={{ zIndex: 'var(--z-modal)' as unknown as number }}
                className="fixed inset-0 bg-[#060608] text-[#f6f1e6] overflow-y-auto tbhx-obsidian-grid"
              >
                {/* Dynamic Moment Aura + Halftone Dot Matrix */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none fixed inset-0 transition-all duration-500"
                  style={{
                    background: `radial-gradient(circle at 32% 44%, ${activeMoment.accentColor}77 0%, rgba(16,6,8,0.86) 54%, #050507 100%)`,
                  }}
                />
                <div aria-hidden="true" className="pointer-events-none fixed inset-0 tbhx-halftone opacity-35" />

                {/* Corner Red Saber + Gold X-Shard Framing */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 220"
                  className="pointer-events-none fixed top-0 left-0 w-28 sm:w-44 h-28 sm:h-44 opacity-90"
                >
                  <polygon points="0,0 185,0 0,185" fill="#d4af37" opacity="0.18" />
                  <polygon points="0,0 92,0 0,92" fill="#ff1a24" />
                  <line x1="0" y1="92" x2="92" y2="0" stroke="#ffe4e6" strokeWidth="2" />
                </svg>

                {/* Top Bar */}
                <div className="relative z-20 flex items-center justify-between px-5 sm:px-10 pt-5">
                  <div className="flex items-center gap-3">
                    <span className="u-bg-skew bg-[#ff1a24] text-white px-4 py-1 u-font-oswald text-xs tracking-[0.24em] font-bold shadow-[0_0_16px_rgba(255,26,36,0.75)]">
                      <span>MOMENT No. {activeMoment.rankNo} / 10</span>
                    </span>
                    <span className="hidden sm:inline u-font-oswald text-xs tracking-[0.24em] text-[#d4af37]">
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
                      className="w-10 h-10 bg-black/75 border border-[#d4af37]/40 hover:bg-[#ff1a24] hover:border-[#ff1a24] text-[#faebb2] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectMoment(moments[(activeIndex + 1) % moments.length].id)}
                      aria-label="Next moment"
                      className="w-10 h-10 bg-black/75 border border-[#d4af37]/40 hover:bg-[#ff1a24] hover:border-[#ff1a24] text-[#faebb2] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Close moment detail"
                      className="w-10 h-10 bg-[#ff1a24] hover:bg-[#d4af37] hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Main 2.5D Detail Stage */}
                <div className="stage-25d relative z-10 max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[70vh]">
                  {/* Left 6 Cols: 2.5D Mouse-Parallax Transparent PNG */}
                  <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute u-font-oswald font-bold text-[145px] sm:text-[220px] leading-none opacity-15 text-[#d4af37] select-none"
                    >
                      {activeMoment.rankNo}
                    </span>

                    <div
                      ref={modalPortraitRef}
                      className="relative z-10 transition-transform duration-150 ease-out"
                    >
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={`${activeMoment.id}-${useAltPose ? 'alt' : 'main'}`}
                          src={assetUrl(useAltPose ? activeMoment.altPortraitPng : activeMoment.portraitPng)}
                          alt={activeMoment.title[locale]}
                          initial={{ opacity: 0, x: -24, scale: 0.96 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: 24, scale: 0.96 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="h-[44vh] sm:h-[58vh] w-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
                        />
                      </AnimatePresence>
                    </div>

                    {/* Alternate Pose Toggle Button (.p-charaChangeBtn rotate -180deg) */}
                    <button
                      type="button"
                      onClick={() => setUseAltPose((v) => !v)}
                      className="saber-hover-btn group mt-4 inline-flex items-center gap-2.5 border border-[#d4af37]/55 hover:border-[#ff1a24] bg-[#0a0a0f]/85 px-5 py-2.5 u-font-oswald text-xs tracking-[0.22em] text-[#faebb2] hover:text-white cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4 text-[#ff3340] transition-transform duration-500 group-hover:-rotate-180" />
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
                      <p className="u-font-oswald text-xs tracking-[0.3em] font-bold mb-1 text-[#ff3340]">
                        {activeMoment.codeName} • {activeMoment.themeLabel[locale]}
                      </p>
                      <h3 className="u-font-oswald font-bold text-4xl sm:text-6xl tracking-[0.06em] leading-none text-gold-metallic">
                        {activeMoment.title[locale]}
                      </h3>
                    </div>

                    <blockquote className="border-l-4 border-[#ff1a24] pl-4 py-1 text-lg sm:text-xl font-bold italic text-[#faebb2]">
                      “{activeMoment.quote[locale]}”
                    </blockquote>

                    <p className="text-sm sm:text-base leading-relaxed text-[#f6f1e6]/80">
                      {activeMoment.description[locale]}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#d4af37]/25">
                      <div className="bg-[#0d0d13]/90 border border-[#d4af37]/30 p-3.5">
                        <span className="flex items-center gap-1.5 u-font-oswald text-[10px] tracking-[0.24em] text-[#ff3340]">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>LOCATION</span>
                        </span>
                        <p className="mt-1 text-sm font-semibold text-[#faebb2]">{activeMoment.shootLocation}</p>
                      </div>
                      <div className="bg-[#0d0d13]/90 border border-[#d4af37]/30 p-3.5">
                        <span className="flex items-center gap-1.5 u-font-oswald text-[10px] tracking-[0.24em] text-[#ff3340]">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>WARDROBE</span>
                        </span>
                        <p className="mt-1 text-sm font-semibold text-[#faebb2]">{activeMoment.wardrobe[locale]}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom 10-Card Instant Switcher Bar */}
                <div className="relative z-20 border-t border-[#d4af37]/25 bg-[#060608]/95 px-5 sm:px-10 py-5">
                  <div className="max-w-6xl mx-auto flex items-center gap-2.5 overflow-x-auto pb-1">
                    {moments.map((m) => {
                      const isCurrent = m.id === activeMoment.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => selectMoment(m.id)}
                          style={{
                            background: `radial-gradient(circle at 50% 25%, ${m.accentColor} 0%, #0b0b0f 90%)`,
                          }}
                          className={`relative shrink-0 w-20 h-16 overflow-hidden border-2 transition-all cursor-pointer ${
                            isCurrent
                              ? 'border-[#ff1a24] scale-105 shadow-[0_0_16px_rgba(255,26,36,0.8)]'
                              : 'border-[#d4af37]/30 opacity-65 hover:opacity-100 hover:border-[#faebb2]'
                          }`}
                        >
                          <img
                            src={assetUrl(m.portraitPng)}
                            alt={m.title[locale]}
                            className="w-full h-full object-contain object-bottom"
                          />
                          <span className="absolute bottom-0 left-0 bg-black/90 text-[#faebb2] u-font-oswald text-[10px] px-1.5">
                            {m.rankNo}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

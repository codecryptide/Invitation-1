import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RefreshCw, MapPin, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { Locale, PreweddingMoment, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';
import { SectionHeader } from '../ui/SectionHeader';
import { Tilt25D } from '../ui/Tilt25D';

interface MomentsRosterSectionProps {
  locale: Locale;
}

/**
 * Clean Maritime Watercolor Postcard & Arch Gallery (8 Prewedding Moments)
 * Clicking any card opens a full-viewport 2.5D Postcard Detail viewer with pose switcher.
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
      <section id="moments" className="relative z-10 scroll-mt-16 pt-24 sm:pt-28 pb-20 sm:pb-28 px-5 sm:px-10 max-w-6xl mx-auto">
        <SectionHeader
          scriptEyebrow="Kenangan Bahari"
          title={locale === 'id' ? 'Galeri Prewedding' : 'Prewedding Moments'}
          subtitle={
            locale === 'id'
              ? 'Klik kartu foto untuk melihat detail cerita & pose alternatif secara penuh.'
              : 'Tap any portrait card to view its full story and alternate pose.'
          }
        />

        {/* 2x4 balanced grid on mobile, 4x2 editorial watercolor gallery on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {moments.map((moment) => (
            <Tilt25D key={moment.id} maxTilt={6}>
              <button
                type="button"
                onClick={() => selectMoment(moment.id)}
                className="group relative w-full rounded-3xl overflow-hidden bg-white border-2 border-[#c99c4d]/45 hover:border-[#7b1831] shadow-[0_14px_34px_rgba(92,70,56,0.1)] text-left transition-all cursor-pointer flex flex-col"
              >
                {/* Pastel Watercolor Portrait Stage */}
                <div
                  className="relative h-56 sm:h-64 w-full flex items-end justify-center pt-5 overflow-hidden"
                  style={{
                    background: `linear-gradient(180deg, ${moment.accentColor} 0%, #faf5eb 100%)`,
                  }}
                >
                  <span className="absolute top-3 left-3 rounded-full bg-[#faf5eb]/92 border border-[#c99c4d]/55 px-2.5 py-0.5 u-font-serif font-bold text-xs text-[#7b1831]">
                    {moment.rankNo}
                  </span>
                  <img
                    src={assetUrl(moment.portraitPng)}
                    alt={moment.title[locale]}
                    loading="lazy"
                    className="h-[92%] w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_10px_18px_rgba(62,48,40,0.2)]"
                  />
                </div>

                {/* Caption Footer */}
                <div className="p-4 bg-white">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#42b9b2]">
                    {moment.codeName}
                  </span>
                  <span className="block u-font-serif font-bold text-lg sm:text-xl text-[#7b1831] leading-snug truncate">
                    {moment.title[locale]}
                  </span>
                </div>
              </button>
            </Tilt25D>
          ))}
        </div>
      </section>

      {/* FULL-VIEWPORT WATERCOLOR POSTCARD DETAIL MODAL (Portaled to body) */}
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
                style={{ zIndex: 'var(--z-modal)' as unknown as number }}
                className="fixed inset-0 starlit-night-bg text-[#faf5eb] overflow-y-auto"
              >
                <div className="tenun-border-strip w-full" />

                {/* Top Controls */}
                <div className="relative z-20 flex items-center justify-between px-5 sm:px-10 pt-5">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#faf5eb]/15 border border-[#f2d48f]/50 text-[#f2d48f] px-4 py-1 u-font-serif font-semibold text-sm">
                      Momen {activeMoment.rankNo} / {moments.length}
                    </span>
                    <span className="hidden sm:inline u-font-serif italic text-sm text-[#faf5eb]/75">
                      {activeMoment.themeLabel[locale]}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        selectMoment(moments[(activeIndex - 1 + moments.length) % moments.length].id)
                      }
                      aria-label="Momen sebelumnya"
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#42b9b2] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectMoment(moments[(activeIndex + 1) % moments.length].id)}
                      aria-label="Momen berikutnya"
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#42b9b2] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Tutup detail momen"
                      className="w-10 h-10 rounded-full bg-[#7b1831] hover:bg-[#faf5eb] hover:text-[#7b1831] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Main Stage */}
                <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[70vh]">
                  <div className="lg:col-span-6 flex flex-col items-center">
                    <div
                      className="rounded-t-full rounded-b-3xl p-6 pb-0 w-full max-w-sm flex items-end justify-center border-2 border-[#f2d48f]/45 overflow-hidden"
                      style={{
                        background: `linear-gradient(180deg, ${activeMoment.accentColor} 0%, rgba(250,245,235,0.92) 100%)`,
                      }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={`${activeMoment.id}-${useAltPose ? 'alt' : 'main'}`}
                          src={assetUrl(useAltPose ? activeMoment.altPortraitPng : activeMoment.portraitPng)}
                          alt={activeMoment.title[locale]}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -12 }}
                          transition={{ duration: 0.35 }}
                          className="h-[42vh] sm:h-[52vh] w-auto object-contain object-bottom"
                        />
                      </AnimatePresence>
                    </div>

                    <button
                      type="button"
                      onClick={() => setUseAltPose((v) => !v)}
                      className="group mt-4 inline-flex items-center gap-2 rounded-full border border-[#f2d48f]/60 bg-white/10 hover:bg-[#faf5eb] hover:text-[#7b1831] text-[#faf5eb] px-5 py-2 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 transition-transform duration-500 group-hover:-rotate-180" />
                      <span>
                        {useAltPose
                          ? locale === 'id'
                            ? 'Pose Utama'
                            : 'Primary Pose'
                          : locale === 'id'
                            ? 'Lihat Pose Alternatif'
                            : 'Alternate Pose'}
                      </span>
                    </button>
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <div>
                      <p className="u-font-script text-3xl text-[#f2d48f]">{activeMoment.codeName}</p>
                      <h3 className="u-font-serif font-bold text-4xl sm:text-5xl text-[#faf5eb]">
                        {activeMoment.title[locale]}
                      </h3>
                    </div>

                    <blockquote className="border-l-4 border-[#42b9b2] pl-4 py-1 u-font-serif italic text-xl text-[#f2d48f]">
                      “{activeMoment.quote[locale]}”
                    </blockquote>

                    <p className="text-sm sm:text-base leading-relaxed text-[#faf5eb]/85">
                      {activeMoment.description[locale]}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/15">
                      <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                        <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#88ddd2]">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>Lokasi</span>
                        </span>
                        <p className="mt-1 text-sm font-semibold text-white">{activeMoment.shootLocation}</p>
                      </div>
                      <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                        <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f5b7be]">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Busana</span>
                        </span>
                        <p className="mt-1 text-sm font-semibold text-white">{activeMoment.wardrobe[locale]}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Thumbnail Switcher */}
                <div className="relative z-20 border-t border-white/15 bg-[#191436]/85 px-5 sm:px-10 py-4">
                  <div className="max-w-5xl mx-auto flex items-center justify-center gap-2.5 overflow-x-auto pb-1">
                    {moments.map((m) => {
                      const isCurrent = m.id === activeMoment.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => selectMoment(m.id)}
                          style={{ backgroundColor: m.accentColor }}
                          className={`relative shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                            isCurrent
                              ? 'border-[#f2d48f] scale-105 shadow-lg'
                              : 'border-white/25 opacity-65 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={assetUrl(m.portraitPng)}
                            alt={m.title[locale]}
                            className="w-full h-full object-contain object-bottom"
                          />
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

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Pause, Share2, Film } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';

interface PreweddingVideoBandProps {
  locale: Locale;
  onShare: () => void;
}

export function PreweddingVideoBand({ locale, onShare }: PreweddingVideoBandProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [reelIndex, setReelIndex] = useState(0);
  const [modalPlaying, setModalPlaying] = useState(true);
  const [modalAct, setModalAct] = useState(0);

  const videoCfg = WEDDING_DATA.preweddingVideo;
  const chapters = videoCfg.chapters;

  // Ambient Ken-Burns reel cycle for placeholder editorial film
  useEffect(() => {
    if (videoCfg.mode !== 'editorial-reel') return;
    const t = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % chapters.length);
    }, 4200);
    return () => window.clearInterval(t);
  }, [videoCfg.mode, chapters.length]);

  // Modal reel playback
  useEffect(() => {
    if (!modalOpen || !modalPlaying || videoCfg.mode !== 'editorial-reel') return;
    const t = window.setInterval(() => {
      setModalAct((prev) => (prev + 1) % chapters.length);
    }, 3600);
    return () => window.clearInterval(t);
  }, [modalOpen, modalPlaying, videoCfg.mode, chapters.length]);

  useEffect(() => {
    if (!modalOpen) return;
    document.body.classList.add('scroll-locked');
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', onEsc);
    };
  }, [modalOpen]);

  const currentChapter = chapters[reelIndex];

  return (
    <>
      <section
        id="prewedding"
        className="relative w-full bg-[#ff211e] text-white overflow-hidden py-14 sm:py-20"
      >
        {/* Mirrored X-Shard SVG Framing Left & Right (mirroring .p-trailer__frame--item) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 600"
          preserveAspectRatio="none"
          className="pointer-events-none hidden lg:block absolute left-0 top-0 h-full w-28 z-20"
        >
          <polygon points="0,0 135,0 55,300 135,600 0,600" fill="#000000" />
          <polygon points="0,0 75,0 18,300 75,600 0,600" fill="#ff211e" opacity="0.88" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 180 600"
          preserveAspectRatio="none"
          className="pointer-events-none hidden lg:block absolute right-0 top-0 h-full w-28 z-20"
          style={{ transform: 'scale(-1, -1)' }}
        >
          <polygon points="0,0 135,0 55,300 135,600 0,600" fill="#000000" />
          <polygon points="0,0 75,0 18,300 75,600 0,600" fill="#ff211e" opacity="0.88" />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-10">
          {/* Header Row */}
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <p className="u-font-oswald text-xs tracking-[0.32em] text-black font-bold mb-1">
                OFFICIAL PREWEDDING MOTION
              </p>
              <h2 className="u-font-oswald font-bold text-5xl sm:text-7xl tracking-[0.06em] leading-[0.88] text-white drop-shadow-[0_4px_0_rgba(0,0,0,0.4)]">
                PREWEDDING FILM
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setModalAct(0);
                setModalPlaying(true);
                setModalOpen(true);
              }}
              className="border-2 border-white hover:bg-black hover:border-black text-white px-5 py-2.5 u-font-oswald text-xs sm:text-sm tracking-[0.22em] font-semibold transition-colors cursor-pointer"
            >
              {locale === 'id' ? 'TONTON FILM PENUH →' : 'WATCH FULL FILM →'}
            </button>
          </div>

          {/* Interactive Video Stage Container */}
          <div className="relative flex items-stretch gap-4">
            {/* Left Vertical SHARE Bar (matching #movie SHARE rail) */}
            <div className="hidden md:flex flex-col items-center justify-center gap-3 pr-2">
              <span className="tbhx-vertical-rl u-font-oswald text-[11px] tracking-[0.32em] text-black font-bold">
                SHARE FILM
              </span>
              <span className="w-[1.5px] h-10 bg-black/50" />
              <button
                type="button"
                onClick={onShare}
                aria-label="Share prewedding film"
                className="w-9 h-9 bg-black hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            {/* Main Cinema 16:9 Trigger Box */}
            <button
              type="button"
              data-cursor="play"
              onClick={() => {
                setModalAct(reelIndex);
                setModalPlaying(true);
                setModalOpen(true);
              }}
              aria-label="Play Prewedding Video in Fullscreen Modal"
              className="group relative w-full aspect-video bg-black overflow-hidden border-4 border-black shadow-[0_24px_60px_rgba(0,0,0,0.45)] text-left cursor-pointer"
            >
              {/* Mode 1: Local MP4 auto-play muted preview */}
              {videoCfg.mode === 'mp4' && (
                <video
                  src={assetUrl(videoCfg.mp4Path)}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                />
              )}

              {/* Mode 2: YouTube muted background preview */}
              {videoCfg.mode === 'youtube' && videoCfg.youtubeId && (
                <iframe
                  title="Prewedding Background Preview"
                  src={`https://www.youtube.com/embed/${videoCfg.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${videoCfg.youtubeId}&controls=0&rel=0&modestbranding=1`}
                  className="w-full h-full pointer-events-none scale-110"
                  allow="autoplay; encrypted-media"
                />
              )}

              {/* Mode 3: Built-in Editorial Prewedding Motion Reel Placeholder */}
              {videoCfg.mode === 'editorial-reel' && (
                <div className="relative w-full h-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentChapter.time}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7 }}
                      className="absolute inset-0 flex items-end justify-center overflow-hidden"
                      style={{
                        background: `radial-gradient(circle at 50% 45%, ${currentChapter.bg} 0%, #090909 78%)`,
                      }}
                    >
                      {/* Giant editorial title behind subject */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center u-font-oswald font-bold text-white/10 tracking-[0.14em] select-none"
                        style={{ fontSize: 'clamp(4rem, 13vw, 11rem)' }}
                      >
                        BARA × SETIANI
                      </span>

                      <img
                        src={assetUrl(currentChapter.image)}
                        alt={currentChapter.label[locale]}
                        className="tbhx-ken-burns relative z-10 h-[94%] w-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-0 tbhx-halftone opacity-35 pointer-events-none" />
                </div>
              )}

              {/* Cinematic Letterbox Bars & Film HUD (always z-20 above subject) */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-8 sm:h-11 bg-black/90 px-4 sm:px-6 flex items-center justify-between u-font-oswald text-[10px] sm:text-xs tracking-[0.24em]">
                <span className="flex items-center gap-2 text-white">
                  <span className="w-2 h-2 rounded-full bg-[#ff211e] animate-pulse" />
                  <span>REC • 24FPS • {currentChapter.label[locale]}</span>
                </span>
                <span className="text-white/75">{currentChapter.time} / {videoCfg.durationLabel}</span>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-9 sm:h-12 bg-black/92 px-4 sm:px-6 flex items-center justify-between u-font-oswald text-[10px] sm:text-xs tracking-[0.22em]">
                <span className="text-white/90 truncate">{videoCfg.directorCredit}</span>
                <span className="text-[#ff4040] font-semibold">CLICK TO PLAY</span>
              </div>

              {/* Center Play Button (also crisp on mobile/touch) */}
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/15 group-hover:bg-black/30 transition-colors">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#ff211e]/95 group-hover:bg-white group-hover:text-black text-white flex items-center justify-center shadow-[0_0_0_8px_rgba(255,33,30,0.28)] transition-all duration-300 group-hover:scale-110">
                  <Play className="w-8 h-8 sm:w-9 sm:h-9 fill-current ml-1" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================
          FULLSCREEN PREWEDDING FILM MODAL (mirroring #youtubeModal)
         ============================================================ */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="film-modal"
            role="dialog"
            aria-modal="true"
            aria-label={videoCfg.filmTitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ zIndex: 'var(--z-modal)' as unknown as number }}
            className="fixed inset-0 bg-black/95 flex items-center justify-center p-4 sm:p-8"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#111] border-2 border-[#ff211e] overflow-hidden shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-black border-b border-white/15">
                <div className="flex items-center gap-2.5 u-font-oswald text-xs sm:text-sm tracking-[0.22em] text-white">
                  <Film className="w-4 h-4 text-[#ff211e]" />
                  <span>{videoCfg.filmTitle}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close video modal"
                  className="w-9 h-9 bg-[#ff211e] hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Player Body */}
              <div className="relative aspect-video bg-black">
                {videoCfg.mode === 'mp4' && (
                  <video
                    src={assetUrl(videoCfg.mp4Path)}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                )}

                {videoCfg.mode === 'youtube' && videoCfg.youtubeId && (
                  <iframe
                    title={videoCfg.filmTitle}
                    src={`https://www.youtube.com/embed/${videoCfg.youtubeId}?autoplay=1&rel=0`}
                    className="w-full h-full"
                    allow="autoplay; fullscreen; encrypted-media"
                    allowFullScreen
                  />
                )}

                {videoCfg.mode === 'editorial-reel' && (
                  <div className="relative w-full h-full flex flex-col justify-between overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={chapters[modalAct].time}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.55 }}
                        className="absolute inset-0 flex items-end justify-center"
                        style={{
                          background: `radial-gradient(circle at 50% 45%, ${chapters[modalAct].bg} 0%, #1c1010 68%, #0a0a0c 100%)`,
                        }}
                      >
                        <img
                          src={assetUrl(chapters[modalAct].image)}
                          alt={chapters[modalAct].label[locale]}
                          className="h-[88%] w-auto object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)]"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Top Act Indicator */}
                    <div className="relative z-10 p-5 flex items-center justify-between">
                      <span className="u-bg-skew bg-[#ff211e] text-white px-4 py-1 u-font-oswald text-xs tracking-[0.22em]">
                        <span>{chapters[modalAct].label[locale]}</span>
                      </span>
                      <span className="u-font-oswald text-xs tracking-[0.24em] text-white/75 bg-black/70 px-3 py-1">
                        {locale === 'id'
                          ? 'MODE PREVIEW — GANTI KE MP4 / YOUTUBE DI src/data/wedding.ts'
                          : 'PREVIEW REEL — SET MP4 OR YOUTUBE IN src/data/wedding.ts'}
                      </span>
                    </div>

                    {/* Interactive Chapter Scrub Controls */}
                    <div className="relative z-10 bg-gradient-to-t from-black via-black/85 to-transparent p-5 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setModalPlaying((p) => !p)}
                        className="inline-flex items-center gap-2 bg-[#ff211e] hover:bg-white hover:text-black text-white px-4 py-2 u-font-oswald text-xs tracking-[0.2em] cursor-pointer"
                      >
                        {modalPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        <span>{modalPlaying ? 'PAUSE REEL' : 'PLAY REEL'}</span>
                      </button>

                      <div className="flex flex-wrap gap-2">
                        {chapters.map((ch, idx) => (
                          <button
                            key={ch.time}
                            type="button"
                            onClick={() => setModalAct(idx)}
                            className={`px-3 py-1.5 u-font-oswald text-xs tracking-[0.18em] border transition-colors cursor-pointer ${
                              modalAct === idx
                                ? 'bg-white text-black border-white font-bold'
                                : 'bg-black/60 text-white/75 border-white/25 hover:border-[#ff4040]'
                            }`}
                          >
                            {ch.time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

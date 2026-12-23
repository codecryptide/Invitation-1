import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Pause, Share2, Film } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';
import { Tilt25D } from '../ui/Tilt25D';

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

  useEffect(() => {
    if (videoCfg.mode !== 'editorial-reel') return;
    const t = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % chapters.length);
    }, 4200);
    return () => window.clearInterval(t);
  }, [videoCfg.mode, chapters.length]);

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
        className="relative w-full bg-[#130306] text-[#f6f1e6] overflow-hidden py-16 sm:py-24"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(255,26,36,0.22) 0%, rgba(16,3,6,0.96) 65%, #060608 100%)',
        }}
      >
        {/* Mirrored Obsidian + Metallic Gold + Glowing Red Saber X-Shard Framing Left & Right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 600"
          preserveAspectRatio="none"
          className="pointer-events-none hidden lg:block absolute left-0 top-0 h-full w-28 z-20"
        >
          <polygon points="0,0 138,0 56,300 138,600 0,600" fill="#060608" />
          <polyline
            points="138,0 56,300 138,600"
            fill="none"
            stroke="#ff1a24"
            strokeWidth="5"
          />
          <polyline
            points="116,0 38,300 116,600"
            fill="none"
            stroke="#d4af37"
            strokeWidth="2"
            opacity="0.85"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 180 600"
          preserveAspectRatio="none"
          className="pointer-events-none hidden lg:block absolute right-0 top-0 h-full w-28 z-20"
          style={{ transform: 'scale(-1, -1)' }}
        >
          <polygon points="0,0 138,0 56,300 138,600 0,600" fill="#060608" />
          <polyline
            points="138,0 56,300 138,600"
            fill="none"
            stroke="#ff1a24"
            strokeWidth="5"
          />
          <polyline
            points="116,0 38,300 116,600"
            fill="none"
            stroke="#d4af37"
            strokeWidth="2"
            opacity="0.85"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-10 lg:px-32">
          {/* Header Row */}
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="inline-block w-6 h-[2px] bg-[#ff1a24] shadow-[0_0_10px_#ff1a24]" />
                <p className="u-font-oswald text-xs tracking-[0.32em] text-[#d4af37] font-bold">
                  OFFICIAL PREWEDDING MOTION
                </p>
              </div>
              <h2 className="u-font-oswald font-bold text-5xl sm:text-7xl tracking-[0.06em] leading-[0.88] text-gold-metallic drop-shadow-[0_6px_18px_rgba(0,0,0,0.6)]">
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
              className="saber-hover-btn border border-[#d4af37]/65 bg-black/80 hover:bg-[#ff1a24] hover:border-[#ff1a24] text-[#faebb2] hover:text-white px-5 py-2.5 u-font-oswald text-xs sm:text-sm tracking-[0.22em] font-semibold cursor-pointer"
            >
              {locale === 'id' ? 'TONTON FILM PENUH →' : 'WATCH FULL FILM →'}
            </button>
          </div>

          {/* Interactive 2.5D Video Stage Container */}
          <div className="relative flex items-stretch gap-4">
            {/* Left Vertical SHARE Bar */}
            <div className="hidden md:flex flex-col items-center justify-center gap-3 pr-2">
              <span className="tbhx-vertical-rl u-font-oswald text-[11px] tracking-[0.32em] text-[#d4af37] font-bold">
                SHARE FILM
              </span>
              <span className="w-[1.5px] h-10 bg-gradient-to-b from-[#d4af37] to-[#ff1a24]" />
              <button
                type="button"
                onClick={onShare}
                aria-label="Share prewedding film"
                className="saber-hover-btn w-9 h-9 bg-[#09090d] hover:bg-[#ff1a24] text-[#faebb2] hover:text-white border border-[#d4af37]/45 flex items-center justify-center cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            {/* 2.5D Tilt 16:9 Cinema Trigger Box */}
            <Tilt25D maxTilt={4.5} className="w-full">
              <button
                type="button"
                data-cursor="play"
                onClick={() => {
                  setModalAct(reelIndex);
                  setModalPlaying(true);
                  setModalOpen(true);
                }}
                aria-label="Play Prewedding Video in Fullscreen Modal"
                className="group relative block w-full aspect-video bg-[#060608] overflow-hidden border-2 border-[#d4af37]/55 hover:border-[#ff1a24] shadow-[0_28px_70px_rgba(0,0,0,0.75)] text-left cursor-pointer transition-colors"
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

                {/* Mode 3: Built-in Black × Gold × Red Saber Editorial Reel */}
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
                          background: `radial-gradient(circle at 50% 45%, ${
                            reelIndex % 2 === 0 ? 'rgba(255,26,36,0.42)' : 'rgba(212,175,55,0.34)'
                          } 0%, #10080a 62%, #050507 100%)`,
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center u-font-oswald font-bold text-[#d4af37]/12 tracking-[0.14em] select-none"
                          style={{ fontSize: 'clamp(4rem, 13vw, 11rem)' }}
                        >
                          BARA × SETIANI
                        </span>

                        <img
                          src={assetUrl(currentChapter.image)}
                          alt={currentChapter.label[locale]}
                          className="tbhx-ken-burns relative z-10 h-[92%] w-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.8)]"
                        />
                      </motion.div>
                    </AnimatePresence>
                    <div className="absolute inset-0 tbhx-halftone opacity-35 pointer-events-none" />
                  </div>
                )}

                {/* Cinematic Letterbox Bars & Film HUD (z-20 strictly above subject) */}
                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-8 sm:h-11 bg-[#060608]/92 border-b border-[#d4af37]/25 px-4 sm:px-6 flex items-center justify-between u-font-oswald text-[10px] sm:text-xs tracking-[0.24em]">
                  <span className="flex items-center gap-2 text-[#faebb2]">
                    <span className="w-2 h-2 rounded-full bg-[#ff1a24] shadow-[0_0_10px_#ff1a24] animate-pulse" />
                    <span>REC • 24FPS • {currentChapter.label[locale]}</span>
                  </span>
                  <span className="text-[#d4af37]">{currentChapter.time} / {videoCfg.durationLabel}</span>
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-9 sm:h-12 bg-[#060608]/94 border-t border-[#d4af37]/25 px-3 sm:px-6 flex items-center justify-between gap-3 u-font-oswald text-[10px] sm:text-xs tracking-[0.2em]">
                  <span className="text-[#f6f1e6]/85 truncate min-w-0">{videoCfg.directorCredit}</span>
                  <span className="text-[#ff3340] font-bold whitespace-nowrap shrink-0">CLICK TO PLAY</span>
                </div>

                {/* Center Red Saber & Gold Play Emblem */}
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/15 group-hover:bg-black/30 transition-colors">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#060608]/85 border-2 border-[#ff1a24] group-hover:bg-[#ff1a24] text-[#faebb2] group-hover:text-white flex items-center justify-center shadow-[0_0_28px_rgba(255,26,36,0.7),0_0_0_8px_rgba(212,175,55,0.16)] transition-all duration-300 group-hover:scale-110">
                    <Play className="w-8 h-8 sm:w-9 sm:h-9 fill-current ml-1" />
                  </div>
                </div>
              </button>
            </Tilt25D>
          </div>
        </div>
      </section>

      {/* ============================================================
          FULLSCREEN PREWEDDING FILM MODAL (Portaled to body above fixed HUD!)
         ============================================================ */}
      {typeof document !== 'undefined' &&
        createPortal(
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
                  className="relative w-full max-w-5xl bg-[#0a0a0e] border-2 border-[#d4af37]/60 overflow-hidden shadow-[0_0_60px_rgba(255,26,36,0.28)]"
                >
                  <div className="saber-beam-solid" />
                  <div className="flex items-center justify-between px-5 py-3.5 bg-[#060608] border-b border-[#d4af37]/25">
                    <div className="flex items-center gap-2.5 u-font-oswald text-xs sm:text-sm tracking-[0.22em] text-[#faebb2]">
                      <Film className="w-4 h-4 text-[#ff1a24]" />
                      <span>{videoCfg.filmTitle}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      aria-label="Close video modal"
                      className="w-9 h-9 bg-[#ff1a24] hover:bg-[#d4af37] hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="relative aspect-video bg-[#060608]">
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
                              background: `radial-gradient(circle at 50% 45%, ${
                                modalAct % 2 === 0 ? 'rgba(255,26,36,0.48)' : 'rgba(212,175,55,0.42)'
                              } 0%, #14080a 66%, #060608 100%)`,
                            }}
                          >
                            <img
                              src={assetUrl(chapters[modalAct].image)}
                              alt={chapters[modalAct].label[locale]}
                              className="h-[88%] w-auto object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.75)]"
                            />
                          </motion.div>
                        </AnimatePresence>

                        <div className="relative z-10 p-5 flex items-center justify-between gap-2 flex-wrap">
                          <span className="u-bg-skew bg-[#ff1a24] text-white px-4 py-1 u-font-oswald text-xs tracking-[0.22em] shadow-[0_0_16px_rgba(255,26,36,0.75)]">
                            <span>{chapters[modalAct].label[locale]}</span>
                          </span>
                          <span className="u-font-oswald text-xs tracking-[0.22em] text-[#faebb2]/85 bg-black/75 border border-[#d4af37]/30 px-3 py-1">
                            {locale === 'id'
                              ? 'MODE PREVIEW — GANTI KE MP4 / YOUTUBE DI src/data/wedding.ts'
                              : 'PREVIEW REEL — SET MP4 OR YOUTUBE IN src/data/wedding.ts'}
                          </span>
                        </div>

                        <div className="relative z-10 bg-gradient-to-t from-black via-black/85 to-transparent p-5 flex flex-wrap items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => setModalPlaying((p) => !p)}
                            className="saber-hover-btn inline-flex items-center gap-2 bg-[#ff1a24] hover:bg-[#d4af37] hover:text-black text-white px-4 py-2 u-font-oswald text-xs tracking-[0.2em] font-bold cursor-pointer"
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
                                    ? 'bg-[#d4af37] text-black border-[#faebb2] font-bold'
                                    : 'bg-black/70 text-[#faebb2]/75 border-[#d4af37]/30 hover:border-[#ff1a24]'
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
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

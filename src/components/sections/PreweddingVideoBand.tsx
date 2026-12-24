import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Pause, Share2, Film } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';
import { Tilt25D } from '../ui/Tilt25D';
import { SectionHeader } from '../ui/SectionHeader';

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
        className="relative w-full scroll-mt-16 pt-24 sm:pt-28 pb-20 sm:pb-28 px-5 sm:px-10 bg-[#f3e9d6] overflow-hidden"
      >
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            scriptEyebrow="Kabar dari laut"
            title={locale === 'id' ? 'Film Prewedding' : 'Prewedding Film'}
            subtitle={videoCfg.directorCredit}
            actionLabel={locale === 'id' ? 'Tonton Film Penuh' : 'Watch Full Film'}
            onAction={() => {
              setModalAct(0);
              setModalPlaying(true);
              setModalOpen(true);
            }}
          />

          <Tilt25D maxTilt={4}>
            <div className="rounded-3xl p-2 sm:p-3 bg-white/85 border-2 border-[#c99c4d]/60 shadow-[0_24px_60px_rgba(92,70,56,0.18)]">
              <button
                type="button"
                onClick={() => {
                  setModalAct(reelIndex);
                  setModalPlaying(true);
                  setModalOpen(true);
                }}
                aria-label="Putar Film Prewedding Bara & Setiani"
                className="group relative block w-full aspect-video rounded-2xl overflow-hidden bg-[#231c47] text-left cursor-pointer"
              >
                {videoCfg.mode === 'mp4' && (
                  <video
                    src={assetUrl(videoCfg.mp4Path)}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                )}

                {videoCfg.mode === 'youtube' && videoCfg.youtubeId && (
                  <iframe
                    title="Film Prewedding Bara & Setiani"
                    src={`https://www.youtube.com/embed/${videoCfg.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${videoCfg.youtubeId}&controls=0&rel=0&modestbranding=1`}
                    className="w-full h-full pointer-events-none scale-110"
                    allow="autoplay; encrypted-media"
                  />
                )}

                {videoCfg.mode === 'editorial-reel' && (
                  <div className="relative w-full h-full overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentChapter.time}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.7 }}
                        className="absolute inset-0 flex items-end justify-center overflow-hidden"
                        style={{
                          background: `radial-gradient(circle at 50% 42%, ${currentChapter.bg} 0%, #2c2356 95%)`,
                        }}
                      >
                        <img
                          src={assetUrl(currentChapter.image)}
                          alt={currentChapter.label[locale]}
                          className="maritime-ken-burns relative z-10 h-[92%] w-auto object-contain object-bottom drop-shadow-[0_14px_26px_rgba(32,24,52,0.45)]"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                )}

                {/* Soft Top & Bottom Info Strips */}
                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 px-4 sm:px-6 py-3 bg-gradient-to-b from-[#211a44]/75 to-transparent flex items-center justify-between text-xs text-[#faf5eb]">
                  <span className="u-font-serif italic text-sm sm:text-base">
                    {currentChapter.label[locale]}
                  </span>
                  <span className="u-font-body text-[11px] opacity-85">
                    {currentChapter.time} / {videoCfg.durationLabel}
                  </span>
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-4 sm:px-6 py-3 bg-gradient-to-t from-[#211a44]/85 to-transparent flex items-center justify-between gap-3 text-xs text-[#faf5eb]">
                  <span className="truncate min-w-0 opacity-90">{videoCfg.directorCredit}</span>
                  <span className="font-bold text-[#f2d48f] whitespace-nowrap shrink-0">
                    {locale === 'id' ? 'KLIK UNTUK PUTAR' : 'CLICK TO PLAY'}
                  </span>
                </div>

                {/* Circular Maroon Play Button matching exact 00:00 / 00:25 video play icon! */}
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#faf5eb]/95 group-hover:bg-[#7b1831] text-[#7b1831] group-hover:text-[#faf5eb] border-4 border-[#c99c4d]/70 flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110">
                    <Play className="w-8 h-8 sm:w-9 sm:h-9 fill-current ml-1" />
                  </div>
                </div>
              </button>

              <div className="mt-3 px-2 flex items-center justify-between text-xs text-[#5c4e52]">
                <span className="u-font-serif italic text-sm">
                  {locale === 'id'
                    ? 'Tip: Pasang video prewedding asli (.mp4 / YouTube) lewat src/data/wedding.ts'
                    : 'Tip: Plug in your real prewedding .mp4 or YouTube link in src/data/wedding.ts'}
                </span>
                <button
                  type="button"
                  onClick={onShare}
                  className="inline-flex items-center gap-1.5 text-[#7b1831] hover:text-[#42b9b2] font-semibold cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Bagikan</span>
                </button>
              </div>
            </div>
          </Tilt25D>
        </div>
      </section>

      {/* FULLSCREEN PREWEDDING FILM MODAL (Portaled cleanly to body) */}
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
                className="fixed inset-0 bg-[#1a1533]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
                onClick={() => setModalOpen(false)}
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-5xl rounded-3xl bg-[#faf5eb] border-2 border-[#c99c4d] overflow-hidden shadow-2xl"
                >
                  <div className="tenun-border-strip w-full" />
                  <div className="flex items-center justify-between px-5 py-3.5 bg-[#faf5eb] border-b border-[#c99c4d]/35">
                    <div className="flex items-center gap-2.5 u-font-serif font-bold text-base sm:text-lg text-[#7b1831]">
                      <Film className="w-4 h-4 text-[#42b9b2]" />
                      <span>{videoCfg.filmTitle}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      aria-label="Close video modal"
                      className="w-9 h-9 rounded-full bg-[#7b1831] hover:bg-[#42b9b2] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="relative aspect-video bg-[#211a44]">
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
                              background: `radial-gradient(circle at 50% 45%, ${chapters[modalAct].bg} 0%, #231c47 95%)`,
                            }}
                          >
                            <img
                              src={assetUrl(chapters[modalAct].image)}
                              alt={chapters[modalAct].label[locale]}
                              className="h-[88%] w-auto object-contain object-bottom drop-shadow-[0_18px_32px_rgba(20,16,42,0.55)]"
                            />
                          </motion.div>
                        </AnimatePresence>

                        <div className="relative z-10 p-5 flex items-center justify-between gap-2 flex-wrap">
                          <span className="rounded-full bg-[#faf5eb]/92 text-[#7b1831] border border-[#c99c4d] px-4 py-1 u-font-serif font-bold text-sm">
                            {chapters[modalAct].label[locale]}
                          </span>
                        </div>

                        <div className="relative z-10 bg-gradient-to-t from-[#191436]/90 to-transparent p-5 flex flex-wrap items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => setModalPlaying((p) => !p)}
                            className="maritime-btn inline-flex items-center gap-2 rounded-full bg-[#7b1831] text-white px-5 py-2 text-xs uppercase tracking-wider font-bold cursor-pointer"
                          >
                            {modalPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                            <span>{modalPlaying ? 'Jeda' : 'Putar'}</span>
                          </button>

                          <div className="flex flex-wrap gap-2">
                            {chapters.map((ch, idx) => (
                              <button
                                key={ch.time}
                                type="button"
                                onClick={() => setModalAct(idx)}
                                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                                  modalAct === idx
                                    ? 'bg-[#faf5eb] text-[#7b1831] border-[#c99c4d]'
                                    : 'bg-[#211a44]/70 text-[#faf5eb]/80 border-white/25 hover:border-[#f2d48f]'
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

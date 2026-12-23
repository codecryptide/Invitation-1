import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import { X, MapPin } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';

interface StoryTimelineModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

export function StoryTimelineModal({ open, locale, onClose }: StoryTimelineModalProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const chapters = WEDDING_DATA.storyChapters;

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('scroll-locked');
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', onEsc);
    };
  }, [open, onClose]);

  const handleSelectChapter = (idx: number) => {
    setActiveIdx(idx);
    swiperInstance?.slideTo(idx);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="story-timeline-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Bara & Setiani Story Timeline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ zIndex: 'var(--z-modal)' as unknown as number }}
          className="fixed inset-0 bg-black/95 text-[#f6f1e6] overflow-y-auto p-4 sm:p-8 flex items-center justify-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-[#0a0a0f] border-2 border-[#d4af37]/55 overflow-hidden shadow-[0_0_55px_rgba(255,26,36,0.25)] my-auto"
          >
            <div className="saber-beam-solid" />
            <div className="flex items-center justify-between px-6 py-4 bg-[#060608] border-b border-[#d4af37]/25">
              <div>
                <p className="u-font-oswald text-[11px] tracking-[0.28em] text-[#ff3340]">
                  STORY ARCHIVE • BARA × SETIANI
                </p>
                <h3 className="u-font-oswald font-bold text-2xl sm:text-3xl tracking-[0.08em] text-gold-metallic">
                  {locale === 'id' ? '5 BABAK PERJALANAN CINTA' : '5 CHAPTERS OF OUR LOVE STORY'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close story timeline"
                className="w-10 h-10 bg-[#ff1a24] hover:bg-[#d4af37] hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-5 border-b border-[#d4af37]/20 bg-[#060608]">
              {chapters.map((ch, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelectChapter(idx)}
                    className={`py-3.5 px-2 text-center border-r last:border-r-0 border-[#d4af37]/15 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#ff1a24] text-white shadow-[inset_0_0_16px_rgba(0,0,0,0.3)]'
                        : 'text-[#faebb2]/60 hover:bg-white/5 hover:text-[#faebb2]'
                    }`}
                  >
                    <span className="block u-font-oswald font-bold text-lg sm:text-xl leading-none">
                      {ch.number}
                    </span>
                    <span className="block u-font-oswald text-[10px] tracking-[0.2em] mt-1 opacity-85">
                      {ch.year}
                    </span>
                  </button>
                );
              })}
            </div>

            <Swiper
              onSwiper={setSwiperInstance}
              onSlideChange={(s) => setActiveIdx(s.activeIndex)}
              slidesPerView={1}
              spaceBetween={0}
              className="w-full"
            >
              {chapters.map((ch, idx) => (
                <SwiperSlide key={ch.id}>
                  <div className="grid grid-cols-1 md:grid-cols-12 items-center p-6 sm:p-10 gap-8">
                    <div
                      className="md:col-span-5 relative h-72 sm:h-80 flex items-end justify-center overflow-hidden border border-[#d4af37]/35"
                      style={{
                        background: `radial-gradient(circle at 50% 45%, ${
                          idx % 2 === 0 ? 'rgba(255,26,36,0.4)' : 'rgba(212,175,55,0.35)'
                        } 0%, #09090d 80%)`,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-3 left-4 u-font-oswald font-bold text-7xl text-[#d4af37]/18 select-none"
                      >
                        {ch.year}
                      </span>
                      <img
                        src={assetUrl(ch.image)}
                        alt={ch.title[locale]}
                        className="relative z-10 h-[92%] w-auto object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)]"
                      />
                    </div>

                    <div className="md:col-span-7 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="u-bg-skew bg-[#ff1a24] text-white px-3.5 py-0.5 u-font-oswald text-xs tracking-[0.2em] font-bold">
                          <span>
                            {ch.number} • {ch.year}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 u-font-oswald text-xs tracking-[0.2em] text-[#d4af37]">
                          <MapPin className="w-3.5 h-3.5 text-[#ff3340]" />
                          <span>{ch.location}</span>
                        </span>
                      </div>

                      <h4 className="u-font-oswald font-bold text-3xl sm:text-4xl tracking-[0.06em] text-gold-metallic">
                        {ch.title[locale]}
                      </h4>
                      <p className="text-lg font-bold text-[#ff3340]">{ch.headline[locale]}</p>
                      <p className="text-sm sm:text-base text-[#f6f1e6]/80 leading-relaxed">
                        {ch.body[locale]}
                      </p>
                      <p className="pt-2 u-font-oswald text-[11px] tracking-[0.24em] text-[#d4af37]/55">
                        {locale === 'id'
                          ? 'GESER / KLIK NOMOR BABAK DI ATAS UNTUK BERPINDAH'
                          : 'SWIPE OR CLICK CHAPTER NUMBERS ABOVE TO NAVIGATE'}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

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
          aria-label="Timeline Kisah Bara & Setiani"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ zIndex: 'var(--z-modal)' as unknown as number }}
          className="fixed inset-0 bg-[#1a1533]/90 backdrop-blur-sm text-[#2c2428] overflow-y-auto p-4 sm:p-8 flex items-center justify-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-[#faf5eb] border-2 border-[#c99c4d] overflow-hidden shadow-2xl my-auto"
          >
            <div className="tenun-border-strip w-full" />
            <div className="flex items-center justify-between px-6 py-4 bg-white/80 border-b border-[#c99c4d]/30">
              <div>
                <p className="u-font-script text-2xl text-[#42b9b2] leading-none">Kabar dari laut</p>
                <h3 className="u-font-serif font-bold text-2xl sm:text-3xl text-[#7b1831]">
                  {locale === 'id' ? '5 Babak Perjalanan Cinta' : '5 Chapters of Our Journey'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close story timeline"
                className="w-10 h-10 rounded-full bg-[#7b1831] hover:bg-[#42b9b2] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-5 border-b border-[#c99c4d]/30 bg-[#f3e9d6]">
              {chapters.map((ch, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelectChapter(idx)}
                    className={`py-3 px-2 text-center border-r last:border-r-0 border-[#c99c4d]/25 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#7b1831] text-[#faf5eb]'
                        : 'text-[#5c4e52] hover:bg-white/60 hover:text-[#7b1831]'
                    }`}
                  >
                    <span className="block u-font-serif font-bold text-lg leading-none">{ch.number}</span>
                    <span className="block text-[10px] font-semibold mt-1 opacity-85">{ch.year}</span>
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
              {chapters.map((ch) => (
                <SwiperSlide key={ch.id}>
                  <div className="grid grid-cols-1 md:grid-cols-12 items-center p-6 sm:p-10 gap-8">
                    <div
                      className="md:col-span-5 relative h-72 rounded-t-full rounded-b-2xl flex items-end justify-center overflow-hidden border-2 border-[#c99c4d]/40"
                      style={{
                        background: `linear-gradient(180deg, ${ch.accent}33 0%, #f3e9d6 100%)`,
                      }}
                    >
                      <img
                        src={assetUrl(ch.image)}
                        alt={ch.title[locale]}
                        className="relative z-10 h-[92%] w-auto object-contain object-bottom"
                      />
                    </div>

                    <div className="md:col-span-7 space-y-3.5">
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-[#42b9b2]/15 text-[#2a7f7c] px-3.5 py-0.5 text-xs font-bold">
                          Babak {ch.number} • {ch.year}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5c4e52]">
                          <MapPin className="w-3.5 h-3.5 text-[#7b1831]" />
                          <span>{ch.location}</span>
                        </span>
                      </div>

                      <h4 className="u-font-serif font-bold text-3xl sm:text-4xl text-[#7b1831]">
                        {ch.title[locale]}
                      </h4>
                      <p className="u-font-serif italic font-semibold text-lg text-[#42b9b2]">
                        {ch.headline[locale]}
                      </p>
                      <p className="text-sm sm:text-base text-[#5c4e52] leading-relaxed">
                        {ch.body[locale]}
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

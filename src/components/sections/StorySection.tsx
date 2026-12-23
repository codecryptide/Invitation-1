import { BookOpen } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';
import { SectionHeader } from '../ui/SectionHeader';

interface StorySectionProps {
  locale: Locale;
  onOpenStoryTimeline: () => void;
}

/**
 * Mirrors tbhx.net's `#introduction` 2-block high-impact editorial split
 * reimagined in Obsidian × Metallic Gold × Glowing Red Saber plasma beams!
 */
export function StorySection({ locale, onOpenStoryTimeline }: StorySectionProps) {
  const intro = WEDDING_DATA.introduction;

  return (
    <section id="story" className="relative z-10 pt-14 sm:pt-20">
      {/* PART 1: GILDED OBSIDIAN EDITORIAL PROLOGUE */}
      <div className="max-w-5xl mx-auto px-5 sm:px-10 pb-16 sm:pb-24">
        <SectionHeader
          title="LOVE STORY"
          subtitle={locale === 'id' ? 'PROLOG PERJALANAN KAMI' : 'INTRODUCTION TO OUR CHAPTER'}
          color="gold"
          actionLabel={locale === 'id' ? 'BUKA 5 BABAK CERITA' : 'OPEN 5-CHAPTER TIMELINE'}
          onAction={onOpenStoryTimeline}
        />

        <div className="relative max-w-[880px] mx-auto text-center bg-[#0d0d13]/85 border border-[#d4af37]/30 px-6 sm:px-12 py-12 sm:py-14 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
          {/* Architectural Gold Corner Ticks */}
          <span aria-hidden="true" className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#d4af37]" />
          <span aria-hidden="true" className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#ff1a24]" />
          <span aria-hidden="true" className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#ff1a24]" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#d4af37]" />

          <p className="text-lg sm:text-xl md:text-[21px] font-bold leading-[1.95] text-[#f6f1e6]">
            {intro.lightLead[locale]}
          </p>

          <p
            className="mt-8 text-2xl sm:text-3xl md:text-[34px] font-extrabold leading-[1.55] text-gold-metallic"
          >
            {intro.lightHighlight[locale]}
          </p>

          <div className="mt-9">
            <button
              type="button"
              onClick={onOpenStoryTimeline}
              className="saber-hover-btn group inline-flex items-center gap-3 bg-[#ff1a24] border border-[#ffe4e6]/30 hover:bg-[#d4af37] hover:text-black text-white px-7 py-3.5 u-font-oswald text-xs sm:text-sm tracking-[0.24em] font-bold shadow-[0_0_24px_rgba(255,26,36,0.45)] cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>
                {locale === 'id'
                  ? 'JELAJAHI TIMELINE CERITA (#01 — #05)'
                  : 'EXPLORE STORY TIMELINE (#01 — #05)'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* PART 2: JET-BLACK RED SABER CLIMAX BLOCK (.--k) */}
      <div className="relative w-full bg-[#040406] text-[#f6f1e6] py-20 sm:py-28 px-5 sm:px-10 overflow-hidden">
        <div className="absolute inset-x-0 top-0 saber-beam" />
        <div className="absolute inset-x-0 bottom-0 saber-beam" />

        {/* Glowing Diagonal Red Saber Energy Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-0 bottom-0 w-72 opacity-25"
          style={{
            background: 'linear-gradient(120deg, transparent, #ff1a24 50%, transparent)',
            transform: 'skewX(-26deg)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 top-0 bottom-0 w-56 opacity-15"
          style={{
            background: 'linear-gradient(120deg, transparent, #d4af37 50%, transparent)',
            transform: 'skewX(-26deg)',
          }}
        />

        <div className="relative z-10 max-w-[880px] mx-auto text-center">
          <span className="inline-block u-bg-skew bg-[#ff1a24] text-white px-5 py-1 u-font-oswald text-xs tracking-[0.28em] font-bold mb-7 shadow-[0_0_20px_rgba(255,26,36,0.7)]">
            <span>TRUST & VOWS</span>
          </span>

          <p className="text-lg sm:text-xl md:text-[21px] font-bold leading-[2] text-[#f6f1e6]/90">
            {intro.darkBody[locale]}
          </p>

          <p className="mt-9 u-font-oswald font-bold text-3xl sm:text-5xl tracking-[0.1em] text-[#faebb2]">
            {intro.darkClimax[locale].split('Bara & Setiani')[0]}
            <span
              className="text-[#ff1a24]"
              style={{ textShadow: '0 0 22px rgba(255,26,36,0.85)' }}
            >
              BARA × SETIANI.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

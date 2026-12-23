import { BookOpen } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';
import { SectionHeader } from '../ui/SectionHeader';

interface StorySectionProps {
  locale: Locale;
  onOpenStoryTimeline: () => void;
}

/**
 * Mirrors tbhx.net's `#introduction` 2-part editorial split:
 * Part 1: Light #f4f4f4 high-impact bold typography + red 32px highlight
 * Part 2: Full-bleed jet-black #000 contrast block ending with the climax punchline
 */
export function StorySection({ locale, onOpenStoryTimeline }: StorySectionProps) {
  const intro = WEDDING_DATA.introduction;

  return (
    <section id="story" className="relative z-10 pt-14 sm:pt-20">
      {/* PART 1: LIGHT EDITORIAL BLOCK */}
      <div className="max-w-5xl mx-auto px-5 sm:px-10 pb-16 sm:pb-24">
        <SectionHeader
          title="LOVE STORY"
          subtitle={locale === 'id' ? 'PROLOG PERJALANAN KAMI' : 'INTRODUCTION TO OUR CHAPTER'}
          color="red"
          actionLabel={locale === 'id' ? 'BUKA 5 BABAK CERITA' : 'OPEN 5-CHAPTER TIMELINE'}
          onAction={onOpenStoryTimeline}
        />

        <div className="max-w-[880px] mx-auto text-center">
          <p className="text-lg sm:text-xl md:text-[21px] font-bold leading-[1.95] text-black">
            {intro.lightLead[locale]}
          </p>

          <p className="mt-8 text-2xl sm:text-3xl md:text-[34px] font-extrabold leading-[1.6] text-[#ff4040]">
            {intro.lightHighlight[locale]}
          </p>

          <div className="mt-9">
            <button
              type="button"
              onClick={onOpenStoryTimeline}
              className="group inline-flex items-center gap-3 bg-black hover:bg-[#ff211e] text-white px-7 py-3.5 u-font-oswald text-xs sm:text-sm tracking-[0.24em] font-semibold transition-colors cursor-pointer"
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

      {/* PART 2: FULL-BLEED JET-BLACK CONTRAST BLOCK (.--k) */}
      <div className="relative w-full bg-black text-white py-20 sm:py-28 px-5 sm:px-10 overflow-hidden border-y-4 border-[#ff211e]">
        {/* Subtle decorative diagonal accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 bottom-0 w-64 bg-[#ff211e]/15"
          style={{ transform: 'skewX(-24deg)' }}
        />

        <div className="relative z-10 max-w-[880px] mx-auto text-center">
          <span className="inline-block u-bg-skew bg-[#ff211e] text-white px-4 py-1 u-font-oswald text-xs tracking-[0.28em] font-bold mb-7">
            <span>TRUST & VOWS</span>
          </span>

          <p className="text-lg sm:text-xl md:text-[21px] font-bold leading-[2] text-white/90">
            {intro.darkBody[locale]}
          </p>

          <p className="mt-9 u-font-oswald font-bold text-3xl sm:text-5xl tracking-[0.1em] text-white">
            {intro.darkClimax[locale].split('Bara & Setiani')[0]}
            <span className="text-[#ff211e]">BARA × SETIANI.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

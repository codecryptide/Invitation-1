import { BookOpen } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';
import { SectionHeader } from '../ui/SectionHeader';

interface StorySectionProps {
  locale: Locale;
  onOpenStoryTimeline: () => void;
}

export function StorySection({ locale, onOpenStoryTimeline }: StorySectionProps) {
  const intro = WEDDING_DATA.introduction;

  return (
    <section id="story" className="relative z-10 scroll-mt-16 pt-20 sm:pt-24">
      {/* PART 1: WARM PARCHMENT WATERCOLOR PROLOGUE */}
      <div className="max-w-5xl mx-auto px-5 sm:px-10 pb-16 sm:pb-24">
        <SectionHeader
          scriptEyebrow="Perjalanan Cinta"
          title={locale === 'id' ? 'Kisah Kami' : 'Our Love Story'}
          actionLabel={locale === 'id' ? 'Buka 5 Babak Pelayaran' : 'Open 5-Chapter Voyage'}
          onAction={onOpenStoryTimeline}
        />

        <div className="rounded-3xl bg-white/88 border-2 border-[#c99c4d]/45 px-6 sm:px-12 py-10 sm:py-14 text-center shadow-[0_18px_45px_rgba(92,70,56,0.1)]">
          <p className="u-font-serif text-xl sm:text-2xl leading-[1.85] text-[#2c2428]">
            {intro.lightLead[locale]}
          </p>

          <div className="mx-auto my-6 w-28 h-[2px] bg-gradient-to-r from-transparent via-[#42b9b2] to-transparent" />

          <p className="u-font-serif italic font-semibold text-2xl sm:text-3xl leading-[1.55] text-[#7b1831]">
            {intro.lightHighlight[locale]}
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={onOpenStoryTimeline}
              className="maritime-btn inline-flex items-center gap-2.5 rounded-full bg-[#7b1831] text-[#faf5eb] px-7 py-3.5 text-xs tracking-[0.14em] uppercase font-bold cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>
                {locale === 'id'
                  ? 'Baca Timeline 5 Babak Cerita'
                  : 'Explore 5-Chapter Story Timeline'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* PART 2: STARLIT INDIGO NIGHT SEA ROMANTIC CLIMAX (matching Act 4 of video!) */}
      <div className="relative w-full starlit-night-bg text-[#faf5eb] py-20 sm:py-28 px-5 sm:px-10 overflow-hidden">
        <div className="tenun-border-strip absolute inset-x-0 top-0" />
        <div className="tenun-border-strip absolute inset-x-0 bottom-0" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <span className="inline-block rounded-full bg-[#faf5eb]/15 border border-[#f2d48f]/55 text-[#f2d48f] px-5 py-1 u-font-serif italic text-sm mb-6">
            Pantai Tarakan • 17 Juli 2027
          </span>

          <p className="u-font-serif text-xl sm:text-2xl leading-[1.9] text-[#faf5eb]/90">
            {intro.darkBody[locale]}
          </p>

          <p className="mt-8 u-font-script text-5xl sm:text-7xl text-[#f2d48f]">
            Bara &amp; Setiani
          </p>
        </div>
      </div>
    </section>
  );
}

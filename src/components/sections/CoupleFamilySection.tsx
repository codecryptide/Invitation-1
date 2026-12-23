import { MessageSquareQuote, Instagram } from 'lucide-react';
import { Locale, SpecialNoteItem, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';
import { SectionHeader } from '../ui/SectionHeader';

interface CoupleFamilySectionProps {
  locale: Locale;
  onOpenNote: (note: SpecialNoteItem) => void;
}

/**
 * Mirrors tbhx.net's `#staffcast` section:
 * - Spotlight PNG cutout cards for Bara & Setiani
 * - 70% / 30% 2-column skewed (`skewX(-10deg)`) Credits & Notes list
 * - Clickable circular comment icons triggering the CommentModal
 */
export function CoupleFamilySection({ locale, onOpenNote }: CoupleFamilySectionProps) {
  return (
    <section id="couple" className="relative z-10 py-20 sm:py-28 px-5 sm:px-10 max-w-6xl mx-auto">
      <SectionHeader
        title="COUPLE & FAMILY"
        subtitle={locale === 'id' ? 'MEMPELAI, KELUARGA & PESAN KHUSUS' : 'BRIDE, GROOM, FAMILIES & NOTES'}
        color="red"
      />

      {/* BRIDE & GROOM EDITORIAL PNG SPOTLIGHT PAIR */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16 sm:mb-20">
        {WEDDING_DATA.brideAndGroom.map((person, index) => {
          const isGroom = index === 0;
          return (
            <div
              key={person.id}
              className={`relative overflow-hidden border-4 border-black shadow-[0_18px_45px_rgba(0,0,0,0.18)] flex flex-col justify-between min-h-[430px] sm:min-h-[480px] ${
                isGroom ? 'bg-black text-white' : 'bg-[#ff211e] text-white'
              }`}
            >
              {/* Giant Monogram Behind PNG */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 u-font-oswald font-bold text-[100px] sm:text-[130px] leading-none opacity-15 select-none"
              >
                {person.shortName}
              </span>

              {/* Transparent PNG Portrait */}
              <div className="relative z-10 flex justify-end pt-6 pr-3 sm:pr-6 h-64 sm:h-72 overflow-hidden">
                <img
                  src={assetUrl(person.portraitPng)}
                  alt={person.fullName}
                  className="h-full w-auto object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                />
              </div>

              {/* Info Footer Band */}
              <div className="relative z-20 bg-black/92 border-t-4 border-[#ff4040] p-6">
                <span className="u-font-oswald text-[11px] tracking-[0.28em] text-[#ff4040] font-semibold">
                  {person.role[locale]}
                </span>
                <h3 className="mt-1 u-font-oswald font-bold text-3xl sm:text-4xl tracking-[0.06em] text-white">
                  {person.fullName}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/80 leading-relaxed">
                  {person.parentsLine[locale]}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/15">
                  <span className="inline-flex items-center gap-1.5 u-font-oswald text-xs tracking-[0.18em] text-white/75">
                    <Instagram className="w-3.5 h-3.5 text-[#ff4040]" />
                    <span>{person.instagram}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenNote({
                        id: person.id,
                        tag: person.role,
                        name: person.fullName,
                        relation: person.noteTitle,
                        portraitPng: person.portraitPng,
                        accentColor: person.accentColor,
                        message: person.noteBody,
                      })
                    }
                    className="inline-flex items-center gap-2 bg-[#ff211e] hover:bg-white hover:text-black text-white px-3.5 py-1.5 u-font-oswald text-xs tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                  >
                    <MessageSquareQuote className="w-3.5 h-3.5" />
                    <span>{locale === 'id' ? 'BACA PESAN' : 'READ NOTE'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* TBHX 70% / 30% SKEWED CREDITS & COMMENT MODAL LIST (exact #staffcast vibe) */}
      <div className="max-w-[1040px] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-10">
        {/* LEFT 65%: FAMILIES & CREDITS */}
        <div className="lg:w-[64%]">
          <h3 className="u-font-oswald font-bold text-4xl sm:text-5xl tracking-[0.06em] text-black border-b-4 border-black pb-2 mb-6">
            FAMILIES & CREDITS
          </h3>

          <dl className="space-y-4">
            {WEDDING_DATA.weddingCredits.map((row) => (
              <div
                key={row.role.en}
                className="u-list-skew flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 border-b border-black/15 pb-3"
              >
                <dt className="sm:w-56 shrink-0 u-font-oswald font-bold text-sm sm:text-base tracking-[0.12em] text-black">
                  {row.role[locale]}
                </dt>
                <dd className="font-extrabold text-base sm:text-lg text-[#ff211e]">
                  {row.names}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* RIGHT 35%: SPECIAL NOTES WITH CLICKABLE COMMENT ICONS */}
        <div className="lg:w-[36%]">
          <h3 className="u-font-oswald font-bold text-4xl sm:text-5xl tracking-[0.06em] text-black border-b-4 border-black pb-2 mb-6">
            NOTES
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-black/65 mb-5">
            {locale === 'id'
              ? 'Klik ikon pesan untuk membaca kata sambutan & doa spesial:'
              : 'Click any note icon to read their special wedding message:'}
          </p>

          <ul className="space-y-4">
            {WEDDING_DATA.specialNotes.map((note) => (
              <li
                key={note.id}
                className="u-list-skew flex items-center justify-between gap-3 border-b border-black/15 pb-3"
              >
                <div>
                  <span className="block u-font-oswald text-[11px] tracking-[0.22em] text-black/65 font-bold">
                    {note.tag[locale]}
                  </span>
                  <span className="font-extrabold text-base sm:text-lg text-[#ff211e]">
                    {note.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenNote(note)}
                  aria-label={`Read special note from ${note.name}`}
                  className="w-10 h-10 rounded-full bg-black hover:bg-[#ff211e] text-white flex items-center justify-center transition-all hover:scale-110 shrink-0 cursor-pointer"
                >
                  <MessageSquareQuote className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

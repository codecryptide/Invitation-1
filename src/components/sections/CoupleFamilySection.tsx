import { MessageSquareQuote, Instagram } from 'lucide-react';
import { Locale, SpecialNoteItem, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';
import { SectionHeader } from '../ui/SectionHeader';
import { Tilt25D } from '../ui/Tilt25D';

interface CoupleFamilySectionProps {
  locale: Locale;
  onOpenNote: (note: SpecialNoteItem) => void;
}

/**
 * 2.5D Obsidian × Gold × Red Saber Bride & Groom Spotlight + Skewed Credits & Notes Modal
 */
export function CoupleFamilySection({ locale, onOpenNote }: CoupleFamilySectionProps) {
  return (
    <section id="couple" className="relative z-10 py-20 sm:py-28 px-5 sm:px-10 max-w-6xl mx-auto">
      <SectionHeader
        title="COUPLE & FAMILY"
        subtitle={locale === 'id' ? 'MEMPELAI, KELUARGA & PESAN KHUSUS' : 'BRIDE, GROOM, FAMILIES & NOTES'}
        color="gold"
      />

      {/* 2.5D TILT SPOTLIGHT CARDS FOR BARA & SETIANI */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16 sm:mb-20">
        {WEDDING_DATA.brideAndGroom.map((person, index) => {
          const isGroom = index === 0;
          return (
            <Tilt25D key={person.id} maxTilt={6.5}>
              <div
                className="group relative overflow-hidden border border-[#d4af37]/45 hover:border-[#ff1a24] shadow-[0_24px_60px_rgba(0,0,0,0.72)] flex flex-col justify-between min-h-[440px] sm:min-h-[490px] transition-colors"
                style={{
                  background: isGroom
                    ? 'radial-gradient(circle at 65% 32%, rgba(255,26,36,0.34) 0%, #0d0d13 56%, #060608 100%)'
                    : 'radial-gradient(circle at 65% 32%, rgba(212,175,55,0.34) 0%, #110c07 56%, #060608 100%)',
                }}
              >
                {/* Giant Metallic Monogram Behind PNG */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 u-font-oswald font-bold text-[92px] sm:text-[124px] leading-none opacity-15 text-[#d4af37] select-none"
                >
                  {person.shortName}
                </span>

                {/* Diagonal Glowing Saber Accent Slash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-10 top-0 h-full w-[2px] opacity-55"
                  style={{
                    background: isGroom ? '#ff1a24' : '#d4af37',
                    boxShadow: isGroom ? '0 0 18px #ff1a24' : '0 0 16px #d4af37',
                    transform: 'skewX(-22deg)',
                  }}
                />

                {/* 2.5D Floating Transparent PNG Portrait (lifts forward on hover!) */}
                <div
                  className="relative z-10 flex justify-end pt-6 pr-3 sm:pr-6 h-64 sm:h-72 overflow-hidden"
                  style={{ transform: 'translateZ(36px)' }}
                >
                  <img
                    src={assetUrl(person.portraitPng)}
                    alt={person.fullName}
                    className="h-full w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-106 group-hover:-translate-y-1.5 drop-shadow-[0_18px_28px_rgba(0,0,0,0.85)]"
                  />
                </div>

                {/* Info Footer Band */}
                <div className="relative z-20 bg-[#08080c]/95 border-t border-[#d4af37]/35 p-6">
                  <div className="absolute inset-x-0 top-0 saber-beam-solid opacity-80" />
                  <span className="u-font-oswald text-[11px] tracking-[0.28em] text-[#ff3340] font-bold">
                    {person.role[locale]}
                  </span>
                  <h3 className="mt-1 u-font-oswald font-bold text-3xl sm:text-4xl tracking-[0.06em] text-gold-metallic">
                    {person.fullName}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#f6f1e6]/80 leading-relaxed">
                    {person.parentsLine[locale]}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#d4af37]/20">
                    <span className="inline-flex items-center gap-1.5 u-font-oswald text-xs tracking-[0.18em] text-[#d4af37]">
                      <Instagram className="w-3.5 h-3.5 text-[#ff3340]" />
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
                      className="saber-hover-btn inline-flex items-center gap-2 bg-[#ff1a24] hover:bg-[#d4af37] hover:text-black text-white px-4 py-1.5 u-font-oswald text-xs tracking-[0.2em] font-bold cursor-pointer"
                    >
                      <MessageSquareQuote className="w-3.5 h-3.5" />
                      <span>{locale === 'id' ? 'BACA PESAN' : 'READ NOTE'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </Tilt25D>
          );
        })}
      </div>

      {/* TBHX 65% / 35% SKEWED CREDITS & SPECIAL NOTES LIST */}
      <div className="max-w-[1040px] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-10 bg-[#0b0b10]/90 border border-[#d4af37]/25 p-6 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
        {/* LEFT 64%: FAMILIES & CREDITS */}
        <div className="lg:w-[64%]">
          <h3 className="u-font-oswald font-bold text-3xl sm:text-4xl tracking-[0.08em] text-gold-metallic border-b-2 border-[#ff1a24] pb-2 mb-6">
            FAMILIES & CREDITS
          </h3>

          <dl className="space-y-4">
            {WEDDING_DATA.weddingCredits.map((row) => (
              <div
                key={row.role.en}
                className="u-list-skew flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 border-b border-[#d4af37]/15 pb-3"
              >
                <dt className="sm:w-56 shrink-0 u-font-oswald font-bold text-sm sm:text-base tracking-[0.14em] text-[#d4af37]">
                  {row.role[locale]}
                </dt>
                <dd className="font-bold text-base sm:text-lg text-[#f6f1e6]">
                  {row.names}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* RIGHT 36%: SPECIAL NOTES WITH CLICKABLE COMMENT ICONS */}
        <div className="lg:w-[36%]">
          <h3 className="u-font-oswald font-bold text-3xl sm:text-4xl tracking-[0.08em] text-gold-metallic border-b-2 border-[#d4af37]/60 pb-2 mb-6">
            NOTES
          </h3>
          <p className="text-xs sm:text-sm text-[#f6f1e6]/65 mb-5">
            {locale === 'id'
              ? 'Klik ikon pesan untuk membaca kata sambutan & doa spesial:'
              : 'Click any note icon to read their special wedding message:'}
          </p>

          <ul className="space-y-4">
            {WEDDING_DATA.specialNotes.map((note) => (
              <li
                key={note.id}
                className="u-list-skew flex items-center justify-between gap-3 border-b border-[#d4af37]/15 pb-3 group"
              >
                <div>
                  <span className="block u-font-oswald text-[11px] tracking-[0.22em] text-[#ff3340] font-bold">
                    {note.tag[locale]}
                  </span>
                  <span className="font-bold text-base sm:text-lg text-[#faebb2] group-hover:text-white transition-colors">
                    {note.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenNote(note)}
                  aria-label={`Read special note from ${note.name}`}
                  className="w-10 h-10 rounded-full bg-[#14141c] border border-[#d4af37]/50 hover:bg-[#ff1a24] hover:border-[#ff1a24] hover:shadow-[0_0_16px_rgba(255,26,36,0.8)] text-[#faebb2] hover:text-white flex items-center justify-center transition-all hover:scale-110 shrink-0 cursor-pointer"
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
